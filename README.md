# Volt Curr Space

电力电子个人学习网站：学习笔记、在线串口助手与 PID Lab。纯静态站点，无构建步骤，HTML / CSS / JavaScript 文件都在仓库根目录。

## 结构

- `index.html`：入口、目录、搜索、笔记阅读器，以及串口助手与 PID Lab 的页面骨架；部分笔记内嵌其中。
- 主题模块：`components.js`（电路基础器件）、`power-devices.js`（电力电子器件）、`dc-chapter.js` / `power.js` / `models.js`（DC-DC 与 FSBB）、`switching.js`（PWM 与软开关）、`modern.js`（数学方法与建模控制）、`wireless.js` / `lcc-design.js`（无线充电）、`protocols.js`（通信协议）、`circuits.js`（整流/逆变等电路）。
- 工具模块：`serial.js` / `wave.js`（串口助手与波形）、`studio.js` / `workbench.js`（PID Lab）、`cover.js`（首页动画）。
- 样式：`volt.css`、`cover.css`、`components.css`、`protocols.css`、`serial.css`、`studio.css`、`wireless.css`、`workbench.css`。
- `fsbb.html`、`serial.html` 是旧入口跳转页，分别跳到 `#note-fsbb`、`#serial`（`serial.html#wave` 跳到波形视图）。
- `docs/` 放审计与维护记录。

页面用 hash 路由（如 `#notes`、`#topic-dc`、`#note-buck`、`#serial`、`#pid`），已有 hash 不要改名，以免旧书签失效。

## 本地预览

在仓库根目录起一个静态服务器即可，例如：

```sh
python3 -m http.server 8136 --bind 127.0.0.1
```

然后打开 `http://127.0.0.1:8136/`。串口助手依赖 Web Serial，需要电脑上的 Chrome 或 Edge，并通过 HTTPS 或 localhost 打开。

## 缓存版本约定

`index.html` 里引用本地 JS/CSS 时带手写版本串，如 `./serial.js?v=clean13`。改了哪个文件，就把它的版本串升一版（预加载引用也要同步），否则浏览器可能继续用旧缓存。新增引用同样带版本串。

## 修改流程

1. 从 `main` 开新分支，不直接推 `main`。
2. 改动尽量小而独立；不改笔记公式与 hash 路由，除非任务明确要求。
3. 开 Pull Request，描述里写清改了什么、怎么验证、没验证什么（如真机、真实串口、读屏）。
4. CI（`.github/workflows/check.yml`）会跑 `node scripts/check.mjs`：检查根目录与 `scripts/` 下 JS 语法，并核对 `index.html` 引用的本地文件存在。
5. 审阅通过后再合并；合并后确认线上缓存版本已更新。
