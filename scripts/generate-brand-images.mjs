// Draws the favicon, Apple icon and link-preview image from the same dot glyphs as the headlines.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const glyphs = JSON.parse(await readFile("src/lib/glyphs.json", "utf-8"));
const BG = "#070a08";
const LIT = "#4ade80";
const UNLIT = "#17201a";

function dots(word, x0, y0, step, unlit = true) {
  let out = "";
  [...word].forEach((char, i) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < (i < word.length - 1 ? 6 : 5); x++) {
        const on = glyphs[char][y][x] === "1";
        if (!on && !unlit) continue;
        const cx = x0 + (i * 6 + x + 0.5) * step;
        const cy = y0 + (y + 0.5) * step;
        out += `<circle cx="${cx}" cy="${cy}" r="${step * 0.42}" fill="${on ? LIT : UNLIT}"/>`;
      }
    }
  });
  return out;
}

const icon = (size, radius) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${BG}"/>${dots("H", 14.5, 7.5, 7, false)}</svg>`,
  );

await writeFile("src/app/icon.svg", icon(64, 14));
await sharp(icon(180, 0)).png().toFile("src/app/apple-icon.png");

// favicon.ico holding a single 32px PNG.
const png = await sharp(icon(32, 14)).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6);
head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
await writeFile("public/favicon.ico", Buffer.concat([head, png]));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${BG}"/>
${dots("HARSH", 80, 70, 24)}${dots("RAJPUT", 80, 262, 24)}
<text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="38" fill="#e8f0ea">Backend engineer</text>
<text x="80" y="576" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#9aaa9f">Distributed systems and high-throughput infrastructure</text></svg>`;
await sharp(Buffer.from(og)).png().toFile("public/og.png");
