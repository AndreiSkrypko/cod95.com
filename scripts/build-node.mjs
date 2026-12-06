import { execSync } from "node:child_process";

process.env.DEPLOY_TARGET = "node";
execSync("vite build && node scripts/generate-sitemap.mjs", {
  stdio: "inherit",
  env: process.env,
});