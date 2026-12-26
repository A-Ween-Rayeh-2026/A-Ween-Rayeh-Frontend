import assert from "node:assert/strict";
import { test } from "node:test";
import { canAccessAdmin } from "@/admin/ability";

test("a verified admin session grants dashboard access", () => {
  assert.equal(
    canAccessAdmin({ state: "authenticated", email: "admin@example.com" }),
    true,
  );
});

test("guests cannot access the admin panel", () => {
  assert.equal(canAccessAdmin({ state: "guest" }), false);
});

test("a session verification outage does not grant access", () => {
  assert.equal(canAccessAdmin({ state: "unavailable" }), false);
});

test("admin permissions do not carry over to the next request", () => {
  canAccessAdmin({ state: "authenticated", email: "admin@example.com" });
  assert.equal(canAccessAdmin({ state: "guest" }), false);
});
