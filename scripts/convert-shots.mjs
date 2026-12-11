import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Source: the portfolio kit of the app (1.0.3 demo captures, iPhone 6.7", 1290x2796).
// Override with KIT_DIR=/path/to/portfolio-kit/habits-pioneer/screenshots.
const SRC =
  process.env.KIT_DIR ??
  '/Users/agustinlopez/Documents/projects/sergiolopez.dev/portfolio-kit/habits-pioneer/screenshots';
const OUT = fileURLToPath(new URL('../public/screenshots/', import.meta.url));
mkdirSync(OUT, { recursive: true });

// kit file stem -> output name. Each one is exported in light and dark
// (`<name>-light.webp`, `<name>-dark.webp`) so the page can follow the theme toggle.
const map = [
  ['01-hoy', 'home'], // hero + gallery
  ['02-historial-compartido', 'shared-history'], // shared habits + gallery
  ['03-detalle-habito', 'shared-detail'], // shared habit detail
  ['04-tareas', 'tasks'], // tasks agenda
  ['05-rachas', 'streaks'], // stats / streaks
  ['06-sueno', 'sleep'], // sleep module
  ['09-habitos-semanales', 'habits-list'], // daily / weekly / monthly habits
  ['10-reduccion', 'reduction'], // reduction habit in the list
  ['11-plan-reduccion', 'reduction-history'], // reduction habit history
  ['12-coach', 'coach'], // AI coach chat
  ['13-desafio', 'challenge'], // habit with a 21-day challenge
];

const WIDTH = 828;

for (const [stem, name] of map) {
  for (const theme of ['light', 'dark']) {
    const info = await sharp(`${SRC}/${stem}-${theme}-iphone.png`)
      .resize({ width: WIDTH })
      .webp({ quality: 80, effort: 6 })
      .toFile(`${OUT}${name}-${theme}.webp`);
    console.log(`${name}-${theme}.webp`, `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(1)}kb`);
  }
}
