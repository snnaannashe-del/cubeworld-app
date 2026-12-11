// CubeWorld для Windows и Mac: окно, в котором открыт cube-world.space.
// Всё остальное делает сам сайт, поэтому правки на сайте сразу видны и здесь.
//
// ── КАМЕРА И МИКРОФОН ──
// Анни: «на виндоус камера не включается» (тема «Камера» — пустое окошко).
// Окно с сайтом — это WebView2. Пока у окна не было своего ответа на
// просьбу сайта о камере, WebView2 решал сам: показывал свой маленький
// запрос, а один раз нажатое «Блокировать» запоминал навсегда. Теперь
// окно само разрешает камеру и микрофон, но только нашему сайту. Чужим
// страницам (если окно уйдёт по ссылке) — как решит WebView2.
use tauri::webview::{PermissionKind, PermissionResponse, WebviewWindowBuilder};

fn наш_сайт(адрес: &str) -> bool {
    адрес.starts_with("https://cube-world.space/")
        || адрес.starts_with("https://www.cube-world.space/")
}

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
                .on_permission_request(|окно, что| match что {
                    PermissionKind::Camera | PermissionKind::Microphone => {
                        let адрес = окно.url().map(|а| а.to_string()).unwrap_or_default();
                        if наш_сайт(&адрес) {
                            PermissionResponse::Allow
                        } else {
                            PermissionResponse::Default
                        }
                    }
                    _ => PermissionResponse::Default,
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("CubeWorld не запустился");
}
