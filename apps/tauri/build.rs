fn main() {
    // The configuration and the compiled storage namespace must always agree.
    println!("cargo:rerun-if-env-changed=VITE_NEIST");
    println!("cargo:rerun-if-env-changed=TAURI_CONFIG");
    let personal = std::env::var("TAURI_CONFIG")
        .is_ok_and(|config| config.contains("com.zackyjz.reflect.personal"));
    assert_eq!(
        personal,
        std::env::var("VITE_NEIST").as_deref() == Ok("1"),
        "Use pnpm build:neist for the isolated personal app"
    );
    tauri_build::build()
}
