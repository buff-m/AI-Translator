#!/bin/bash

# AI Translator - 图标生成脚本
# 此脚本会下载 Tauri 官方示例图标

echo "正在下载 Tauri 官方示例图标..."

# 创建 icons 目录
mkdir -p icons

# 下载各种尺寸的图标
curl -o icons/32x32.png https://raw.githubusercontent.com/tauri-apps/tauri/dev/tooling/cli/templates/app/app-icon.png 2>/dev/null || echo "下载失败，请手动添加图标"
cp icons/32x32.png icons/128x128.png 2>/dev/null
cp icons/32x32.png icons/icon.png 2>/dev/null
cp icons/32x32.png icons/icon.ico 2>/dev/null
cp icons/32x32.png icons/icon.icns 2>/dev/null

echo "图标文件已创建在 icons 目录"
echo ""
echo "如果自动下载失败，请手动完成以下步骤："
echo "1. 准备一个 PNG 图标文件（建议 512x512 或 1024x1024）"
echo "2. 复制到 src-tauri/icons/icon.png"
echo "3. Tauri 会自动生成其他所需尺寸"
echo ""
echo "或使用 Tauri 图标生成工具："
echo "npm install -g @tauri-apps/tauricon"
echo "tauricon src-tauri/icons/icon.png"
