# CubeWorld как приложение

Полные приложения, которые качаются прямо с сайта: cube-world.space/download.
Магазины (Google Play, App Store) не используются.

| Где | Как собрано | Файл |
|---|---|---|
| Android | Capacitor, папка `android/` | `apps/CubeWorld.apk` |
| Windows | Tauri, папка `desktop/` | `apps/CubeWorld-Setup.exe` |
| Mac | Tauri, папка `desktop/` | `apps/CubeWorld.dmg` |
| iPhone, iPad | без приложения: «Поделиться» → «На экран Домой» | — |

Все приложения открывают живой сайт, поэтому правки сайта видны в них сразу.

## Как собрать новую версию
GitHub → Actions → «Приложения» → Run workflow (выбрать ветку). Сборка сама
положит свежие файлы в `apps/` той ветки, на которой запущена.

Ключ подписи Android — секреты репозитория CW_KEYSTORE_B64, CW_KEYSTORE_PASSWORD,
CW_KEY_ALIAS. Без них .apk подписывается временным ключом, и обновление поверх
старой версии не встанет.

## Собрать у себя
Нужен Node.js 24+. Android: `cd native && npm install && npm run android`
(Android Studio). Windows и Mac: `cd native/desktop && npm install && npx tauri build` (Rust).
