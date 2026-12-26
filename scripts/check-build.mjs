import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import assert from "node:assert/strict";

const dist = path.resolve("dist");
const requiredFiles = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "og-card.png",
];

for (const file of requiredFiles) {
  await access(path.join(dist, file));
}

const html = await readFile(path.join(dist, "index.html"), "utf8");
const requiredFragments = [
  "<title>Iago Alonso — Systems &amp; Platform Engineer</title>",
  'rel="canonical" href="https://iagoalonso.xyz/"',
  'property="og:image" content="https://iagoalonso.xyz/og-card.png"',
  'type="application/ld+json"',
  'href="#main-content"',
];

for (const fragment of requiredFragments) {
  if (!html.includes(fragment)) {
    throw new Error(`Missing expected production markup: ${fragment}`);
  }
}

const forbiddenFragments = [
  "cloudflareinsights.com",
  "googletagmanager.com",
  "google-analytics.com",
  "facebook.net",
  "streetAddress",
  "postalCode",
  "addressLocality",
];

async function checkPrivacy() {
  const portrait = await readFile("src/assets/profile.jpeg");
  async function checkMetadata(bytes, file) {
    const meta = await sharp(bytes).metadata();
    for (const key of ["exif", "iptc", "xmp", "comments"]) {
      assert(!meta[key]?.length, `Hidden ${key} metadata in ${file}`);
    }
  }
  await checkMetadata(portrait, "source avatar");
  for (const file of await readdir(dist, { recursive: true })) {
    if (file === "_astro") continue;
    const bytes = await readFile(path.join(dist, file));
    assert(!bytes.equals(portrait), `Source avatar copied to ${file}`);
    if (/\.(avif|webp|jpe?g|png)$/i.test(file)) {
      await checkMetadata(bytes, file);
      continue;
    }
    assert(
      /\.(css|html|txt|xml|svg)$/.test(file),
      `Unexpected output: ${file}`,
    );
    const markup = bytes.toString("utf8");
    for (const fragment of forbiddenFragments) {
      assert(!markup.includes(fragment), `Forbidden ${fragment} in ${file}`);
    }
    assert(
      !/(?:@import|url\(\s*["']?(?:https?:)?\/\/)/i.test(markup),
      `External CSS resource in ${file}`,
    );
    if (!file.endsWith(".html")) continue;
    const data = markup.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    assert(data, `Missing JSON-LD in ${file}`);
    const person = JSON.parse(data[1]);
    assert.deepEqual(Object.keys(person).sort(), [
      "@context",
      "@type",
      "email",
      "jobTitle",
      "knowsAbout",
      "name",
      "sameAs",
      "url",
    ]);
    assert.equal(person["@type"], "Person");
    assert(
      !/<(?:script|iframe|embed|object|form|base)\b|\son[a-z]+=|(?:javascript|tel):/i.test(
        markup.replace(data[0], ""),
      ),
      `Unexpected active content in ${file}`,
    );
    for (const [, value] of markup.matchAll(
      /\b(?:src|srcset|poster)="([^"]*)"/gi,
    )) {
      for (const src of value.split(","))
        assert(/^\/(?!\/)/.test(src.trim()), `Non-local asset in ${file}`);
    }
    for (const [link] of markup.matchAll(/<link\b[^>]*>/gi)) {
      if (!link.includes('rel="canonical"'))
        assert(
          /href="\/(?!\/)/.test(link),
          `Non-local link resource in ${file}`,
        );
    }
  }
}

try {
  await checkPrivacy();
} catch (error) {
  console.error("❌ ERROR — Privacy check failed:", error.message);
  process.exit(1);
}

const assets = await readdir(path.join(dist, "_astro"));
if (!assets.some((file) => /profile\..+\.(avif|webp)$/.test(file))) {
  throw new Error("Optimized portrait variants were not generated");
}

console.log("Production output checks passed");
