import { execSync } from "node:child_process";

process.env.DEPLOY_TARGET = "node";
process.env.STATIC_EXPORT = "true";

execSync("vite build && node scripts/generate-sitemap.mjs", {
  stdio: "inherit",
  env: process.env,
});

await import("./export-static-dist.mjs");
await import("./finalize-static-dist.mjs");