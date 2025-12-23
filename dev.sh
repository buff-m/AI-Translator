#!/bin/bash

echo "======================================"
echo "  AI Translator - 开发环境启动"
echo "======================================"
echo ""

echo "检查 Rust 环境..."
if ! command -v rustc &> /dev/null; then
    echo "[错误] 未检测到 Rust 环境"
    echo "请先安装 Rust: https://rustup.rs/"
    exit 1
fi

echo "检查 Tauri CLI..."
if ! command -v cargo-tauri &> /dev/null; then
    echo "[警告] 未检测到 Tauri CLI"
    echo "正在安装 Tauri CLI..."
    cargo install tauri-cli
fi

echo ""
echo "启动开发服务器..."
echo ""
cargo tauri dev
