// CubeWorld для Windows и Mac: окно, в котором открыт cube-world.space.
// Всё остальное делает сам сайт, поэтому правки на сайте сразу видны и здесь.
//
// ── КАМЕРА И МИКРОФОН ──
// Анни: «на виндоус камера не включается» (тема «Камера» — пустое окошко).
// Окно с сайтом — это WebView2. Пока у окна не было своего ответа на
// просьбу сайта о камере, WebView2 решал сам: показывал свой маленький
// запрос, а один раз нажатое «Блокировать» запоминал навсегда. Теперь
// окно само разрешает камеру и микрофон.
//
// ── СКАЧИВАНИЕ ──
// Анни: «картинку и видео не сохраняет нигде» (приложение Windows).
// Раньше окно не говорило WebView2, что делать с файлом, и всё зависело
// от его собственного решения. Теперь окно само кладёт каждый файл в
// «Загрузки» (тот же файл не затирает, а пишет «имя (1).jpg») и
// говорит сайту, сохранилось или нет: сайт показывает надпись.
use std::path::{Path, PathBuf};
use tauri::webview::{DownloadEvent, PermissionKind, PermissionResponse, WebviewWindowBuilder};
use tauri::Manager;

// «фото.jpg» → «фото (1).jpg», если такой файл уже есть.
fn свободное_имя(папка: &Path, имя: &str) -> PathBuf {
    let путь = папка.join(имя);
    if !путь.exists() {
        return путь;
    }
    let (основа, хвост) = match имя.rfind('.') {
        Some(т) if т > 0 => (&имя[..т], &имя[т..]),
        _ => (имя, ""),
    };
    for н in 1..1000 {
        let путь = папка.join(format!("{} ({}){}", основа, н, хвост));
        if !путь.exists() {
            return путь;
        }
    }
    папка.join(имя)
}

// Имя файла: то, что предложил WebView, иначе хвост адреса.
fn имя_файла(адрес: &tauri::Url, предложено: &Path) -> String {
    let из_пути = предложено
        .file_name()
        .and_then(|и| и.to_str())
        .map(|и| и.to_string())
        .unwrap_or_default();
    let имя = if !из_пути.is_empty() {
        из_пути
    } else {
        адрес
            .path_segments()
            .and_then(|с| с.last())
            .map(|и| и.to_string())
            .unwrap_or_default()
    };
    let чистое: String = имя
        .chars()
        .map(|б| if "\\/:*?\"<>|".contains(б) || б.is_control() { ' ' } else { б })
        .collect();
    let чистое = чистое.trim().to_string();
    if чистое.is_empty() || чистое.len() > 150 {
        "CubeWorld".to_string()
    } else {
        чистое
    }
}

// Строка для JS: в кавычках и с экранированием.
fn в_js(т: &str) -> String {
    let mut с = String::from("\"");
    for б in т.chars() {
        match б {
            '"' => с.push_str("\\\""),
            '\\' => с.push_str("\\\\"),
            '\n' | '\r' | '\u{2028}' | '\u{2029}' => с.push(' '),
            _ => с.push(б),
        }
    }
    с.push('"');
    с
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
                // Камеру и микрофон разрешаем сразу. Адрес страницы здесь
                // не спрашиваем: окно.url() из этого места идёт в главный
                // поток, в котором мы уже стоим, и ответ WebView2 мог не
                // дойти вовсе — тогда сайт вечно «ждёт картинку».
                .on_permission_request(|_, что| match что {
                    PermissionKind::Camera | PermissionKind::Microphone => {
                        PermissionResponse::Allow
                    }
                    // Несколько файлов подряд («Сохранить» у нескольких
                    // сообщений) - без вопроса «разрешить загрузки?».
                    PermissionKind::AutomaticDownloads => PermissionResponse::Allow,
                    _ => PermissionResponse::Default,
                })
                .on_download(|окно, событие| {
                    match событие {
                        DownloadEvent::Requested { url, destination } => {
                            let имя = имя_файла(&url, destination);
                            let папка = окно
                                .path()
                                .download_dir()
                                .ok()
                                .or_else(|| destination.parent().map(|п| п.to_path_buf()));
                            if let Some(папка) = папка {
                                let _ = std::fs::create_dir_all(&папка);
                                *destination = свободное_имя(&папка, &имя);
                            }
                            true
                        }
                        DownloadEvent::Finished { path, success, .. } => {
                            let имя = path
                                .as_ref()
                                .and_then(|п| п.file_name())
                                .and_then(|и| и.to_str())
                                .unwrap_or("")
                                .to_string();
                            let js = if success {
                                format!(
                                    "window.CW&&CW.сказать&&CW.сказать((window.Т?Т('Сохранено в «Загрузки»'):'Сохранено в «Загрузки»')+({}?': '+{}:''),4000)",
                                    в_js(&имя), в_js(&имя)
                                )
                            } else {
                                "window.CW&&CW.сказать&&CW.сказать(window.Т?Т('Не получилось сохранить'):'Не получилось сохранить',4000)".to_string()
                            };
                            let _ = окно.eval(&js);
                            true
                        }
                        _ => true,
                    }
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("CubeWorld не запустился");
}
