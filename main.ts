// Longest palindromic substring length, one input line at a time.
//
// Reads all of stdin, splits it into lines, and prints one integer per
// line: the length of the longest palindromic substring of that line.
// Manacher's algorithm gives O(n) time per line, so lines of several
// thousand characters (or far longer) are handled easily. Characters
// are compared exactly as written: case and spaces count.

function longestPalindromeLength(line: string): number {
  // Work on code points so characters outside the BMP count as one.
  const s: string[] = Array.from(line);
  const n = s.length;
  if (n === 0) return 0;

  let best = 1;

  // Odd-length palindromes: d1[i] = radius count centered at i,
  // covering s[i - d1[i] + 1 .. i + d1[i] - 1], length 2 * d1[i] - 1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // Even-length palindromes: d2[i] = radius centered between i-1 and i,
  // covering s[i - d2[i] .. i + d2[i] - 1], length 2 * d2[i].
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

const chunks: Buffer[] = [];
process.stdin.on("data", (chunk: Buffer) => chunks.push(chunk));
process.stdin.on("end", () => {
  const text = Buffer.concat(chunks).toString("utf8");
  if (text.length === 0) return; // no lines in, no lines out
  const lines = text.split("\n");
  // A final newline terminates the last line; it does not add an
  // extra empty line. An intentional trailing empty line still
  // shows up ("a\n\n" -> ["a", ""] after this pop).
  if (lines[lines.length - 1] === "") lines.pop();
  const out: string[] = [];
  for (const raw of lines) {
    // Tolerate CRLF input: the carriage return is line ending,
    // not part of the string. Other whitespace is kept as-is.
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    out.push(String(longestPalindromeLength(line)));
  }
  process.stdout.write(out.join("\n") + "\n");
});
