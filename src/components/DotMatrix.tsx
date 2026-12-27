import glyphs from "@/lib/glyphs.json";

const ROWS = 7;
const COLS = 5;

/** Text drawn as a dot-matrix display. Each word is its own SVG, so long names wrap. */
export function DotMatrix({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="matrix" aria-hidden="true">
        {text.split(" ").map((word) => (
          <Word key={word} word={word.toUpperCase()} />
        ))}
      </span>
    </>
  );
}

function Word({ word }: { word: string }) {
  const cols = word.length * (COLS + 1) - 1;
  const lit: { x: number; y: number }[] = [];
  [...word].forEach((char, i) => {
    const rows = glyphs[char as keyof typeof glyphs];
    if (!rows) throw new Error(`DotMatrix has no glyph for "${char}"`);
    rows.forEach((row, y) => {
      [...row].forEach((bit, x) => {
        if (bit === "1") lit.push({ x: i * (COLS + 1) + x, y });
      });
    });
  });
  const unlit = Array.from({ length: ROWS }, (_, y) => `M.5 ${y + 0.5}H${cols}`).join("");

  return (
    <svg viewBox={`0 0 ${cols} ${ROWS}`} style={{ "--cols": cols } as React.CSSProperties}>
      <path className="matrix-unlit" d={unlit} />
      {Array.from({ length: cols }, (_, x) => {
        const d = lit
          .filter((dot) => dot.x === x)
          .map((dot) => `M${x + 0.5} ${dot.y + 0.5}h0`)
          .join("");
        return d ? (
          <path key={x} className="matrix-lit" d={d} style={{ animationDelay: `${x * 12}ms` }} />
        ) : null;
      })}
    </svg>
  );
}
