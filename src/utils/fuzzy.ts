function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  // Use two-row rolling array to keep memory small
  let prev = Array.from({ length: n + 1 }, (_, j) => j)
  let curr = new Array<number>(n + 1)
  for (let i = 1; i <= m; i++) {
    curr[0] = i
    for (let j = 1; j <= n; j++) {
      curr[j] =
        a[i - 1] === b[j - 1]
          ? prev[j - 1]
          : 1 + Math.min(prev[j], curr[j - 1], prev[j - 1])
    }
    ;[prev, curr] = [curr, prev]
  }
  return prev[n]
}

function normalizeRomaji(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '') // strip punctuation
    .replace(/\s+/g, ' ')
    // common lenient substitutions
    .replace(/\boh\b/g, 'o')     // "oh" → "o" (long vowel shorthand)
    .replace(/uu/g, 'u')         // "uu" → "u"
    .replace(/ou/g, 'o')         // "ou" → "o" (common variant)
    .replace(/aa/g, 'a')
}

/**
 * Returns true if `input` is close enough to `target`.
 * Thresholds: ≤6 chars → 1 edit, ≤14 → 2, longer → 3.
 */
export function fuzzyMatch(input: string, target: string): boolean {
  const a = normalizeRomaji(input)
  const b = normalizeRomaji(target)
  if (a === b) return true
  const maxDist = b.length <= 6 ? 1 : b.length <= 14 ? 2 : 3
  return levenshtein(a, b) <= maxDist
}
