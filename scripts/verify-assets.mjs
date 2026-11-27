import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const siteRoot = path.join(root, "apps", "site");
const publicRoot = path.join(siteRoot, "public");
const sourceRoot = path.join(siteRoot, "src");
const bannedHost = ["lawngreen-kingfisher-468763", "hostingersite.com"].join(".");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const requiredPublicFiles = [
  "apple-touch-icon.png",
  "assets/buudy-dermatologist-verdict-poster.jpg",
  "assets/buudy-dermatologist-verdict.mp4",
  "assets/buudy-exit-popup-20261104.js",
  "assets/buudy-exit-popup.js",
  "assets/index-DC2ppqvE.css",
  "assets/microsoft-consent-mode.js",
  "assets/outbound-button-loader.json",
  "assets/outbound-interactions-v2.js",
  "favicon.ico",
  "favicon.png",
  "favicon.svg",
  "gallery/buudy-led-mask/full/01-buudy-led-mask-front.webp",
  "gallery/buudy-led-mask/full/02-buudy-led-mask-side-profile.webp",
  "gallery/buudy-led-mask/full/03-buudy-led-mask-anti-ageing-mode.webp",
  "gallery/buudy-led-mask/full/04-buudy-led-mask-blue-light-acne.webp",
  "gallery/buudy-led-mask/full/05-buudy-led-mask-packaging.webp",
  "gallery/buudy-led-mask/full/06-buudy-led-mask-results.webp",
  "gallery/buudy-led-mask/full/07-buudy-led-mask-controller.webp",
  "gallery/buudy-led-mask/full/08-buudy-led-mask-lifestyle-use.webp",
  "gallery/buudy-led-mask/full/09-buudy-led-mask-home-spa.webp",
  "gallery/buudy-led-mask/full/10-buudy-led-mask-dermatologist-recommended.webp",
  "gallery/buudy-led-mask/full/11-buudy-led-mask-flexible-silicone.webp",
  "gallery/buudy-led-mask/full/12-buudy-led-mask-near-infrared.webp",
  "gallery/buudy-led-mask/full/13-buudy-led-mask-starter-kit.webp",
  "gallery/buudy-led-mask/full/14-buudy-led-mask-award-2026.webp",
  "gallery/buudy-led-mask/full/15-buudy-led-mask-warranty.webp",
  "gallery/buudy-led-mask/full/57-w-1.webp",
  "gallery/buudy-led-mask/manifest.json",
  "gallery/buudy-led-mask/thumb/01-buudy-led-mask-front.webp",
  "gallery/buudy-led-mask/thumb/02-buudy-led-mask-side-profile.webp",
  "gallery/buudy-led-mask/thumb/03-buudy-led-mask-anti-ageing-mode.webp",
  "gallery/buudy-led-mask/thumb/04-buudy-led-mask-blue-light-acne.webp",
  "gallery/buudy-led-mask/thumb/05-buudy-led-mask-packaging.webp",
  "gallery/buudy-led-mask/thumb/06-buudy-led-mask-results.webp",
  "gallery/buudy-led-mask/thumb/07-buudy-led-mask-controller.webp",
  "gallery/buudy-led-mask/thumb/08-buudy-led-mask-lifestyle-use.webp",
  "gallery/buudy-led-mask/thumb/09-buudy-led-mask-home-spa.webp",
  "gallery/buudy-led-mask/thumb/10-buudy-led-mask-dermatologist-recommended.webp",
  "gallery/buudy-led-mask/thumb/11-buudy-led-mask-flexible-silicone.webp",
  "gallery/buudy-led-mask/thumb/12-buudy-led-mask-near-infrared.webp",
  "gallery/buudy-led-mask/thumb/13-buudy-led-mask-starter-kit.webp",
  "gallery/buudy-led-mask/thumb/14-buudy-led-mask-award-2026.webp",
  "gallery/buudy-led-mask/thumb/15-buudy-led-mask-warranty.webp",
  "icon-192.png",
  "img/14.webp",
  "img/35-w.webp",
  "img/39-w.webp",
  "img/57-w.webp",
  "img/93-w.webp",
  "img/94-w.webp",
  "img/Beauty Pie.png",
  "img/Dr Dennis Gross.png",
  "img/E-Book-w.webp",
  "img/Keskin-1.png",
  "img/LED Mask With Certification Badge.webp",
  "img/Odelyne-1.jpeg",
  "img/Sallybeauty.png",
  "img/Sensse.png",
  "img/Smiling blonde with LED mask case.webp",
  "img/TOP 5 LED Mask (4).webp",
  "img/TOP 5 LED Mask UK.webp",
  "img/TOP 5 LED Mask US.webp",
  "img/TOP 5 LED Mask uk.png",
  "img/TOP 5 LED Mask-10.png",
  "img/TOP 5 LED Mask-11.png",
  "img/TOP 5 LED Mask-12.png",
  "img/TOP 5 LED Mask-13.png",
  "img/TOP 5 LED Mask-14.png",
  "img/TOP 5 LED Mask-2.png",
  "img/TOP 5 LED Mask-3.png",
  "img/TOP 5 LED Mask-4.png",
  "img/TOP 5 LED Mask-5.png",
  "img/TOP 5 LED Mask-6.png",
  "img/TOP 5 LED Mask-7.png",
  "img/TOP 5 LED Mask-8.png",
  "img/TOP 5 LED Mask-9.png",
  "img/TOP 5 LED Mask.png",
  "img/TOP 5 LED Mask.webp",
  "img/Untitled design.png",
  "img/Veoskin.png",
  "img/WhatsApp Image 2026-02-08 at 12.16.22 AM.jpeg",
  "img/WhatsApp Image 2026-02-08 at 12.18.58 AM.jpeg",
  "img/WhatsApp Image 2026-04-23 at 9.36.22 AM.jpeg",
  "img/best-product-badge.png",
  "img/buudy-blue-light-no1-pick.png",
  "img/currentbody.png",
  "img/deluxskin.png",
  "img/dense_led_macro_1774237501628.png",
  "img/dr-megan-vincze-avatar-v2.png",
  "img/dr-megan-vincze-avatar.png",
  "img/dr-megan-vincze-portrait.png",
  "img/dr-megan-vincze.png",
  "img/drdennis.png",
  "img/hair/about-trust-hair-dryer.webp",
  "img/hair/dyson.webp",
  "img/hair/expert.webp",
  "img/hair/ghd.jpg",
  "img/hair/loreal_new.webp",
  "img/hair/muuhu-comb.webp",
  "img/hair/muuhu-expert-hair-ebook.webp",
  "img/hair/muuhu-luxury-case.webp",
  "img/hair/muuhu_product_1x1.webp",
  "img/hair/shark.png",
  "img/hair/top5-uk.webp",
  "img/hair/vs-dyson-shark-muuhu.webp",
  "img/hair/vs-dyson.webp",
  "img/hair/vs-ghd.webp",
  "img/hair/vs-shark.webp",
  "img/kala-1.jpg",
  "img/lavenza.png",
  "img/luxury_mask_markup_1774237538064.png",
  "img/neck_led_mask_1774237229811.png",
  "img/omnilux.png",
  "img/pure derma.jpeg",
  "img/qure.png",
  "img/seven_colors_mask_1774237479088.png",
  "img/shark.png",
  "img/theraface.png",
  "llms-full.txt",
  "llms.txt",
  "robots.txt",
  "sitemap.xml",
  "videos/buudy-dermatologist-verdict-poster.jpg",
  "videos/buudy-dermatologist-verdict.mp4",
  "videos/buudy-video-thumbnail-megan.png",
  "videos/currentbody-verdict-poster.jpg",
  "videos/currentbody-verdict.webm",
  "videos/dr-dennis-verdict-poster.jpg",
  "videos/dr-dennis-verdict.webm",
  "videos/omnilux-verdict-poster.jpg",
  "videos/omnilux-verdict.webm",
  "videos/shark-verdict-poster.jpg",
  "videos/shark-verdict.webm"
];

