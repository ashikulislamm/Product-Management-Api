import { hashName } from "./hash.js";

export const generateProductCode = (name) => {
  const clean = name.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean.length) throw new Error("Invalid product name");

  let ranges = [];
  let current = clean[0];
  let start = 0;

  for (let i = 1; i < clean.length; i++) {
    if (clean[i] > clean[i - 1]) {
      current += clean[i];
    } else {
      ranges.push({ str: current, start, end: i - 1 });
      current = clean[i];
      start = i;
    }
  }

  ranges.push({ str: current, start, end: clean.length - 1 });

  const maxLen = Math.max(...ranges.map(r => r.str.length));
  const longest = ranges.filter(r => r.str.length === maxLen);

  const substring = longest.map(l => l.str).join("");
  const startIndex = longest[0].start;
  const endIndex = longest[longest.length - 1].end;

  const hash = hashName(name);

  return `${hash}-${startIndex}${substring}${endIndex}`;
};