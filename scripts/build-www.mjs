// Copie les fichiers de l'application web dans www/ (dossier utilisé par Capacitor pour l'APK Android).
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'icons']) {
  cpSync(join(root, f), join(out, f), { recursive: true });
}
console.log('www/ prêt');
