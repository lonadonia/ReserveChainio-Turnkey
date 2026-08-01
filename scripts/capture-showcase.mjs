import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import process from "node:process";

import sharp from "sharp";

const origin = process.argv[2] ?? "http://127.0.0.1:3000";
const output = resolve(
  process.argv[3] ??
    "docs/showcase/reservechain-five-key-pages-light.png",
);
const captureRoot = resolve(".data", "qa", "showcase-captures");
const browserPath =
  process.env.EDGE_PATH ??
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9400 + Math.floor(Math.random() * 300);
const profile = resolve(".data", "qa", `edge-showcase-${Date.now()}`);
const viewportWidth = 1440;
const viewportHeight = 1000;
const maxCaptureHeight = 10000;

const pages = [
  { id: "home", title: "Home", route: "/" },
  { id: "copper", title: "Copper Program", route: "/assets/copper-powder" },
  { id: "about", title: "About", route: "/about" },
  { id: "technology", title: "Technology", route: "/platform/technology" },
  { id: "waitlist", title: "Waitlist", route: "/waitlist" },
];

await mkdir(profile, { recursive: true });
await mkdir(captureRoot, { recursive: true });
await mkdir(dirname(output), { recursive: true });

const browser = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);
browser.unref();

async function waitForDebugger() {
  for (let attempt = 0; attempt < 160; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return;
    } catch {
      // Edge is still starting.
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 100));
  }
  throw new Error("Edge DevTools endpoint did not become ready.");
}

