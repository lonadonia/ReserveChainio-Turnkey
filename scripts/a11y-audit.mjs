import { spawn } from "node:child_process";
import { readFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";

const origin = process.env.QA_ORIGIN ?? "http://localhost:3000";
const browserPath =
  process.env.EDGE_PATH ??
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const checks = [
  ["/", 1440],
  ["/registry", 390],
  ["/waitlist", 430],
  ["/passports/RC-DAP-DEMO-CU-001", 390],
  ["/admin", 430],
];
const port = 9700 + Math.floor(Math.random() * 200);
const profile = resolve(".data", "qa", `edge-a11y-${Date.now()}`);
await mkdir(profile, { recursive: true });
const axeSource = await readFile(
  resolve("node_modules", "axe-core", "axe.min.js"),
  "utf8",
);

const browser = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);
browser.unref();

async function debuggerReady() {
  for (let attempt = 0; attempt < 160; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return;
    } catch {
      // Browser is starting.
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 100));
  }
  throw new Error("Accessibility browser did not become ready.");
}

let socket;
try {
  await debuggerReady();
  const targetResponse = await fetch(
    `http://127.0.0.1:${port}/json/new?${encodeURIComponent(origin)}`,
    { method: "PUT" },
  );
  const target = await targetResponse.json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener("open", resolveOpen, { once: true });
    socket.addEventListener("error", rejectOpen, { once: true });
  });

  let id = 1;
  const pending = new Map();
  let runtimeErrors = [];
  socket.addEventListener("message", (event) => {
    const payload = JSON.parse(String(event.data));
    if (payload.method === "Runtime.exceptionThrown") {
      runtimeErrors.push(
        payload.params?.exceptionDetails?.text ?? "Unhandled runtime exception",
      );
    }
    if (
      payload.method === "Log.entryAdded" &&
      payload.params?.entry?.level === "error"
    ) {
      runtimeErrors.push(payload.params.entry.text);
    }
    if (!payload.id || !pending.has(payload.id)) return;
    const waiter = pending.get(payload.id);
    pending.delete(payload.id);
    if (payload.error) waiter.reject(new Error(payload.error.message));
    else waiter.resolve(payload.result);
  });
  const command = (method, params = {}) =>
    new Promise((resolveCommand, reject) => {
      const commandId = id;
      id += 1;
      pending.set(commandId, { resolve: resolveCommand, reject });
      socket.send(JSON.stringify({ id: commandId, method, params }));
    });

  await command("Page.enable");
  await command("Runtime.enable");
  await command("Log.enable");
  const failures = [];
  for (const [path, width] of checks) {
    runtimeErrors = [];
    await command("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
      screenWidth: width,
      screenHeight: 900,
    });
    await command("Page.navigate", { url: new URL(path, origin).toString() });
    for (let attempt = 0; attempt < 48; attempt += 1) {
      const ready = await command("Runtime.evaluate", {
        returnByValue: true,
        expression:
          "document.readyState === 'complete' && Boolean(document.querySelector('h1'))",
      });
      if (ready.result.value === true) break;
      await new Promise((resolveWait) => setTimeout(resolveWait, 250));
    }
    await command("Runtime.evaluate", { expression: axeSource });
    const audit = await command("Runtime.evaluate", {
      awaitPromise: true,
      returnByValue: true,
      expression: `axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
        }
      }).then((result) => ({
        violations: result.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          description: violation.description,
          nodes: violation.nodes.map((node) => node.target.join(' '))
        }))
      }))`,
    });
    const violations = audit.result.value.violations;
    const material = violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact),
    );
    console.log(
      `${path} @ ${width}px: ${violations.length} total, ${material.length} serious/critical`,
    );
    for (const violation of material) {
      failures.push({ path, width, ...violation });
    }
    for (const error of runtimeErrors) {
      failures.push({
        path,
        width,
        id: "runtime-console-error",
        impact: "serious",
        description: error,
        nodes: [],
      });
    }
  }

  if (failures.length > 0) {
    console.error(JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  } else {
    console.log(
      "Accessibility audit passed with no serious or critical WCAG violations.",
    );
  }
} finally {
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  if (!browser.killed) browser.kill();
}
