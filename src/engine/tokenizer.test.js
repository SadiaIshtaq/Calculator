import { test, expect } from "vitest";
import { tokenize } from "./tokenizer.js";
test("return an empty list for empty text", () => {
  expect(tokenize("")).toEqual([]);
});
