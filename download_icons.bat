@echo off
echo ========================================
echo   AI Translator - 图标生成脚本
echo ========================================
echo.

cd src-tauri

echo 正在创建 icons 目录...
if not exist icons mkdir icons

echo.
echo 由于网络或工具限制，请手动完成以下步骤：
echo.
echo 选项 1: 使用在线工具生成图标
echo   1. 访问 https://icon.kitchen/ 或类似网站
echo   2. 上传一个图片或使用默认图标
echo   3. 下载生成的 icon.png
echo   4. 将 icon.png 复制到 src-tauri\icons\ 目录
echo.
echo 选项 2: 使用简单的图片作为图标
echo   1. 准备任意 PNG 图片（建议 512x512）
echo   2. 重命名为 icon.png
echo   3. 复制到 src-tauri\icons\ 目录
echo.
echo 选项 3: 暂时跳过图标（已配置）
echo   配置文件已更新，可以在没有图标的情况下运行
echo   构建正式版本时再添加图标即可
echo.

pause
