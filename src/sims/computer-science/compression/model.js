// Pure lossless compression engine: Uncompressed 8-bit ASCII vs RLE vs Huffman Coding.

export const PRESETS = {
  banner: {
    name: { en: 'Repeated letters (RLE shrinks it)', id: 'Huruf berulang (RLE mengecilkan)' },
    text: 'AAAAAABBBCCDDDDDDDD',
  },
  nusantara: {
    name: { en: 'Indonesian phrase (Huffman wins)', id: 'Frasa Indonesia (Huffman unggul)' },
    text: 'INDONESIA NUSANTARA',
  },
  dna: {
    name: { en: 'DNA bases (4 symbols)', id: 'Basa DNA (4 simbol)' },
    text: 'AAATTTGGGGCCCCAAAA',
  },
  pixels: {
    name: { en: 'Black/white scanline', id: 'Baris piksel hitam/putih' },
    text: 'WWWWWWBBWWWWBBWWWWWW',
  },
  diverse: {
    name: { en: 'All unique (RLE expands!)', id: 'Semua unik (RLE membengkak!)' },
    text: 'ABCDEFGH12345678',
  },
};

export function sanitizeText(raw) {
  return String(raw ?? '')
    .replace(/[\r\n\t]/g, ' ')
    .replace(/[^\x20-\x7E]/g, '')
    .slice(0, 48);
}

export function displayChar(ch) {
  return ch === ' ' ? '␣' : ch;
}

export function encodeRLE(text) {
  const runs = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (runs.length && runs[runs.length - 1].char === ch && runs[runs.length - 1].count < 255) {
      runs[runs.length - 1].count++;
    } else {
      runs.push({ char: ch, count: 1 });
    }
  }
  const encoded = runs.map((r) => `${r.count}${displayChar(r.char)}`).join('');
  // Honest fixed-width RLE storage: 1 byte count + 1 byte ASCII symbol = 16 bits per run
  const bits = runs.length * 16;
  return { runs, encoded, bits };
}

export function decodeRLE(runs) {
  return runs.map((r) => r.char.repeat(r.count)).join('');
}

function buildHuffmanTree(freqMap) {
  const entries = [...freqMap.entries()].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));
  if (!entries.length) return null;
  let idCounter = 0;
  const queue = entries.map(([char, freq]) => ({
    id: idCounter++, char, freq, left: null, right: null, minChar: char,
  }));
  while (queue.length > 1) {
    queue.sort((a, b) => a.freq - b.freq || (a.minChar < b.minChar ? -1 : 1) || a.id - b.id);
    const left = queue.shift();
    const right = queue.shift();
    queue.push({
      id: idCounter++,
      char: null,
      freq: left.freq + right.freq,
      left,
      right,
      minChar: left.minChar < right.minChar ? left.minChar : right.minChar,
    });
  }
  return queue[0];
}

function extractCodes(node, prefix = '', out = {}) {
  if (!node) return out;
  if (node.char !== null) {
    out[node.char] = prefix || '0';
    return out;
  }
  extractCodes(node.left, `${prefix}0`, out);
  extractCodes(node.right, `${prefix}1`, out);
  return out;
}

export function decodeHuffman(bitString, tree) {
  if (!tree || !bitString) return '';
  if (tree.char !== null) return tree.char.repeat(bitString.length);
  let out = '';
  let cur = tree;
  for (let i = 0; i < bitString.length; i++) {
    cur = bitString[i] === '0' ? cur.left : cur.right;
    if (!cur) break;
    if (cur.char !== null) {
      out += cur.char;
      cur = tree;
    }
  }
  return out;
}

export function analyzeCompression(rawText) {
  const text = sanitizeText(rawText);
  const n = text.length;
  const asciiBits = n * 8;
  const rle = encodeRLE(text);

  const freqMap = new Map();
  for (const ch of text) freqMap.set(ch, (freqMap.get(ch) || 0) + 1);

  const tree = buildHuffmanTree(freqMap);
  const codes = extractCodes(tree);
  const huffmanEncoded = [...text].map((ch) => codes[ch] || '').join('');
  const huffmanBits = huffmanEncoded.length;

  let entropyPerChar = 0;
  if (n > 0) {
    for (const freq of freqMap.values()) {
      const p = freq / n;
      if (p > 0) entropyPerChar -= p * Math.log2(p);
    }
  }
  const entropyBits = n * entropyPerChar;

  const symbols = [...freqMap.entries()]
    .map(([char, freq]) => ({ char, freq, code: codes[char] || '0', bitsTotal: freq * (codes[char]?.length || 1) }))
    .sort((a, b) => b.freq - a.freq || (a.char < b.char ? -1 : 1));

  const rleSavingPct = asciiBits > 0 ? ((asciiBits - rle.bits) / asciiBits) * 100 : 0;
  const huffSavingPct = asciiBits > 0 ? ((asciiBits - huffmanBits) / asciiBits) * 100 : 0;
  const rleRatio = rle.bits > 0 ? asciiBits / rle.bits : 1;
  const huffRatio = huffmanBits > 0 ? asciiBits / huffmanBits : 1;

  return {
    text,
    length: n,
    uniqueCount: freqMap.size,
    asciiBits,
    rle,
    tree,
    codes,
    symbols,
    huffmanEncoded,
    huffmanBits,
    entropyPerChar,
    entropyBits,
    rleSavingPct,
    huffSavingPct,
    rleRatio,
    huffRatio,
  };
}
