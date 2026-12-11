import type { CapacitorConfig } from '@capacitor/cli';

// CW_STORE=1 — сборка для App Store и Google Play. Приложение тогда дописывает
// к подписи браузера «CubeWorldStore», и сайт сам прячет разделы про деньги
// (shared/theme.js). Без CW_STORE получается полная версия для скачивания с сайта.
const store = process.env.CW_STORE === '1';

const config: CapacitorConfig = {
  appId: 'space.cubeworld.app',
  appName: 'CubeWorld',
  webDir: 'www',
  appendUserAgent: store ? 'CubeWorldStore' : 'CubeWorldApp',
  android: { allowMixedContent: false },
  ios: { contentInset: 'always' }
};

export default config;