async function capturePages() {
  await waitForDebugger();
  const firstUrl = new URL(pages[0].route, origin).toString();
  const targetResponse = await fetch(
    `http://127.0.0.1:${port}/json/new?${encodeURIComponent(firstUrl)}`,
    { method: "PUT" },
  );
  const target = await targetResponse.json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener("open", resolveOpen, { once: true });
    socket.addEventListener("error", rejectOpen, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (!payload.id || !pending.has(payload.id)) return;
    const waiter = pending.get(payload.id);
    pending.delete(payload.id);
    if (payload.error) waiter.reject(new Error(payload.error.message));
    else waiter.resolve(payload.result);
  });

  const command = (method, params = {}) => {
    const id = nextId;
    nextId += 1;
    return new Promise((resolveCommand, reject) => {
      pending.set(id, { resolve: resolveCommand, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  };

  await command("Page.enable");
  await command("Runtime.enable");
  await command("Emulation.setDeviceMetricsOverride", {
    width: viewportWidth,
    height: viewportHeight,
    deviceScaleFactor: 1,
    mobile: false,
    screenWidth: viewportWidth,
    screenHeight: viewportHeight,
  });
  await command("Emulation.setEmulatedMedia", {
    media: "screen",
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });

  const captures = [];
  try {
    for (const [index, page] of pages.entries()) {
      const url = new URL(page.route, origin).toString();
      await command("Page.navigate", { url });
      for (let attempt = 0; attempt < 64; attempt += 1) {
        const ready = await command("Runtime.evaluate", {
          returnByValue: true,
          expression: `location.href === ${JSON.stringify(url)} && document.readyState === 'complete' && Boolean(document.querySelector('h1'))`,
        });
        if (ready.result.value === true) break;
        await new Promise((resolveWait) => setTimeout(resolveWait, 250));
      }
      await new Promise((resolveWait) => setTimeout(resolveWait, 650));

      await command("Runtime.evaluate", {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          const pause = (duration) => new Promise((resolve) => setTimeout(resolve, duration));
          const step = Math.max(Math.floor(innerHeight * 0.82), 560);
          for (let offset = 0; offset < document.documentElement.scrollHeight; offset += step) {
            scrollTo({ top: offset, behavior: "instant" });
            await pause(45);
          }
          await Promise.race([
            Promise.all([...document.images].map((image) => image.complete
              ? Promise.resolve()
              : new Promise((resolveImage) => {
                  image.addEventListener("load", resolveImage, { once: true });
                  image.addEventListener("error", resolveImage, { once: true });
                }))),
            pause(2000),
          ]);
          scrollTo({ top: 0, behavior: "instant" });
          await pause(220);
        })()`,
      });

      const audit = await command("Runtime.evaluate", {
        returnByValue: true,
        expression: `(() => ({
          title: document.title,
          scrollHeight: document.documentElement.scrollHeight,
          horizontalOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
          h1Count: document.querySelectorAll('h1').length
        }))()`,
      });
      const auditValue = audit.result.value;
      if (auditValue.horizontalOverflow !== 0 || auditValue.h1Count !== 1) {
        throw new Error(
          `${page.title} failed capture audit: ${JSON.stringify(auditValue)}`,
        );
      }

      const screenshotHeight = Math.min(
        maxCaptureHeight,
        Math.ceil(auditValue.scrollHeight),
      );
      const screenshot = await command("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        fromSurface: true,
        clip: {
          x: 0,
          y: 0,
          width: viewportWidth,
          height: screenshotHeight,
          scale: 1,
        },
      });
      const capturePath = resolve(captureRoot, `${page.id}-1440.png`);
      await writeFile(capturePath, Buffer.from(screenshot.data, "base64"));
      captures.push({
        ...page,
        index: index + 1,
        path: capturePath,
        audit: auditValue,
      });
      console.log(
        JSON.stringify({ page: page.title, output: capturePath, ...auditValue }),
      );
    }
  } finally {
    if (socket.readyState === WebSocket.OPEN) socket.close();
  }
  return captures;
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function textLayer(width, height, markup) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${markup}</svg>`,
  );
}

async function buildComposite(captures) {
  const metadata = await Promise.all(
    captures.map(async (capture) => ({
      ...capture,
      metadata: await sharp(capture.path).metadata(),
    })),
  );
  const primary = metadata.slice(0, 2);
  const secondary = metadata.slice(2);
  const outer = 72;
  const gap = 42;
  const labelHeight = 58;
  const headerHeight = 220;
  const footerHeight = 72;
  const primaryWidth = 1120;
  const primaryHeights = primary.map(({ metadata: image }) =>
    Math.round((image.height * primaryWidth) / image.width),
  );
  const primaryColumnHeight = Math.max(
    ...primaryHeights.map((height) => labelHeight + height),
  );
  const secondaryRatio = secondary.reduce(
    (total, { metadata: image }) => total + image.height / image.width,
    0,
  );
  const secondaryWidth = Math.max(
    720,
    Math.min(
      primaryWidth,
      Math.floor(
        (primaryColumnHeight - secondary.length * labelHeight - gap * (secondary.length - 1)) /
          secondaryRatio,
      ),
    ),
  );
  const secondaryHeights = secondary.map(({ metadata: image }) =>
    Math.round((image.height * secondaryWidth) / image.width),
  );
  const secondaryColumnHeight = secondaryHeights.reduce(
    (total, height) => total + labelHeight + height,
    gap * (secondary.length - 1),
  );
  const bodyHeight = Math.max(primaryColumnHeight, secondaryColumnHeight);
  const canvasWidth =
    outer * 2 + primaryWidth * 2 + secondaryWidth + gap * 2;
  const canvasHeight = headerHeight + bodyHeight + footerHeight;
  const layers = [];

  layers.push({
    input: textLayer(
      canvasWidth,
      headerHeight,
      `<text x="${outer}" y="52" fill="#b25f21" font-family="Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="1.8">RESERVECHAIN.IO</text>
       <text x="${outer}" y="105" fill="#172b38" font-family="Georgia, serif" font-size="46" font-weight="700">Five key pages</text>
       <text x="${outer}" y="143" fill="#66737a" font-family="Arial, sans-serif" font-size="17">Production captures · responsive image refresh · August 2026</text>
       <line x1="${outer}" y1="188" x2="${canvasWidth - outer}" y2="188" stroke="#c99366" stroke-width="2" opacity="0.65"/>`,
    ),
    left: 0,
    top: 0,
  });

  async function addCard(capture, x, y, width, imageHeight) {
    const image = await sharp(capture.path)
      .resize({ width, height: imageHeight, fit: "fill" })
      .png()
      .toBuffer();
    layers.push({
      input: textLayer(
        width,
        labelHeight,
        `<text x="0" y="38" fill="#b25f21" font-family="Arial, sans-serif" font-size="20" font-weight="800">${String(capture.index).padStart(2, "0")}</text>
         <text x="52" y="38" fill="#172b38" font-family="Arial, sans-serif" font-size="20" font-weight="800" letter-spacing="0.5">${escapeXml(capture.title.toUpperCase())}</text>`,
      ),
      left: x,
      top: y,
    });
    layers.push({ input: image, left: x, top: y + labelHeight });
    layers.push({
      input: textLayer(
        width,
        imageHeight,
        `<rect x="1" y="1" width="${width - 2}" height="${imageHeight - 2}" fill="none" stroke="#bca88f" stroke-width="2"/>`,
      ),
      left: x,
      top: y + labelHeight,
    });
  }

  let x = outer;
  for (const [index, capture] of primary.entries()) {
    await addCard(capture, x, headerHeight, primaryWidth, primaryHeights[index]);
    x += primaryWidth + gap;
  }

  let secondaryY = headerHeight;
  for (const [index, capture] of secondary.entries()) {
    await addCard(
      capture,
      x,
      secondaryY,
      secondaryWidth,
      secondaryHeights[index],
    );
    secondaryY += labelHeight + secondaryHeights[index] + gap;
  }

  layers.push({
    input: textLayer(
      canvasWidth,
      footerHeight,
      `<line x1="${outer}" y1="18" x2="${canvasWidth - outer}" y2="18" stroke="#d7c9b6" stroke-width="1"/>
       <text x="${outer}" y="48" fill="#758087" font-family="Arial, sans-serif" font-size="14">ReserveChain website · selected desktop pages · full-page captures</text>`,
    ),
    left: 0,
    top: canvasHeight - footerHeight,
  });

  await sharp({
    create: {
      width: canvasWidth,
      height: canvasHeight,
      channels: 4,
      background: { r: 247, g: 242, b: 233, alpha: 1 },
    },
  })
    .composite(layers)
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(output);

  const result = await sharp(output).metadata();
  console.log(
    JSON.stringify({
      composite: output,
      width: result.width,
      height: result.height,
      pageCount: captures.length,
    }),
  );
}

try {
  const captures = await capturePages();
  await buildComposite(captures);
} finally {
  if (!browser.killed) browser.kill();
}
