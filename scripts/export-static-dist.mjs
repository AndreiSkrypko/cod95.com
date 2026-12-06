import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PRERENDER_ROUTES } from "./prerender-routes.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const publicDir = join(dist, "public");
const serverEntry = join(dist, "server", "index.mjs");
const PORT = 34567;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(url, attempts = 60) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (res.ok || res.status === 304) return;
    } catch {
      /* retry */
    }
    await sleep(500);
  }
  throw new Error(`Server did not start at ${url}`);
}

function routeToFile(route) {
  if (route === "/") return join(dist, "index.html");
  const segment = route.startsWith("/") ? route.slice(1) : route;
  return join(dist, segment, "index.html");
}

if (!existsSync(serverEntry)) {
  console.error("export-static-dist: run vite build (node preset) first — missing dist/server/index.mjs");
  process.exit(1);
}

const child = spawn(process.execPath, [serverEntry], {
  cwd: root,
  env: { ...process.env, PORT: String(PORT), NODE_ENV: "production", HOST: "127.0.0.1" },
  stdio: ["ignore", "pipe", "pipe"],
});

let serverLog = "";
child.stderr?.on("data", (chunk) => {
  serverLog += chunk.toString();
});
child.stdout?.on("data", (chunk) => {
  serverLog += chunk.toString();
});

const shutdown = () => {
  if (!child.killed) child.kill("SIGTERM");
};

process.on("exit", shutdown);
process.on("SIGINT", () => {
  shutdown();
  process.exit(1);
});

try {
  await waitForServer(`http://127.0.0.1:${PORT}/`);

  for (const route of PRERENDER_ROUTES) {
    const res = await fetch(`http://127.0.0.1:${PORT}${route}`, { redirect: "follow" });
    if (!res.ok) {
      throw new Error(`Prerender ${route} failed: HTTP ${res.status}`);
    }
    const html = await res.text();
    const out = routeToFile(route);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html, "utf8");
    console.log(`prerender: ${route} → ${out.replace(root + "\\", "").replace(root + "/", "")}`);
  }

  if (existsSync(publicDir)) {
    for (const name of ["assets", "brand", "favicon.ico", "favicon.svg", "favicon-32.png", "apple-touch-icon.png", "logo.png", "logo-baza.png", "og-default.webp"]) {
      const from = join(publicDir, name);
      const to = join(dist, name);
      if (existsSync(from)) {
        cpSync(from, to, { recursive: true, force: true });
      }
    }
    rmSync(publicDir, { recursive: true, force: true });
  }

  const serverDir = join(dist, "server");
  if (existsSync(serverDir)) rmSync(serverDir, { recursive: true, force: true });

  const nitroJson = join(dist, "nitro.json");
  if (existsSync(nitroJson)) rmSync(nitroJson);

  console.log("export-static-dist: static HTML export complete.");
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  if (serverLog) console.error(serverLog.slice(-2000));
  process.exitCode = 1;
} finally {
  shutdown();
}