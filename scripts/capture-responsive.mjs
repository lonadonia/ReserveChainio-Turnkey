import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import process from "node:process";

const [url, widthValue, heightValue, outputValue, action] =
  process.argv.slice(2);
if (!url || !widthValue || !heightValue || !outputValue) {
  throw new Error(
    "Usage: node scripts/capture-responsive.mjs <url> <width> <capture-height> <output.png>",
  );
}

const width = Number(widthValue);
const captureHeight = Number(heightValue);
const output = resolve(outputValue);
const browserPath =
  process.env.EDGE_PATH ??
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9300 + Math.floor(Math.random() * 400);
const profile = resolve(
  ".data",
  "qa",
  `edge-cdp-${width}-${Date.now()}`,
);
await mkdir(profile, { recursive: true });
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
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return;
    } catch {
      // Browser startup is still in progress.
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 100));
  }
  throw new Error("Edge DevTools endpoint did not become ready.");
}

let socket;
try {
  await waitForDebugger();
  const targetResponse = await fetch(
    `http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`,
    { method: "PUT" },
  );
  const target = await targetResponse.json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener("open", resolveOpen, { once: true });
    socket.addEventListener("error", rejectOpen, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.id && pending.has(payload.id)) {
      const { resolve: resolveCommand, reject } = pending.get(payload.id);
      pending.delete(payload.id);
      if (payload.error) reject(new Error(payload.error.message));
      else resolveCommand(payload.result);
    }
  });

  function command(method, params = {}) {
    const id = nextId;
    nextId += 1;
    return new Promise((resolveCommand, reject) => {
      pending.set(id, { resolve: resolveCommand, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }

  await command("Page.enable");
  await command("Runtime.enable");
  await command("Emulation.setDeviceMetricsOverride", {
    width,
    height: Math.min(captureHeight, 1200),
    deviceScaleFactor: 1,
    mobile: width < 768,
    screenWidth: width,
    screenHeight: Math.min(captureHeight, 1200),
    positionX: 0,
    positionY: 0,
  });
  await command("Emulation.setEmulatedMedia", {
    media: "screen",
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await command("Page.navigate", { url });
  for (let attempt = 0; attempt < 48; attempt += 1) {
    const ready = await command("Runtime.evaluate", {
      returnByValue: true,
      expression:
        "document.readyState === 'complete' && Boolean(document.querySelector('h1'))",
    });
    if (ready.result.value === true) break;
    await new Promise((resolveWait) => setTimeout(resolveWait, 250));
  }
  await new Promise((resolveWait) => setTimeout(resolveWait, 700));

  // Visit the full document before capture so view-timeline reveals and lazy
  // media reach their settled state in full-page screenshots.
  await command("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      const pause = (duration) => new Promise((resolve) => setTimeout(resolve, duration));
      const step = Math.max(Math.floor(innerHeight * 0.82), 560);
      const limit = document.documentElement.scrollHeight;
      for (let offset = 0; offset < limit; offset += step) {
        scrollTo({ top: offset, behavior: "instant" });
        await pause(45);
      }
      scrollTo({ top: 0, behavior: "instant" });
      await pause(180);
      return document.documentElement.scrollHeight;
    })()`,
  });

  if (action === "open-nav") {
    await command("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const toggle = document.querySelector('.mobile-nav-toggle');
        if (!toggle) return false;
        toggle.focus();
        toggle.click();
        return true;
      })()`,
    });
    await new Promise((resolveWait) => setTimeout(resolveWait, 350));
  }

  const audit = await command("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const unlabeled = [...document.querySelectorAll('input:not([type="hidden"]), select, textarea')]
        .filter((field) => !field.labels || field.labels.length === 0)
        .map((field) => field.id || field.name || field.tagName);
      const unnamedButtons = [...document.querySelectorAll('button, a[href]')]
        .filter((control) => !(control.getAttribute('aria-label') || control.textContent.trim() || control.querySelector('img[alt]')))
        .length;
      return {
        title: document.title,
        innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        horizontalOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
        scrollHeight: document.documentElement.scrollHeight,
        h1Count: document.querySelectorAll('h1').length,
        unlabeled,
        unnamedButtons,
        mobileNavigation: {
          expanded: document.querySelector('.mobile-nav-toggle')?.getAttribute('aria-expanded') ?? null,
          open: document.querySelector('.mobile-nav')?.getAttribute('data-open') ?? null,
          linkCount: document.querySelectorAll('.mobile-nav a').length,
          focusedControl: document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.trim().slice(0, 40) || null
        }
      };
    })()`,
  });
  const auditValue = audit.result.value;
  const screenshotHeight = Math.min(
    captureHeight,
    Math.ceil(auditValue.scrollHeight),
  );
  const screenshot = await command("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    fromSurface: true,
    clip: {
      x: 0,
      y: 0,
      width,
      height: screenshotHeight,
      scale: 1,
    },
  });
  await writeFile(output, Buffer.from(screenshot.data, "base64"));
  console.log(JSON.stringify({ url, width, output, ...auditValue }));
} finally {
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  if (!browser.killed) browser.kill();
}
