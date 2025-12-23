@echo off
echo ======================================
echo   AI Translator - 开发环境启动
echo ======================================
echo.

echo 检查 Rust 环境...
rustc --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Rust 环境
    echo 请先安装 Rust: https://rustup.rs/
    pause
    exit /b 1
)

echo 检查 Tauri CLI...
cargo tauri --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [警告] 未检测到 Tauri CLI
    echo 正在安装 Tauri CLI...
    cargo install tauri-cli
)

echo.
echo 启动开发服务器...
echo.
cargo tauri dev

pause
