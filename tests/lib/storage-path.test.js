const test = require("node:test");
const assert = require("node:assert/strict");

const {
  getStorageObjectPathFromPublicUrl,
} = require("../../src/lib/storage-path.js");

test("parses object path from Supabase public URL", () => {
  const url =
    "https://example.supabase.co/storage/v1/object/public/menu-images/shops/1/file.jpg";
  assert.equal(
    getStorageObjectPathFromPublicUrl(url, "menu-images"),
    "shops/1/file.jpg",
  );
});

test("returns null for wrong bucket", () => {
  const url =
    "https://example.supabase.co/storage/v1/object/public/shop-images/shops/1/file.jpg";
  assert.equal(getStorageObjectPathFromPublicUrl(url, "menu-images"), null);
});

test("returns null for invalid url", () => {
  assert.equal(getStorageObjectPathFromPublicUrl("not-a-url", "menu-images"), null);
});
