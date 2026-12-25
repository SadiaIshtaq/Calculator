export function tokenize(input) {
  const tokens = [];
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if ("+-*/^".includes(char)) {
      tokens.push({ type: "operator", value: char });
    } else if ("()".includes(char)) {
      tokens.push({ type: "paren", value: char });
    }
  }
  return tokens;
}
