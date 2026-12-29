// Aurora Curling — Northern Lights Cup: entry hand-in program (Node 22+).
// Copies game/ and screenshots/ beside this file into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes
// dossier.json with the vendored make.fun library when vendor/ is present.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

let dossier: string;
try {
  // The kit's vendored library, unchanged, builds the official dossier.
  const vendor = await import('./vendor/makefun-game.ts');
  dossier = vendor.buildDossier(out, caps);
} catch {
  // Local fallback so the hand-in still runs before vendor/ is added.
  const list = (dir: string, prefix = ''): { path: string; bytes: number }[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory()
        ? list(join(dir, e.name), `${prefix}${e.name}/`)
        : [{ path: `${prefix}${e.name}`, bytes: statSync(join(dir, e.name)).size }],
    );
  dossier = JSON.stringify(
    { game: 'Aurora Curling — Northern Lights Cup', files: list(out), caps },
    null,
    2,
  );
}
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Aurora Curling — game, screenshots and dossier.json written to', out);
