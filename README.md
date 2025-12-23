# AI Translator - 桌面翻译工具

基于 Tauri 构建的现代化桌面翻译应用，使用 OpenAI ChatGPT API 进行智能翻译。

## ✨ 功能特性

- 🤖 **智能语言识别**：自动识别输入语言，中文自动翻译为英文，其他语言自动翻译为中文
- 🌍 **多语言支持**：支持中文、英文、日语、韩语、法语、德语、西班牙语等多种语言
- 🎨 **现代化界面**：优雅的深色主题，全圆角设计，流畅的动画效果
- ⌨️ **快捷操作**：按 Enter 键即可快速翻译（Shift+Enter 换行）
- 🔐 **安全存储**：API Key 安全保存在本地浏览器存储中
- ⚡ **高性能**：基于 Tauri 框架，体积小、速度快、内存占用低

## 📦 项目结构

```
translator-app/
├── src/                    # 前端源代码
│   ├── index.html         # 主界面 HTML
│   └── app.js             # JavaScript 逻辑
├── src-tauri/             # Tauri 后端
│   ├── src/
│   │   └── main.rs        # Rust 后端主文件
│   ├── Cargo.toml         # Rust 依赖配置
│   └── build.rs           # 构建脚本
└── tauri.conf.json        # Tauri 配置文件
```

## 🚀 开始使用

### 前置要求

1. **安装 Rust**
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

2. **安装 Node.js** (可选，用于开发工具)
   下载并安装：https://nodejs.org/

3. **安装 Tauri CLI**
   ```bash
   cargo install tauri-cli
   ```

### 开发运行

1. 克隆或下载项目代码

2. 进入项目目录
   ```bash
   cd translator-app
   ```

3. 运行开发模式
   ```bash
   cargo tauri dev
   ```

### 构建生产版本

```bash
cargo tauri build
```

构建完成后，可执行文件将位于：
- Windows: `src-tauri/target/release/ai-translator.exe`
- macOS: `src-tauri/target/release/bundle/macos/`
- Linux: `src-tauri/target/release/ai-translator`

## 🔑 配置 API Key

1. 获取 OpenAI API Key：访问 https://platform.openai.com/api-keys
2. 在应用界面底部的 "OpenAI API Key" 输入框中输入你的 API Key
3. API Key 会自动保存在本地浏览器存储中，下次打开无需重新输入

## 💡 使用说明

1. **输入文本**：在上方输入框中输入要翻译的文本
2. **选择目标语言**：
   - 选择"自动检测"：中文自动翻译为英文，其他语言自动翻译为中文
   - 手动选择具体语言：翻译为指定语言
3. **开始翻译**：
   - 点击"翻译"按钮
   - 或按 Enter 键（Shift+Enter 可换行）
4. **查看结果**：翻译结果会显示在下方输出框中

## 🎨 设计特点

- **深色主题**：现代化的深色配色方案，减少眼睛疲劳
- **圆角设计**：所有元素均采用圆角设计，视觉更柔和
- **动画效果**：流畅的过渡动画和悬停效果
- **渐变背景**：动态旋转的渐变背景，增加视觉层次
- **响应式布局**：自适应不同窗口大小

## 🛠️ 技术栈

- **前端**：HTML5, CSS3, JavaScript (原生)
- **后端**：Rust + Tauri
- **API**：OpenAI GPT-3.5-turbo
- **字体**：Outfit + Noto Sans SC

## 📝 注意事项

1. 需要有效的 OpenAI API Key 才能使用翻译功能
2. 翻译质量依赖于 OpenAI API 的服务
3. API 调用会产生费用，请注意 OpenAI 的计费规则
4. 建议妥善保管 API Key，不要分享给他人

## 🔧 自定义配置

### 修改窗口大小

编辑 `tauri.conf.json` 文件中的 `windows` 配置：

```json
"windows": [{
  "width": 900,
  "height": 700,
  "minWidth": 700,
  "minHeight": 500
}]
```

### 修改 AI 模型

编辑 `src-tauri/src/main.rs` 文件，修改 `model` 字段：

```rust
model: "gpt-3.5-turbo".to_string(),  // 可改为 "gpt-4" 等
```

### 修改主题颜色

编辑 `src/index.html` 中的 CSS 变量：

```css
:root {
    --accent-primary: #6366f1;  /* 主色调 */
    --accent-secondary: #818cf8; /* 辅助色 */
    --bg-primary: #0f0f1a;      /* 主背景色 */
    /* ... */
}
```

## 📄 许可证

本项目采用 **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)** 许可证。

### 许可证主要条款：
- ✅ 允许 **非商业用途** 的复制、分发、展示和修改
- ✅ 必须 **保留原作者署名**
- ❌ **禁止商业使用**
- ❌ 禁止在商业产品或服务中使用

完整许可证文本详见 [LICENSE](LICENSE) 文件。

**注意**：本项目仅供学习和个人使用，禁止用于任何商业目的。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

如有问题或建议，欢迎通过 Issue 反馈。
