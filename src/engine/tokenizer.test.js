import { test, expect } from "vitest";
import { tokenize } from "./tokenizer.js";
test("return an empty list for empty text", () => {
  expect(tokenize("")).toEqual([]);
});
test("Recognize operator signs", () => {
  expect(tokenize("+-*/^")).toEqual([
    { type: "operator", value: "+" },
    { type: "operator", value: "-" },
    { type: "operator", value: "*" },
    { type: "operator", value: "/" },
    { type: "operator", value: "^" },
  ]);
});
test("Recognize parenthesis signs", () => {
  expect(tokenize("()")).toEqual([
    { type: "paren", value: "(" },
    { type: "paren", value: ")" },
  ]);
});
