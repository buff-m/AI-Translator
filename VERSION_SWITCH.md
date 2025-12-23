# 🔄 版本检测与切换指南

## ⚠️ 重要：你安装的是 Tauri CLI v2

根据你的错误信息，你安装的是 Tauri CLI v2 版本。项目默认已配置为 v2。

## 🔍 检查你的 Tauri CLI 版本

```bash
cargo tauri --version
```

**输出示例：**
- `tauri-cli 1.x.x` → 你是 v1
- `tauri-cli 2.x.x` → 你是 v2

## ✅ 当前项目配置

项目已经配置为 **Tauri v2**（默认）：
- `src-tauri/tauri.conf.json` → v2 格式
- `src-tauri/Cargo.toml` → v2 依赖
- `src-tauri/src/main.rs` → v2 API

## 🔄 如果需要切换到 v1

如果你确实需要使用 v1，执行以下步骤：

### Windows (PowerShell):
```powershell
cd src-tauri
copy tauri.conf.json.v1 tauri.conf.json
copy Cargo.toml.v1 Cargo.toml
copy src\main.rs.v1 src\main.rs
```

### Mac/Linux (Bash):
```bash
cd src-tauri
cp tauri.conf.json.v1 tauri.conf.json
cp Cargo.toml.v1 Cargo.toml
cp src/main.rs.v1 src/main.rs
```

然后安装 v1 CLI：
```bash
cargo install tauri-cli --version "^1.0" --force
```

## 📋 可用的配置文件

项目中包含两套完整配置：

### V1 配置文件：
- `src-tauri/tauri.conf.json.v1`
- `src-tauri/Cargo.toml.v1`
- `src-tauri/src/main.rs.v1`

### V2 配置文件（默认）：
- `src-tauri/tauri.conf.json` (或 .v2)
- `src-tauri/Cargo.toml` (或 .v2)
- `src-tauri/src/main.rs` (或 .v2)

## 🚀 直接运行（使用 v2）

你的系统已经是 v2，直接运行即可：

```bash
cargo tauri dev
```

## 🐛 如果还有问题

### 问题：网络错误或下载失败

**解决方案 1：配置 Cargo 镜像**

创建 `~/.cargo/config.toml`（Windows: `%USERPROFILE%\.cargo\config.toml`）：

```toml
[source.crates-io]
replace-with = 'ustc'

[source.ustc]
registry = "sparse+https://mirrors.ustc.edu.cn/crates.io-index/"
```

**解决方案 2：清理缓存重试**

```bash
cargo clean
cargo tauri dev
```

### 问题：reqwest 下载失败

这通常是网络问题。尝试：

1. 配置镜像（见上方）
2. 使用代理或 VPN
3. 多次重试

```bash
# 清理并重试
cd src-tauri
cargo clean
cd ..
cargo tauri dev
```

### 问题：版本冲突

如果你混用了 v1 和 v2 的文件，删除 `Cargo.lock` 重新生成：

```bash
cd src-tauri
rm Cargo.lock
cd ..
cargo tauri dev
```

## 💡 推荐配置（中国用户）

在运行项目之前，强烈建议配置 Cargo 镜像：

1. 编辑或创建 `~/.cargo/config.toml`
2. 添加镜像配置（见上方）
3. 保存文件
4. 运行 `cargo tauri dev`

这样可以大幅提升依赖下载速度，避免网络超时问题。

## 📞 诊断命令

如果遇到问题，运行这些命令收集信息：

```bash
# 检查 Tauri CLI 版本
cargo tauri --version

# 检查 Rust 版本
rustc --version

# 检查当前项目配置
cat src-tauri/tauri.conf.json | head -5

# 测试网络连接
ping crates.io
```

## ✅ 成功标志

当你看到类似输出时，表示成功：

```
    Finished dev [unoptimized + debuginfo] target(s) in 3m 45s
     Running `target\debug\ai-translator.exe`
```

应用窗口会自动打开！

---

**当前配置：Tauri v2（默认）**

如果需要帮助，请查看 `TROUBLESHOOTING.md` 文件。
