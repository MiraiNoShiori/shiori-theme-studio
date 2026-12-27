<p align="center">
  <img src="assets/logo.svg" width="84" height="84" alt="Shiori Themes & Studio Logo" />
</p>

<h1 align="center">Shiori Themes &amp; Studio</h1>

<p align="center">
  面向 <b>Google Antigravity</b> 的自定义皮肤与交互式壁纸调色插件（内置 25 套 WCAG 达标主题 + 可视化 Theme Studio MCP App）
</p>

<p align="center">
  Custom UI Themes (25 WCAG AA Presets) + Interactive Wallpaper &amp; Palette Studio MCP App for Google Antigravity
</p>

---

## 功能亮点 / Features

- **25 套开箱即用的高清主题**：
  - **21 套 AuroraYouth 草莓樱花粉嫩浅色主题**（2560×1440 高清 WebP 壁纸，Home 渐隐蒙版 `0.92` + Chat 柔光背景 `0.18`）
  - **4 套经典 Shiori 主题**（1 套樱花浅色 + 3 套深色暗调：冬日初雪、蓝调峠道、午夜书桌）
  - 全量 25 套主题均通过 13 项表面/文本/代码块对比度校验（最弱项 ≥ `4.63:1`，满足 WCAG AA 标准）
- **交互式 Theme Studio（MCP App）**：
  - **拖放上传任意本地壁纸**：支持 PNG / JPG / WebP / SVG，前端 `<canvas>` 自动将 4K/8K 大图压缩为 `≤ 2560×1440` 高清 WebP（`< 4 MiB`），直接存入插件 `assets/` 素材库
  - **Home / Chat 独立或联动壁纸**：自由开关与调节首页渐隐壁纸和对话背景壁纸透明度
  - **60 FPS 实时调色盘与 WCAG 校验**：内置 8 套一键氛围色板、主氛围色 + 浓淡/粉嫩度滑杆智能生成整套达标配色、8 项核心表面逐项微调，实时预览 Home 与 Chat 双视图
  - **主题 CRUD 与一键批量换色**：支持新建、复制、删除（上限 32 套，自动保护内置保留名），并可把当前配色与透明度一键批量套用到全部 21 套 `AuroraYouth` 或全量主题
- **零运行时依赖**：MCP 服务端采用纯 Node.js ESM，前端界面打包为单文件离线 HTML，克隆即用，无需联网拉取 CDN。

![Shiori Theme Studio 界面预览](docs/studio-preview.png)

---

## 快速安装 / Quick Install

