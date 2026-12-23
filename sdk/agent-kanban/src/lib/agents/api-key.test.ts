import assert from "node:assert/strict"
import test from "node:test"

import { isSupportedCursorApiKey } from "./api-key.ts"

test("accepts legacy crsr_ keys", () => {
  assert.equal(isSupportedCursorApiKey("crsr_abc123"), true)
  assert.equal(isSupportedCursorApiKey("  crsr_abc123  "), true)
})

test("accepts fine-grained grok_ keys", () => {
  assert.equal(isSupportedCursorApiKey("grok_abc123"), true)
  assert.equal(isSupportedCursorApiKey("  grok_abc123  "), true)
})

test("rejects empty and unknown prefixes", () => {
  assert.equal(isSupportedCursorApiKey(""), false)
  assert.equal(isSupportedCursorApiKey("   "), false)
  assert.equal(isSupportedCursorApiKey("sk_abc123"), false)
  assert.equal(isSupportedCursorApiKey("CRSR_abc123"), false)
})
