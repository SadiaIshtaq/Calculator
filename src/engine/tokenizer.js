export function tokenize(input) {
  const tokens = [];
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === "+") {
      tokens.push({ type: "operator", value: "+" });
    }
  }
  return tokens;
}
