// Liste les textes encore marqués « [[...]] ». Avec --strict, échoue s'il en reste.
import { readFileSync, readdirSync } from 'node:fs';
const dossier = new URL('../src/contenu/', import.meta.url);
let n = 0;
for (const f of readdirSync(dossier).filter((f) => f.endsWith('.ts') && f !== 'types.ts')) {
  readFileSync(new URL(f, dossier), 'utf8').split('\n').forEach((ligne, i) => {
    for (const [, t] of ligne.matchAll(/\[\[(.+?)\]\]/g)) { n++; console.log(`src/contenu/${f}:${i + 1}  ${t}`); }
  });
}
console.log(n ? `\n${n} texte(s) à compléter.` : 'Aucun TODO.');
if (n && process.argv.includes('--strict')) process.exit(1);
