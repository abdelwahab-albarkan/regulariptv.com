#!/usr/bin/env node
/**
 * Curates unique, high-quality WebP/SVG assets from `images germany/`
 * into `public/images/` with SHA-256 hash deduplication.
 *
 * Fails loudly if ANY two destination images have identical content hashes
 * or if a source file is missing.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const srcBase = path.join(root, "images germany");
const destBase = path.join(root, "public", "images");

const MANIFEST = [
  // Hero & Homepage Visual Highlights
  { src: "iptv-deutschland-hero.webp", dest: "hero/hero-main.webp" },
  { src: "home/living-room-hero.webp", dest: "hero/cinema-living-room.webp" },
  { src: "iptv-familie-fernsehen.webp", dest: "hero/family-tv.webp" },
  { src: "iptv-heimkino.webp", dest: "hero/heimkino-4k.webp" },
  { src: "bundesliga-stadion.webp", dest: "hero/sport-stadium.webp" },
  { src: "iptv-ohne-buffering-illustration.webp", dest: "hero/no-buffering.webp" },

  // Devices (100% unique per device card)
  { src: "devices/frameless-smart-tv.webp", dest: "devices/smart-tv.webp" },
  { src: "iptv-apple-tv-4k.webp", dest: "devices/streaming-box.webp" },
  { src: "devices/smartphone-in-hand.webp", dest: "devices/mobile.webp" },
  { src: "iptv-macbook-pro.webp", dest: "devices/desktop.webp" },
  { src: "iptv-fire-tv-stick.webp", dest: "devices/fire-tv.webp" },
  { src: "iptv-lg-smart-tv.webp", dest: "devices/lg-tv.webp" },
  { src: "iptv-multi-geraete.webp", dest: "devices/multi-device.webp" },

  // Guides & Blog (1 unique image per guide & per blog article)
  { src: "iptv-samsung-tv-setup.webp", dest: "guides/guide-smart-tv.webp" },
  { src: "devices/streaming-stick-tv.webp", dest: "guides/guide-streaming-box.webp" },
  { src: "iptv-streaming-technologie.webp", dest: "guides/guide-network.webp" },
  { src: "iptv-vs-kabel-infografik.webp", dest: "guides/blog-iptv-ott.webp" },
  { src: "devices/devices-collection.webp", dest: "guides/blog-hardware.webp" },

  // Comparison, Support & Payment Badges
  { src: "iptv-anbieter-vergleich-2026.webp", dest: "ui/comparison-banner.webp" },
  { src: "iptv-support-team.webp", dest: "ui/support-team.webp" },
  { src: "iptv-sichere-zahlung.webp", dest: "ui/safe-payment.webp" },
  { src: "paypal-logo.webp", dest: "payments/paypal.webp" },
  { src: "visa-logo.webp", dest: "payments/visa.webp" },
  { src: "mastercard-logo.webp", dest: "payments/mastercard.webp" },
  { src: "apple-pay-logo.webp", dest: "payments/apple-pay.webp" },

  // Review Avatars (6 unique portraits from revriw/)
  { src: "revriw/pexels-alpha-iliya-2149105184-32064778 (1).webp", dest: "reviews/avatar-1.webp" },
  { src: "revriw/pexels-andreas-suwardy-2152085739-39131498.webp", dest: "reviews/avatar-2.webp" },
  { src: "revriw/pexels-anna-nekrashevich-6801642.webp", dest: "reviews/avatar-3.webp" },
  { src: "revriw/pexels-d-ng-thanh-tu-2922122-10341324.webp", dest: "reviews/avatar-4.webp" },
  { src: "revriw/pexels-hao-peng-2148478861-30976004.webp", dest: "reviews/avatar-5.webp" },
  { src: "revriw/pexels-helenalopes-27086758.webp", dest: "reviews/avatar-6.webp" },

  // Open Graph
  { src: "og/default-og.svg", dest: "og/default-og.svg" },
];

const seenHashes = new Map();
let copied = 0;

for (const item of MANIFEST) {
  const srcPath = path.join(srcBase, item.src);
  if (!fs.existsSync(srcPath)) {
    console.error(`Missing source image: ${item.src}`);
    process.exit(1);
  }
  const buf = fs.readFileSync(srcPath);
  const hash = crypto.createHash("sha256").update(buf).digest("hex");

  if (seenHashes.has(hash)) {
    console.error(
      `DUPLICATE IMAGE DETECTED: "${item.src}" has identical hash to "${seenHashes.get(hash)}"!`,
    );
    process.exit(1);
  }
  seenHashes.set(hash, item.src);

  const destPath = path.join(destBase, item.dest);
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, buf);
  copied++;
}

console.log(`Curated ${copied} unique images into public/images/ (0 SHA-256 duplicates).`);
