// Does a word exist? A wrong guess only costs a leaf if it's a real word. The words themselves are in the known.js of each
// language, as a Bloom filter: it knows every word it was given, and takes about one non-word in a hundred for a word.

/** A function that says whether a bare word, as normalize() leaves it, is known. The filter isn't unpacked until it's needed. */
export function filter({ hashes, bits }) {
  let bytes = null;
  return (word) => {
    bytes ??= Uint8Array.from(atob(bits), (c) => c.charCodeAt(0));
    let [a, b] = [0x811c9dc5, 0x050c5d1f];
    for (let i = 0; i < word.length; i++) {
      a = Math.imul(a ^ word.charCodeAt(i), 0x01000193) >>> 0;
      b = Math.imul(b ^ word.charCodeAt(i), 0x01000193) >>> 0;
    }
    b = (b | 1) >>> 0;
    for (let i = 0; i < hashes; i++) {
      const bit = ((a + i * b) % 0x100000000) % (bytes.length * 8);
      if (!(bytes[bit >> 3] & (1 << (bit & 7)))) return false;
    }
    return true;
  };
}
