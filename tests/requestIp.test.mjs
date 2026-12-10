import test from "node:test";
import assert from "node:assert/strict";
import { getClientIp } from "../src/lib/requestIp.ts";

test("Cloudflare client IP takes precedence over forwarded headers", () => {
  const request = new Request("https://example.test", { headers: { "cf-connecting-ip": "203.0.113.9", "x-forwarded-for": "198.51.100.2" } });
  assert.equal(getClientIp(request), "203.0.113.9");
});

test("real IP and forwarded IP are safe fallbacks", () => {
  assert.equal(getClientIp(new Request("https://example.test", { headers: { "x-real-ip": "203.0.113.4" } })), "203.0.113.4");
  assert.equal(getClientIp(new Request("https://example.test", { headers: { "x-forwarded-for": "203.0.113.5, 10.0.0.1" } })), "203.0.113.5");
  assert.equal(getClientIp(new Request("https://example.test")), "unknown");
});
