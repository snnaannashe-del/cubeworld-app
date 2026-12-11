// CubeWorld для Windows и Mac: окно, в котором открыт cube-world.space.
// Всё остальное делает сам сайт, поэтому правки на сайте сразу видны и здесь.
//
// ── КАМЕРА И МИКРОФОН ──
// Анни: «на виндоус камера не включается» (тема «Камера» — пустое окошко).
// Окно с сайтом — это WebView2. Пока у окна не было своего ответа на
// просьбу сайта о камере, WebView2 решал сам: показывал свой маленький
// запрос, а один раз нажатое «Блокировать» запоминал навсегда. Теперь
// окно само разрешает камеру и микрофон.
use tauri::webview::{PermissionKind, PermissionResponse, WebviewWindowBuilder};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            // Окно описано в tauri.conf.json ("create": false), а строим
            // его здесь: только так к нему цепляется ответ про разрешения.
            let описание = app
                .config()
                .app
                .windows
                .first()
                .cloned()
                .expect("в tauri.conf.json нет окна");
            WebviewWindowBuilder::from_config(app.handle(), &описание)?
                // Камеру и микрофон разрешаем сразу. Адрес страницы здесь
                // не спрашиваем: окно.url() из этого места идёт в главный
                // поток, в котором мы уже стоим, и ответ WebView2 мог не
                // дойти вовсе — тогда сайт вечно «ждёт картинку».
                .on_permission_request(|_, что| match что {
                    PermissionKind::Camera | PermissionKind::Microphone => {
                        PermissionResponse::Allow
                    }
                    _ => PermissionResponse::Default,
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("CubeWorld не запустился");
}
