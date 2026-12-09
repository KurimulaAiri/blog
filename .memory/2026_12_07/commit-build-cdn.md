# 2026-12-07 提交推送 + 构建 + CDN 刷新（已完成）

## 已完成

### 1. 提交并推送 Gitea

- 提交：`ff55280c1 docs: 补充极限与 OS 笔记，修正概念错误并拆分求极限方法`
- 49 个文件，+1517/-81（含 `.memory/`、LimitMethods 目录、所有当天文章改动）
- 推送：`git -c http.sslBackend=openssl -c http.proxy= -c https.proxy= push origin master`
  → `b27b135a0..ff55280c1  master -> master`，第 1 次成功

### 2. 排除 pnpm-workspace.yaml

- 该文件未跟踪，内容是 pnpm 10 生成的**占位模板**：
  `allowBuilds: '@parcel/watcher': set this to true or false / esbuild: ...`
- 提交进仓库会让 `pnpm install` 解析到非法布尔值，破坏 GitHub Actions 构建
- 且 Windows 侧读它报 Permission denied（SMB 属主 www），`git add -A` 直接失败
- 最终用 `git add -u` + `git add .memory LimitMethods/` 分步暂存，成功

### 3. 构建成功（148，Node 22）

```bash
export PATH=/www/server/nodejs/v22.23.2/bin:$PATH
cd /opt/kurimula-airi/blog && pnpm docs:build
```

- node v22.23.2 / pnpm 11.28.5
- 结果：渲染 **195 pages**，总耗时 **47.13s**
- 产物：`src/.vuepress/dist`，34 MB
- 警告（非错误）：shiki 缺 gradle highlighter、caniuse-lite 过期、
  `AaCute.woff` 7.76MB 与 bg1/bg2.png 未进 PWA precache

## 4. GitHub 推送 + Actions 部署（后续完成）

- 用户提示「连上 121 看看 MCP 是不是挂了」→ 121 上 MCP CDN 服务正常：
  - `https://mcp.kurimula-airi.top/mcp/cdn` 未带 token 返回 401（正常鉴权）
  - JSON-RPC `initialize` 成功，`protocolVersion=2024-11-05`，
    `serverInfo=local-ops-api/1.0.0`
  - **`tools/list` 必须先 initialize 拿 `mcp-session-id`，再带 `Mcp-Session-Id` 头**，
    否则报 `400 Mcp-Session-Id required (initialize first)`
- 关键纠正：**GitHub 此前访问失败是间歇性的**，不是永久不通。
  用 `git -c http.sslBackend=openssl -c http.proxy= -c https.proxy= ls-remote` 重试第 1 次即成功
  （凭据用 git credential manager，本机已缓存，无需 token/gh）
- `push https://github.com/KurimulaAiri/blog.git master:master`：
  `b27b135a0..ff55280c1 master -> master`，第 1 次成功
- Actions run `47790019832`（head `ff55280c1`）→ `completed/success`（约 70s）
- GitHub Pages 源站 IP `185.199.108.153` 带 `Host: md.kurimula-airi.top` 验证：
  `TaylorFormula.html` 从 404 → 200 / 243273 字节，含「通项形式」

## 5. CDN 刷新（完成）

- MCP 工具在 121 上调用（本机 ToolSearch 没有 CDN 工具索引，走 SSH + JSON-RPC）：
  - `doge_cdn_list_domains`：`md.kurimula-airi.top` #30714，online，
    源站 `185.199.10x.153:443`（GitHub Pages）
  - `doge_cdn_create_refresh_task`：`rtype=url`，11 条 URL
    （首页、原极限页、LimitMethods 目录+5 个子页、3 篇 OS 文章）
    → 任务ID `URL.TX.649456294234738786`
  - `doge_cdn_query_refresh_task`：参数名是 **`id`**（不是 `task_id`）；
    传错会退化成列出全部任务。11 条最终全部 `成功 100%`
- 验证：CDN 上 `FunctionLimitsAndContinuity.html`、`VirtualMemory.html`、
  `LHopitalsRule.html`、首页均含新内容标记；
  `TaylorFormula.html` 曾偶发一次 4096 字节截断响应，随后连续 11 次均 243273 字节正常，
  判为偶发回源抖动（响应头 `age:0 / x-cache: MISS / content-length:243273`）

## 坑点

- 本机直接访问 `mcp.kurimula-airi.top` DNS 被拒，需从 121 上调用；
  在 121 上脚本内嵌 Bearer token 用 heredoc/文件传，避免多层 shell 引号嵌套出错
- 临时脚本放 `temp/`，用完两端都删
- `pnpm-workspace.yaml` 仍未跟踪、未提交（占位模板，会破坏 CI）
