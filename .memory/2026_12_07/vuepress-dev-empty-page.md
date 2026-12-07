# 2026-12-07 排查：148 dev server 上页面显示空白（空产物）

## 现象

`http://192.168.1.148:8080/art/learning/master/math/FurtherMathematics/FunctionLimitsAndContinuity.html`
HTTP 200，但页面只有框架（导航/侧边栏/页脚），**正文空白、标题退化成文件名**，侧边栏也缺这一项。

## 根因

VuePress dev 的文件监听（`@vuepress/cli/dist/index.js` 第 380 行）是：

```js
const pagesWatcher = chokidar.watch(app.options.pagePatterns, {
  cwd: app.dir.source(),
  ignoreInitial: true
});
```

**没有 `awaitWriteFinish`**。文件从 Z: 网络盘（SMB，实际就是 148 的 `/opt`）被写入时是
「truncate → 写内容」两步，chokidar 在文件刚被清空（0 字节 / 只写了半个 frontmatter）的瞬间就触发了
`change` 事件 → `handlePageChange` → `page.read()` 读到空内容 → 生成 **空页面产物**
`<page>.html.vue` = `<template><div></div></template>`（35 字节），
`<page>.html.js` 里 `"title":""`、`"frontmatter":{}`、`"readingTime":{"minutes":0,"words":0}`。
写入完成后若没有再触发一次 change（事件被合并/去抖），**错误产物就一直留着**，dev server 不重启不会自愈。

## 证据链

1. 源码文件本身完好：远端用 `gray-matter` 解析 →
   `data={"title":"函数极限和连续知识结构","order":101,...}`、`contentLen=7479`。**不是 markdown 语法问题**。
2. 编译产物是空的：
   `src/.vuepress/.temp/pages/.../FunctionLimitsAndContinuity.html.vue` 仅 **35 字节**，
   正常页面同目录 .vue 都是 170KB~240KB。
3. dev 日志 `/www/wwwlogs/nodejs/blog.log` 12月4 15:39:23 只报了一次
   `page ... is modified` + 一次 HMR —— 说明那次读取拿到的就是空文件，之后再没重读。
4. 全量扫描 `.temp/pages` 下 `*.html.js`，`title` 为空且非 index 的共 **11 篇文章页**中招
   （ComputerNetworks/ApplicationLayer、IPv4；DataStructure/Stack；OperatingSystem 下 Deadlock、Memory、
   ProcessSynchronizationAndMutualExclusion、Scheduling、Signal、SystemCall、
   TheOperatingMechanismOfTheOperatingSystem、VirtualMemory），时间戳集中在 12月2 16:16~16:58，
   正是那次批量改 `\frac` 脚本写大文件的时间点。大文件（21KB）窗口更大，更容易中招。
5. `touch` 触发重读后，.vue 立刻从 35 字节变成 406KB，页面恢复 —— 证明是**读取时机**问题，不是内容问题。

## 修复（已执行）

无需重启 dev server，逐个 touch 源 md 让 watcher 重读即可：

```bash
cd /opt/kurimula-airi/blog/src
for f in <11 个受影响 md>; do touch "$f"; sleep 0.5; done
```

复验：`/tmp/scan_broken.cjs` 扫描结果只剩 `404.html`（无 title 属正常）。
浏览器实测 Deadlock / IPv4 / FunctionLimitsAndContinuity 三个页面正文均已渲染。

## 预防

- **不要在 148 的 dev watcher 前面直接写大文件**：Z: 就是 148 的 `/opt`（SMB 共享），
  用 Write/Edit/脚本直接改都在触发这个竞态。改完后**看一眼页面**，空白就 touch 一下。
- 写文件用「临时文件 + rename 原子替换」可完全避开 truncate 窗口（rename 对 watcher 是 add/unlink，不会出现半截内容）。
- 生产站点走 `vuepress-vite build`，一次性全量读取，**不受此问题影响**；
  只有长跑的 `docs:dev` 会中招。
- `.temp` 已在 .gitignore 里（`src/.vuepress/.temp/`），不会污染仓库。

## 环境备注

- 148：`/opt/kurimula-airi/blog`，dev 进程 PID 179526（父进程 `npm run docs:dev`，12月2 15:47 启动，用户 www），
  日志 `/www/wwwlogs/nodejs/blog.log`，Node **v14.21.3**（偏旧但现状可跑）。
- `src/.vuepress/dist` 不存在 —— 8080 是 dev server，不是 nginx 托管的静态构建。
