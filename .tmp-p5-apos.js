const fs = require("fs");
const f = "src/app/attachment-style-test/page.tsx";
const lines = [778, 829, 1752, 1884, 1891, 1892, 1898, 1899, 1906, 1907];
const src = fs.readFileSync(f, "utf8");
const arr = src.split("\n"); // keeps trailing \r on CRLF lines; line numbers match eslint
let changed = 0;
for (const n of lines) {
  const i = n - 1;
  if (!arr[i].includes("'")) {
    console.log("no apostrophe at", n);
    continue;
  }
  arr[i] = arr[i].split("'").join("&apos;");
  changed++;
}
fs.writeFileSync(f, arr.join("\n"));
console.log("escaped apostrophes on", changed, "lines");
