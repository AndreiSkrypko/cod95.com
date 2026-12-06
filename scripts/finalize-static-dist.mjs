import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const publicDir = join(root, "public");

if (!existsSync(dist)) {
  console.error("finalize-static-dist: dist/ not found — run npm run build first.");
  process.exit(1);
}

function copyPublicAsset(name) {
  const from = join(publicDir, name);
  const to = join(dist, name);
  if (!existsSync(from)) return;
  cpSync(from, to, { recursive: true, force: true });
}

for (const name of readdirSync(publicDir)) {
  const from = join(publicDir, name);
  const to = join(dist, name);
  if (name === ".htaccess" || !existsSync(to)) {
    copyPublicAsset(name);
    continue;
  }
  if (statSync(from).isDirectory() && name === "assets") {
    const bitrixFrom = join(from, "bitrix");
    const bitrixTo = join(to, "bitrix");
    if (existsSync(bitrixFrom) && !existsSync(bitrixTo)) {
      mkdirSync(join(to), { recursive: true });
      cpSync(bitrixFrom, bitrixTo, { recursive: true });
    }
  }
}

const serverDir = join(dist, "server");
if (existsSync(serverDir)) {
  rmSync(serverDir, { recursive: true, force: true });
}

const nitroJson = join(dist, "nitro.json");
if (existsSync(nitroJson)) rmSync(nitroJson);

console.log("finalize-static-dist: dist/ ready for static upload (no server bundle).");