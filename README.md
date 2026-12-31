# st-frontend

SillyTavern 角色卡自用双模式前端仓库：一套可扩展结构，每张卡各自存放字段映射、主题令牌与界面模块。

## 迷宫饭前端现状（v1.1.2）

- **双模式架构**：
  - `原生抽屉模式`（`cards/manfan/apps/shell/index.js`）：独立悬浮球 + 居中抽屉，日 / 夜双主题
  - `全屏沉浸模式`（`cards/manfan/apps/immersion/`）：不对称三区杂志布局、对白解析、七宗罪特写、场景背景亮度自适应、Shadow DOM 内嵌建档向导衔接、增量楼层渲染与 `5/10/20/50` 楼层分档
- **共享五页（`_shared/pages.js`）**：`玩家` / `背包` / `世界`（迷宫剖面与世界地图缩放）/ `关系` / `料理`（26 道原作菜推荐、`-s.webp` 缩略图与原图灯箱、原创菜收录）
- **离线资源与锁版更新（`_shared/asset-resilience.js`）**：原图床 + `azoth8010/st-assets` 双源、默认 IndexedDB 缓存优先（上限 200 张 / 45 MB）、一键离线缓存（仅走 `st-assets`，SHA-256 增量跳过、可中止续传）、默认锁版（`dmk:autoUpdate` 默认关）+ 手动「检查更新 → 升级到最新版」与「退回卡内版本」
- **快捷动作（`_shared/quick-actions.js`）**：中性扎营、D100 五面立体双十面骰快掷（固定 `96–00` 大失败）、设置页 `骰1~骰16` 暗骰池预览与重摇
- **暗骰池（`dice.js`）**：`crypto.getRandomValues` D100×16，切卡隔离与 `destroy()` 卸载清理
- **单文件打包产物**：`dist/manfan.bundle.js`（由 `esbuild` 将原生、沉浸与共享模块全部内联压缩为单文件 ESM）+ `dist/manifest.json`（记录字节数与 SHA-256 校验值）

## 目录结构

```text
st-frontend/
├── .github/workflows/ci.yml        GitHub Actions 自动构建与测试
├── scripts/build.mjs               esbuild 单文件打包与 manifest.json 生成
├── dist/
│   ├── manfan.bundle.js            打包产物（单文件 ESM）
│   └── manifest.json               SHA-256 校验清单
├── cards/manfan/
│   ├── adapter.js                  只读桥：集中映射 MVU 字段
│   ├── map-config.js               图床主域名、底图与 10 张场景背景配置
│   ├── dice.js                     暗骰池（D100×16）
│   ├── assets/                     manifest.json 与资源约定（图像走自建图床）
│   └── apps/
│       ├── _shared/                tokens.js / interaction.js / quick-actions.js / pages.js / asset-resilience.js
│       ├── shell/index.js          原生抽屉模式入口
│       └── immersion/
│           ├── tokens.js           沉浸模式日 / 夜主题令牌
│           ├── styles.js           场景亮度映射、罪色表、图标 SVG 与布局样式
│           ├── helpers.js          持久化、楼层指纹、对白解析与代码块过滤
│           └── index.js            沉浸主挂载、事件同步、故事流与设置弹窗
└── test/
    ├── smoke-shell.mjs             离线 DOM 冒烟测试（160+ 项）
    ├── preview.html                原生模式浏览器预览
    └── preview-immersion.html      沉浸模式浏览器预览
```

## 构建与测试

```bash
npm run build                    # 全量构建所有卡片并更新 dist/manifest.json
npm run build -- --card <slug>   # 仅构建指定卡片，保留他卡产物与 builtAt（如 --card manfan）
npm test                         # 跑全仓所有卡片的离线冒烟测试
node --check dist/manfan.bundle.js
```

每张卡的版本号独立维护在 `cards/<slug>/version.json`，产物元信息（`version`、`bytes`、`sha256`、`builtAt`）独立记录在 `dist/manifest.json` 的 `artifacts.<slug>` 下；顶层 `version` 与 `builtAt` 镜像 `manfan` 以兼容已发老卡。
无本地 `node_modules` 时，`scripts/build.mjs` 会自动回退读取工作区共享目录 `D:/ST-Workspace/.test-deps/dmk-test` 中的 `esbuild`。

## 多卡协作与防串台规范

- **目录硬隔离**：单卡开发只改 `cards/<slug>/`（含 `cards/<slug>/version.json`）；改动共享脚本或 `scripts/build.mjs` 前须评估影响面并执行全量 `npm run build`。
- **按卡构建与发版 Tag**：平时改单卡用 `npm run build -- --card <slug>`，新发版 Tag 统一使用 **`<slug>-vX.Y.Z`**（如 `manfan-v1.3.3`、`cyberwuxia-v0.1.0`）。
- **推前门禁**：推送前先 `git pull --rebase` → 跑完**全仓** `npm test` → 核对未改卡片 `dist/<other>.bundle.js` 的 SHA-256 逐字节未变。
- **运行时隔离与清理（防幽灵球 / 样式串台）**：
  - `localStorage` 前缀、IndexedDB 库名/键名、`window.__*__` 全局挂载、DOM ID、自定义事件名与 CSS 作用域必须按卡独立（禁止向全局 `:root` 写主题变量）。
  - 所有挂到宿主 `document.body` / `head` 的浮层、`<style>`、音频和监听，必须同时绑定 **`CHAT_CHANGED`**（按角色键隐藏/暂停，兼容单页切卡）与 **`pagehide`/`unload`**（原子销毁清理）。
- **卡侧历史锁定**：卡侧 `build.py` 支持 `ST_COMMIT_*` 环境变量强钉历史已推送 commit SHA，并自动从该提交读取配套 `manifest.json` 验签。

## 资源与引用

- 所有图像走自建图床（`map-config.js` 的 `图床` 常量），仓库 `assets/manifest.json` 只登记名字与相对路径映射，使用英文/拼音 slug，避免中文 URL 编码问题。
- CDN 引用遵守 jsDelivr 限制（仓库需 `public`、单文件 < 20 MB、仓库 < 50 MB）；`@tag` / `@commit` 永久缓存，`@main` 约 12 小时缓存。卡侧 loader 默认锁定 `PIN_COMMIT` 并通过 `dist/manifest.json` 的 `builtAt` + SHA-256 验签写入 IndexedDB，开启 `dmk:autoUpdate` 或手动点「升级到最新版」后切换至远端新版。

## 预览

```bash
python -m http.server 8765 --directory .
# 原生模式：http://127.0.0.1:8765/test/preview.html
# 沉浸模式：http://127.0.0.1:8765/test/preview-immersion.html
```

## License

代码部分采用 **PolyForm Noncommercial License 1.0.0**（见 `LICENSE`），不得用于商业目的。`cards/*/assets/` 下的同人图像仅供本角色卡使用，不授予再分发权。
