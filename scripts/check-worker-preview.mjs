import { spawn, spawnSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const port = 8791;
const origin = `http://127.0.0.1:${port}`;
const child = spawn(
  process.execPath,
  [
    "node_modules/wrangler/bin/wrangler.js",
    "dev",
    "--port",
    String(port),
    "--ip",
    "127.0.0.1"
  ],
  {
    cwd: process.cwd(),
    env: {
      ...process.env,
      WRANGLER_SEND_METRICS: "false"
    },
    stdio: ["ignore", "pipe", "pipe"]
  }
);

let output = "";
child.stdout.on("data", (chunk) => {
  output += chunk.toString();
});
child.stderr.on("data", (chunk) => {
  output += chunk.toString();
});

async function waitForPreview() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`Wrangler exited early with code ${child.exitCode}.\n${output}`);
    }

    try {
      const response = await fetch(`${origin}/api/health`, {
        signal: AbortSignal.timeout(20_000)
      });
      if (response.ok) {
        return response;
      }
    } catch {
      // The local Workers runtime is still starting.
    }

    await delay(1_000);
  }

  throw new Error(`Wrangler did not become ready.\n${output}`);
}

try {
  const health = await waitForPreview();
  const healthBody = await health.text();
  const home = await fetch(origin, { signal: AbortSignal.timeout(10_000) });
  const registry = await fetch(`${origin}/registry`, {
    signal: AbortSignal.timeout(10_000)
  });

  if (!home.ok || !registry.ok) {
    throw new Error(
      `Worker preview failed: home=${home.status}, registry=${registry.status}.\n${output}`
    );
  }

  console.log(
    `Worker preview passed: health=${health.status}, home=${home.status}, registry=${registry.status}, healthBody=${healthBody}`
  );
} finally {
  child.kill("SIGTERM");

  if (process.platform === "win32" && child.pid) {
    spawnSync("taskkill", ["/pid", String(child.pid), "/t", "/f"], {
      stdio: "ignore"
    });
  }
}
