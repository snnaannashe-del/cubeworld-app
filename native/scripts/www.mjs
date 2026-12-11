// Запасная страница приложения: её видно, только если сайт не открылся
// (нет сети). Всё остальное приложение берёт с cube-world.space.
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const здесь = dirname(fileURLToPath(import.meta.url));
const www = join(здесь, '..', 'www');
mkdirSync(www, { recursive: true });
copyFileSync(join(здесь, '..', '..', 'icon-192.png'), join(www, 'icon.png'));
writeFileSync(join(www, 'index.html'), `<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>CubeWorld</title>
<style>html,body{height:100%;margin:0;background:#0b0f1a;color:#e6ecff;font:16px system-ui,sans-serif}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px}
img{width:96px;height:96px;border-radius:22px}button{font:inherit;padding:12px 28px;border:0;border-radius:12px;background:#4a9eff;color:#fff}</style>
</head><body>
<img src="icon.png" alt="">
<div>Нет связи с CubeWorld.<br>Проверь интернет и попробуй ещё раз.</div>
<button onclick="location.href='https://cube-world.space/feed.html'">Повторить</button>
</body></html>
`);
console.log('Запасная страница готова:', www);
