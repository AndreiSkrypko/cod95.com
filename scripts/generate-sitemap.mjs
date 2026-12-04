import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteOrigin = process.env.SITE_ORIGIN ?? "https://cod95.com";
const lastmod = new Date().toISOString().slice(0, 10);

/** Держим в sync с src/lib/sitemap-paths.ts */
const paths = [
  { path: "/", changefreq: "weekly", priority: 1 },
  { path: "/o-nas", changefreq: "monthly", priority: 0.85 },
  { path: "/informaciya", changefreq: "monthly", priority: 0.85 },
  { path: "/uslugi", changefreq: "weekly", priority: 0.9 },
  { path: "/uslugi/polska-kod-95", changefreq: "monthly", priority: 0.8 },
  { path: "/uslugi/litva-kod-95", changefreq: "monthly", priority: 0.8 },
  { path: "/uslugi/short-course", changefreq: "monthly", priority: 0.75 },
  { path: "/uslugi/long-course", changefreq: "monthly", priority: 0.75 },
  { path: "/uslugi/code95-lt-short", changefreq: "monthly", priority: 0.75 },
  { path: "/uslugi/code95-lt-long", changefreq: "monthly", priority: 0.75 },
  { path: "/uslugi/driver-card", changefreq: "monthly", priority: 0.75 },
  { path: "/uslugi/lt-retrain", changefreq: "monthly", priority: 0.75 },
  { path: "/uslugi/consultations", changefreq: "monthly", priority: 0.75 },
  { path: "/statyi", changefreq: "weekly", priority: 0.8 },
  { path: "/statyi/korotkiy-ili-dlinnyy-kurs", changefreq: "monthly", priority: 0.65 },
  { path: "/statyi/kod-95-belarus-varshava", changefreq: "monthly", priority: 0.65 },
  { path: "/statyi/polskiy-i-litovskiy-kod-95", changefreq: "monthly", priority: 0.65 },
  { path: "/kontakty", changefreq: "monthly", priority: 0.8 },
  { path: "/zapis", changefreq: "monthly", priority: 0.75 },
  { path: "/pravovaya-informaciya", changefreq: "yearly", priority: 0.4 },
  { path: "/politika-konfidencialnosti", changefreq: "yearly", priority: 0.35 },
  { path: "/regulamin-uslug", changefreq: "yearly", priority: 0.35 },
  { path: "/politika-cookie", changefreq: "yearly", priority: 0.35 },
];

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const body = paths
  .map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(`${siteOrigin}${entry.path}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority.toFixed(2)}</priority>\n  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

const out = join(root, "public", "sitemap.xml");
writeFileSync(out, xml, "utf8");
console.log(`Wrote ${out} (${paths.length} URLs)`);