// Cherche téléphones, clés et termes privés dans les fichiers, le site construit et l'historique Git.
// Les termes privés vont dans .fuites-locales (un par ligne), jamais commité.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const motifs = [
  ['téléphone', /(?<![\d.])(?:\+33 ?|0)[1-9](?:[ .-]?\d{2}){4}(?![\d.])/],
  ['clé privée', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['jeton', /\b(?:gh[pousr]_\w{30,}|github_pat_\w{30,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}|xox[abp]-[\w-]{10,})/],
  ['secret en dur', /(?:password|passwd|secret|token|api_?key)\s*[:=]\s*['"][^'"\s$]{8,}['"]/i],
];
if (existsSync('.fuites-locales')) {
  for (const t of readFileSync('.fuites-locales', 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean))
    motifs.push(['terme privé', new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')]);
} else console.warn('Attention : .fuites-locales absent, les termes privés ne sont pas vérifiés.');

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1e9 });
let n = 0;
const cherche = (nom, texte) => {
  for (const [type, motif] of motifs) if (motif.test(texte)) { n++; console.error(`${type} trouvé dans ${nom}`); }
};
const fichiers = git('ls-files', '-co', '--exclude-standard').split('\n').filter((f) => f && existsSync(f));
if (existsSync('dist')) fichiers.push(...readdirSync('dist', { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => `${e.parentPath}/${e.name}`));
for (const f of fichiers) {
  cherche(`le nom ${f}`, f);
  if (f.endsWith('.pdf')) console.warn(`À relire à la main : ${f} (le texte d'un PDF n'est pas analysé)`);
  if (!/\.(woff2|png|pdf)$/.test(f) && f !== 'package-lock.json') cherche(f, readFileSync(f, 'utf8'));
}
try { cherche('l’historique Git', git('log', '--all', '-p', '--', '.', ':!package-lock.json')); } catch { /* aucun commit */ }
console.log(n ? `${n} alerte(s).` : `Rien trouvé (${fichiers.length} fichiers et l'historique).`);
process.exit(n ? 1 : 0);