> 前置要求：已安装 [Google Antigravity](https://antigravity.google) 与 Node.js 20+（用于运行 Theme Studio MCP App）。

### 方式一：Git 克隆直装（推荐）

**Windows (PowerShell)：**
```powershell
git clone https://github.com/MiraiNoshiori/shiori-theme-studio.git "$env:USERPROFILE\.gemini\config\plugins\shiori-theme"
```

**macOS / Linux：**
```bash
git clone https://github.com/MiraiNoshiori/shiori-theme-studio.git ~/.gemini/config/plugins/shiori-theme
```

### 方式二：下载 Release 压缩包

1. 从本仓库 **Releases** 页面下载 `shiori-theme-v2.0.0-plugin.zip`。
2. 解压至插件目录：
   - Windows：`%USERPROFILE%\.gemini\config\plugins\shiori-theme\`
   - macOS / Linux：`~/.gemini/config/plugins/shiori-theme/`
3. 确认目录下直接包含 `plugin.json`、`mcp_config.json`、`bin/`、`ui/`、`themes/`、`assets/`。

### 启用与使用

1. 重启 Antigravity（或进入 **Customizations / Plugins** 页面确认 **Shiori Themes & Studio** 已开启）。
2. 切换内置主题：打开 **Settings → Appearance → Preset**，在 **Light**（22 套）或 **Dark**（3 套）模式下选择喜欢的主题。
3. 自定义壁纸与调色：点击左侧边栏 **Theme Studio** 图标，或在对话中直接发送「打开 Shiori Theme Studio」。

---

## 内置 25 套主题一览 / Included Themes

### AuroraYouth 系列（21 套 · 浅色草莓樱花粉）

| 预览 | 主题名称 | 主题文件 | 壁纸文件（2K WebP） |
| :---: | :--- | :--- | :--- |
| <img src="assets/ay-aurora-starlight.webp" width="160" /> | `Shiori · Aurora Starlight` | `themes/shiori-ay-aurora-starlight.json` | `assets/ay-aurora-starlight.webp` |
| <img src="assets/ay-matsuri-yukata.webp" width="160" /> | `Shiori · Matsuri Yukata` | `themes/shiori-ay-matsuri-yukata.json` | `assets/ay-matsuri-yukata.webp` |
| <img src="assets/ay-starry-overlook.webp" width="160" /> | `Shiori · Starry Overlook` | `themes/shiori-ay-starry-overlook.json` | `assets/ay-starry-overlook.webp` |
| <img src="assets/ay-winter-street.webp" width="160" /> | `Shiori · Winter Street` | `themes/shiori-ay-winter-street.json` | `assets/ay-winter-street.webp` |
| <img src="assets/ay-moonlit-sakura.webp" width="160" /> | `Shiori · Moonlit Sakura` | `themes/shiori-ay-moonlit-sakura.json` | `assets/ay-moonlit-sakura.webp` |
| <img src="assets/ay-autumn-ginkgo.webp" width="160" /> | `Shiori · Autumn Ginkgo` | `themes/shiori-ay-autumn-ginkgo.json` | `assets/ay-autumn-ginkgo.webp` |
| <img src="assets/ay-bookshop-corner.webp" width="160" /> | `Shiori · Bookshop Corner` | `themes/shiori-ay-bookshop-corner.json` | `assets/ay-bookshop-corner.webp` |
| <img src="assets/ay-cafe-across.webp" width="160" /> | `Shiori · Cafe Across` | `themes/shiori-ay-cafe-across.json` | `assets/ay-cafe-across.webp` |
| <img src="assets/ay-rainy-sweets.webp" width="160" /> | `Shiori · Rainy Sweets` | `themes/shiori-ay-rainy-sweets.json` | `assets/ay-rainy-sweets.webp` |
| <img src="assets/ay-sakura-hill.webp" width="160" /> | `Shiori · Sakura Hill` | `themes/shiori-ay-sakura-hill.json` | `assets/ay-sakura-hill.webp` |
| <img src="assets/ay-sunset-train.webp" width="160" /> | `Shiori · Sunset Train` | `themes/shiori-ay-sunset-train.json` | `assets/ay-sunset-train.webp` |
| <img src="assets/ay-twilight-rooftop.webp" width="160" /> | `Shiori · Twilight Rooftop` | `themes/shiori-ay-twilight-rooftop.json` | `assets/ay-twilight-rooftop.webp` |
| <img src="assets/ay-morning-bed.webp" width="160" /> | `Shiori · Morning Bed` | `themes/shiori-ay-morning-bed.json` | `assets/ay-morning-bed.webp` |
| <img src="assets/ay-sakura-closeup.webp" width="160" /> | `Shiori · Sakura Closeup` | `themes/shiori-ay-sakura-closeup.json` | `assets/ay-sakura-closeup.webp` |
| <img src="assets/ay-rainy-hydrangea.webp" width="160" /> | `Shiori · Rainy Hydrangea` | `themes/shiori-ay-rainy-hydrangea.json` | `assets/ay-rainy-hydrangea.webp` |
| <img src="assets/ay-seaside-platform.webp" width="160" /> | `Shiori · Seaside Platform` | `themes/shiori-ay-seaside-platform.json` | `assets/ay-seaside-platform.webp` |
| <img src="assets/ay-seaside-train.webp" width="160" /> | `Shiori · Seaside Train` | `themes/shiori-ay-seaside-train.json` | `assets/ay-seaside-train.webp` |
| <img src="assets/ay-afternoon-nap.webp" width="160" /> | `Shiori · Afternoon Nap` | `themes/shiori-ay-afternoon-nap.json` | `assets/ay-afternoon-nap.webp` |
| <img src="assets/ay-spring-picnic.webp" width="160" /> | `Shiori · Spring Picnic` | `themes/shiori-ay-spring-picnic.json` | `assets/ay-spring-picnic.webp` |
| <img src="assets/ay-summer-sunflower.webp" width="160" /> | `Shiori · Summer Sunflower` | `themes/shiori-ay-summer-sunflower.json` | `assets/ay-summer-sunflower.webp` |
| <img src="assets/ay-sunlit-classroom.webp" width="160" /> | `Shiori · Sunlit Classroom` | `themes/shiori-ay-sunlit-classroom.json` | `assets/ay-sunlit-classroom.webp` |

### 经典 Shiori 系列（4 套 · 1 浅 3 深）

| 预览 | 主题名称 | 模式 | 主题文件 | 壁纸文件（2K WebP） |
| :---: | :--- | :---: | :--- | :--- |
| <img src="assets/shiori-frontal-sakura.webp" width="160" /> | `Shiori` | Light | `themes/shiori-light.json` | `assets/shiori-frontal-sakura.webp` |
| <img src="assets/shiori-winter-snow.webp" width="160" /> | `Shiori` | Dark | `themes/shiori-dark.json` | `assets/shiori-winter-snow.webp` |
| <img src="assets/shiori-bluehour-touge.webp" width="160" /> | `Shiori · Blue Hour` | Dark | `themes/shiori-bluehour-dark.json` | `assets/shiori-bluehour-touge.webp` |
| <img src="assets/shiori-midnight-desk.webp" width="160" /> | `Shiori · Midnight Desk` | Dark | `themes/shiori-midnight-dark.json` | `assets/shiori-midnight-desk.webp` |

> **4K 无损原图壁纸包**：为保持 Git 仓库轻量快速克隆，仓库内收录 2560×1440 高清 WebP 版本（总计约 12.8 MB）。21 张无损 4K PNG 原图请在本仓库 **Releases** 页面下载 `Shiori-AuroraYouth-21-Wallpapers-4K-PNG.zip`。

---

## 目录结构 / Repository Layout

```text
shiori-theme-studio/
├── plugin.json                        # Antigravity 插件清单 (v2.0.0)
├── mcp_config.json                    # Theme Studio MCP Server 启动配置
├── bin/
│   └── shiori-theme-studio-mcp.mjs    # 零依赖 Node.js ESM MCP stdio 服务端
├── ui/
│   └── studio.html                    # esbuild 预构建单文件离线 UI
├── themes/                            # 25 套 WCAG 校验主题 JSON
├── assets/                            # logo.svg + 25 张 2K WebP 壁纸
├── docs/
│   └── studio-preview.png             # 界面预览图
└── src/
    └── web/                           # 前端 TypeScript / CSS 源码与构建脚本
```

---

## 二次开发与重新构建 / Development

仅修改主题配色或壁纸时无需构建，直接在 Theme Studio 界面操作即可；如需修改前端界面源码（`src/web/app.ts` / `src/web/styles.css`）：

```bash
cd src/web
npm install
npm run build
```

构建产物将直接输出至 `ui/studio.html`。

---

## License

插件源码遵循 [MIT License](LICENSE)。内置 Shiori 原创角色插画与壁纸仅供个人桌面与主题美化使用，未经授权请勿用于商业用途。
