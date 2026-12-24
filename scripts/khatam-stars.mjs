// Generates public/patterns/khatam-stars.svg: a grid of outlined eight-point
// stars joined by small diamonds, fading out from the top right. Used as a CSS
// mask, so only the shape and opacity matter; colour comes from the element.
//   node scripts/khatam-stars.mjs
import fs from "node:fs";

const W = 960;
const H = 540;
const S = 60; // tile size
const R = S / 2; // star tip radius
const INNER = R * 0.765; // tip to notch ratio of two overlaid squares
const r1 = (n) => Math.round(n * 10) / 10;

const star = (cx, cy, scale) =>
  `M${Array.from({ length: 16 }, (_, i) => {
    const radius = (i % 2 ? INNER : R) * scale;
    const a = (i * Math.PI) / 8;
    return `${r1(cx + radius * Math.cos(a))} ${r1(cy + radius * Math.sin(a))}`;
  }).join("L")}Z`;

const paths = [];
for (let y = 0; y <= H + S; y += S) {
  for (let x = 0; x <= W + S; x += S) {
    const t = 1 - Math.hypot((W - x) / (W * 0.95), y / (H * 1.1));
    if (t < 0.04) continue;
    const opacity = Math.round(Math.min(1, t * 1.15) * 100) / 100;
    const [dx, dy, q] = [x + S / 2, y + S / 2, 7];
    paths.push(
      `<path opacity="${opacity}" d="${star(x, y, 1)}${star(x, y, 0.55)}M${dx} ${dy - q}L${dx + q} ${dy}L${dx} ${dy + q}L${dx - q} ${dy}Z"/>`,
    );
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><g fill="none" stroke="#000" stroke-width="1.5">${paths.join("")}</g></svg>\n`;
fs.writeFileSync("public/patterns/khatam-stars.svg", svg);
console.log(`${paths.length} stars, ${(svg.length / 1024).toFixed(1)} KB`);
