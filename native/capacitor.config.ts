import type { CapacitorConfig } from '@capacitor/cli';

// CubeWorld для Android (и iPhone, если когда-нибудь понадобится): окно, в котором
// открыт живой сайт. Любая правка на сайте сразу видна в приложении, обновлять
// само приложение нужно редко. В www лежит только запасная страница на случай,
// когда сети нет. Приложение качается прямо с сайта: cube-world.space/download.
const config: CapacitorConfig = {
  appId: 'space.cubeworld.app',
  appName: 'CubeWorld',
  webDir: 'www',
  server: {
    url: 'https://cube-world.space/feed.html',
    allowNavigation: ['cube-world.space', '*.cube-world.space', 'cubeworld-backend-1.onrender.com']
  },
  // По этой подписи сайт понимает, что открыт в приложении.
  appendUserAgent: 'CubeWorldApp',
  android: { allowMixedContent: false },
  plugins: {
    // Отступы под строку состояния и кнопки навигации Android делает
    // MainActivity.java (сайт не везде их учитывает), поэтому встроенную
    // обработку отключаем, чтобы отступы не задвоились.
    SystemBars: { insetsHandling: 'disable', style: 'DARK' }
  },
  ios: { contentInset: 'always' }
};

export default config;
