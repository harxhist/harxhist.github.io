// Draws the favicon, Apple icon and link-preview image.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const H = "M18 14h8v14h12V14h8v36h-8V35H26v15h-8z";
const icon = (size, radius) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="#0b0b0c"/><path d="${H}" fill="#fff"/></svg>`,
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

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0b0b0c"/>
<g font-family="Helvetica Neue, Helvetica, Arial, sans-serif"><text x="90" y="300" font-size="112" font-weight="700" letter-spacing="-3" fill="#fff">Harsh Rajput</text>
<text x="94" y="372" font-size="46" fill="#9b9ba1">Backend Engineer</text>
<text x="94" y="540" font-size="30" fill="#5cc8f5">harxhist.github.io</text></g></svg>`;
await sharp(Buffer.from(og)).png().toFile("public/og.png");
