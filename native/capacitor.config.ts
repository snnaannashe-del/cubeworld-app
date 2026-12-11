import type { CapacitorConfig } from '@capacitor/cli';

// CW_STORE=1 — сборка для App Store и Google Play. Приложение тогда дописывает
// к подписи браузера «CubeWorldStore», и сайт сам прячет разделы про деньги
// (shared/theme.js). Без CW_STORE получается полная версия для скачивания с сайта.
const store = process.env.CW_STORE === '1';

// Приложение открывает живой сайт: любая правка на сайте сразу видна в
// приложении, без новой отправки в магазин. В www лежит только запасная
// страница на случай, когда сети нет.
const config: CapacitorConfig = {
  // У полной версии с сайта своё имя пакета: Google Play переподписывает
  // приложение своим ключом, и .apk с сайта не смог бы встать поверх него.
  // Так обе версии спокойно живут рядом.
  appId: store ? 'space.cubeworld.app' : 'space.cubeworld.full',
  appName: 'CubeWorld',
  webDir: 'www',
  server: {
    url: 'https://cube-world.space/feed.html',
    allowNavigation: ['cube-world.space', '*.cube-world.space', 'cubeworld-backend-1.onrender.com']
  },
  appendUserAgent: store ? 'CubeWorldStore' : 'CubeWorldApp',
  android: { allowMixedContent: false },
  ios: { contentInset: 'always' }
};

export default config;
