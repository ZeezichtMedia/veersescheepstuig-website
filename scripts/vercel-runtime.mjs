// Zet de runtime van de Vercel-functie op Node 24.
//
// @astrojs/vercel 7 (de laatste voor Astro 4) kent alleen Node 18 en 20, en
// valt bij elke andere versie terug op nodejs18.x. Vercel neemt 18 en 20 niet
// meer aan ("invalid or discontinued Node.js Version"), dus zonder dit kon de
// site niet meer gedeployd worden (december 2026). Haal dit weg zodra de site
// op Astro 5 en een nieuwere adapter staat.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const RUNTIME = 'nodejs24.x';
const map = join(process.cwd(), '.vercel/output/functions');
if (!existsSync(map)) process.exit(0);

for (const naam of readdirSync(map)) {
  const pad = join(map, naam, '.vc-config.json');
  if (!existsSync(pad)) continue;
  const config = JSON.parse(readFileSync(pad, 'utf8'));
  if (config.runtime && config.runtime !== RUNTIME) {
    config.runtime = RUNTIME;
    writeFileSync(pad, JSON.stringify(config, null, '\t') + '\n');
    console.log(`[vercel-runtime] ${naam}: ${RUNTIME}`);
  }
}
