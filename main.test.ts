import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("line is within the 1-159 character gate", () => {
  assert.ok(LINE.length >= 1, "line must not be empty");
  assert.ok(LINE.length <= 159, `line is ${LINE.length} chars, gate is 159`);
});

test("line is a single line", () => {
  assert.ok(!LINE.includes("\n"), "line must not contain a newline");
  assert.ok(!LINE.includes("\r"), "line must not contain a carriage return");
});
