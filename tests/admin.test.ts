import assert from "node:assert/strict";
import { test } from "node:test";
import { verifyAdminSession } from "@/services/adminSession";
import { apiClient } from "@/services/apiClient";
import { signIn, signOut, loginError } from "@/services/adminApi";

function failure(status: number, code?: string) {
  return {
    isAxiosError: true,
    response: { status, data: { error: { code } } },
  };
}

test("a missing cookie never starts a session check", async (ctx) => {
  const get = ctx.mock.method(apiClient, "get", async () => {
    throw new Error();
  });
  assert.equal((await verifyAdminSession()).state, "guest");
  assert.equal(get.mock.callCount(), 0);
});
test("checks the cookie with the backend without returning the token", async (ctx) => {
  const get = ctx.mock.method(apiClient, "get", async () => ({
    data: {
      user: { email: "test@example.com", role: "admin" },
      expires_at: "2099-01-01T00:00:00Z",
    },
  }));
  assert.deepEqual(await verifyAdminSession("example"), {
    state: "authenticated",
    email: "test@example.com",
  });
  assert.deepEqual(get.mock.calls[0].arguments, [
    "/sessions/current",
    { headers: { Cookie: "session=example" }, maxRedirects: 0 },
  ]);
});
test("a missing or non-admin role cannot open the dashboard", async (ctx) => {
  const roles = [undefined, "viewer"];
  ctx.mock.method(apiClient, "get", async () => ({
    data: {
      user: { email: "test@example.com", role: roles.shift() },
      expires_at: "2099-01-01T00:00:00Z",
    },
  }));
  assert.equal((await verifyAdminSession("example")).state, "guest");
  assert.equal((await verifyAdminSession("example")).state, "guest");
});
test("invalid, disabled, expired or unverifiable sessions do not grant access", async (ctx) => {
  const answers = [401, 403, 503, 0, 1];
  ctx.mock.method(apiClient, "get", async () => {
    const status = answers.shift();
    if (status && status > 1) throw failure(status);
    return {
      data: status
        ? {}
        : {
            user: { email: "test@example.com", role: "admin" },
            expires_at: "2000-01-01T00:00:00Z",
          },
    };
  });
  for (const state of ["guest", "guest", "unavailable", "guest", "unavailable"])
    assert.equal((await verifyAdminSession("example")).state, state);
});
test("posts credentials unchanged except for email whitespace and deletes the current session", async (ctx) => {
  const post = ctx.mock.method(apiClient, "post", async () => ({}));
  const del = ctx.mock.method(apiClient, "delete", async () => ({}));
  await signIn(" test@example.com ", " test input ");
  assert.deepEqual(post.mock.calls[0].arguments, [
    "/sessions",
    { email: "test@example.com", password: " test input " },
  ]);
  await signOut();
  assert.deepEqual(del.mock.calls[0].arguments, ["/sessions/current"]);
});
test("distinguishes authentication, origin, validation and rate errors", () => {
  assert.equal(loginError(failure(401)), "incorrect");
  assert.equal(loginError(failure(403, "account_disabled")), "disabled");
  assert.equal(loginError(failure(403)), "forbidden");
  assert.equal(loginError(failure(422)), "invalid");
  assert.equal(loginError(failure(429)), "limited");
  assert.equal(loginError(new Error()), "unavailable");
});
