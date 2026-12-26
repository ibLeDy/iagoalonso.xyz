import assert from "node:assert/strict";

const port = Number(process.env.SITE_PORT);
assert(
  Number.isInteger(port) && port > 0,
  "Set SITE_PORT to the local Compose port",
);
async function check(path, status, cache) {
  const response = await fetch(new URL(path, `http://127.0.0.1:${port}`), {
    redirect: "error",
  });
  assert.equal(response.status, status, path);
  assert.equal(response.headers.get("referrer-policy"), "no-referrer", path);
  assert.match(
    response.headers.get("content-security-policy") ?? "",
    /frame-ancestors 'none'/,
    path,
  );
  if (cache) assert.equal(response.headers.get("cache-control"), cache, path);
  return response.text();
}

try {
  const home = await check("/", 200, "no-cache");
  const asset = home.match(/href="(\/_astro\/[^"]+\.css)"/)?.[1];
  assert(asset, "Missing hashed stylesheet");
  await check(asset, 200, "public, max-age=31536000, immutable");
  await check("/favicon.svg", 200, "public, max-age=604800");
  await check("/healthz", 204);
  for (const path of ["/missing", "/.env", "/50x.html", "/profile.jpeg"]) {
    assert.match(await check(path, 404), /This path leads nowhere/);
  }
  console.log("Container checks passed");
} catch (error) {
  console.error("❌ ERROR — Container check failed:", error.message);
  process.exitCode = 1;
}
