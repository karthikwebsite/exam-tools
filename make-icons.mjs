import fs from 'node:fs';
import zlib from 'node:zlib';

const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[i] = c;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type);
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([typeBuf, data]);
  let crc = 0xffffffff;
  for (let i = 0; i < body.length; i++) crc = crcTable[(crc ^ body[i]) & 0xff] ^ (crc >>> 8);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE((crc ^ 0xffffffff) >>> 0, 0);
  return Buffer.concat([lenBuf, body, crcBuf]);
}

function createLogoPng(size, outPath) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  const rCorner = size * 0.24;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0;
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const nx = x / size;
      const ny = y / size;

      // Rounded square mask
      const dx = Math.max(0, Math.abs(x - (size - 1) / 2) - (size / 2 - rCorner));
      const dy = Math.max(0, Math.abs(y - (size - 1) / 2) - (size / 2 - rCorner));
      if (dx * dx + dy * dy > rCorner * rCorner) {
        raw[idx + 3] = 0;
        continue;
      }

      // Base Royal Blue (#1D4ED8)
      let r = 29, g = 78, b = 216, a = 255;

      // White document outline & lines
      const inDoc = nx >= 0.28 && nx <= 0.68 && ny >= 0.22 && ny <= 0.78;
      const onBorder = inDoc && (nx <= 0.34 || nx >= 0.62 || ny <= 0.28 || ny >= 0.72);
      const onLine1 = nx >= 0.38 && nx <= 0.58 && ny >= 0.44 && ny <= 0.49;
      const onLine2 = nx >= 0.38 && nx <= 0.52 && ny >= 0.56 && ny <= 0.61;
      if (onBorder || onLine1 || onLine2) {
        r = 255; g = 255; b = 255;
      }

      // Saffron-Orange accent dot (#F97316) at top-right
      const distDot = Math.hypot(nx - 0.72, ny - 0.28);
      if (distDot <= 0.11) {
        r = 249; g = 115; b = 22;
      }

      raw[idx] = r; raw[idx + 1] = g; raw[idx + 2] = b; raw[idx + 3] = a;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6;

  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', zlib.deflateSync(raw)),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
  fs.writeFileSync(outPath, png);
}

createLogoPng(96, 'public/favicon-96x96.png');
createLogoPng(180, 'public/apple-touch-icon.png');
console.log('Created public/favicon-96x96.png and public/apple-touch-icon.png!');