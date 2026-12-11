// CubeWorld для Windows и Mac: окно, в котором открыт cube-world.space.
// Всё остальное делает сам сайт, поэтому правки на сайте сразу видны и здесь.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("CubeWorld не запустился");
}