for (const file of requiredPublicFiles) {
  assert(fs.existsSync(path.join(publicRoot, file)), `${file} must exist in apps/site/public`);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory() && [".next", ".turbo", "node_modules"].includes(entry.name)) return [];
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return fullPath;
  });
}

const localAssetRefs = new Set();
for (const file of walk(sourceRoot)) {
  if (!/\.(tsx|ts|css)$/.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/["'`](\/(?:assets|img)\/[^"'`)]+)["'`]/g)) {
    localAssetRefs.add(match[1]);
  }
}

for (const ref of localAssetRefs) {
  const assetPath = path.join(publicRoot, ref.slice(1));
  assert(fs.existsSync(assetPath), `${ref} is referenced but missing from public`);
}

const textExtensions = new Set([".css", ".js", ".json", ".md", ".mjs", ".ts", ".tsx", ".txt", ".xml"]);
for (const file of walk(siteRoot)) {
  if (!textExtensions.has(path.extname(file).toLowerCase())) continue;
  const text = fs.readFileSync(file, "utf8");
  assert(!text.includes(bannedHost), `${path.relative(root, file)} must not reference the removed external host`);
}

const publicEntries = walk(publicRoot).map((file) => path.relative(publicRoot, file).replaceAll("\\", "/")).sort();
for (const file of publicEntries) {
  assert(requiredPublicFiles.includes(file), `${file} is not part of the approved public asset set`);
}

console.log("Public asset verification passed");
