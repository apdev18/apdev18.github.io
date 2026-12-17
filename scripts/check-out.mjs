// Memastikan hasil `next build` (folder out/) berisi semua halaman yang wajib ada di GitHub Pages.
import { existsSync, readFileSync } from "node:fs";

const required = ["out/index.html", "out/en/index.html", "out/eoffice-prabu/index.html", "out/404.html"];
const missing = required.filter((p) => !existsSync(p));

if (missing.length) {
  console.error("Missing in out/:", missing.join(", "));
  process.exit(1);
}
if (!readFileSync("out/404.html", "utf8").includes("Halaman tidak ditemukan")) {
  console.error("out/404.html is not the site's own 404 page");
  process.exit(1);
}
console.log("out/ OK:", required.length, "files");
