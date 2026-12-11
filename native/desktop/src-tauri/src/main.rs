// Без чёрного окна консоли на Windows.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    cubeworld_lib::run()
}
