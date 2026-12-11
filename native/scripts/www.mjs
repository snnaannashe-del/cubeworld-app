// Копирует сайт в native/www — оттуда Capacitor берёт файлы в приложение.
// Страницы лежат внутри приложения, а к серверу они ходят как обычно.
import { cpSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const здесь = dirname(fileURLToPath(import.meta.url));
const сайт = join(здесь, '..', '..');
const www = join(здесь, '..', 'www');
const МИМО = new Set(['native', '.git', '.gitignore', '.nojekyll', '_мусор', '_to_delete',
  'CNAME', '_headers', '_redirects', 'requirements.txt', 'ПУСК.command', 'проба.mp4']);

rmSync(www, { recursive: true, force: true });
for (const имя of readdirSync(сайт)) {
  if (МИМО.has(имя)) continue;
  cpSync(join(сайт, имя), join(www, имя), { recursive: true });
}
console.log('Сайт скопирован в', www);
