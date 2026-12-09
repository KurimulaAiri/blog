# 推送 + 构建 + 部署（数学重构上线）

日期：2026-12-09

## 提交

- commit `a60434f6b` `refactor: 数学部分按章节重构，合并函数文章并补充求极限知识点`
- 暂存方式：`git add -A src .memory`（避开根目录未跟踪的 `pnpm-workspace.yaml`，该文件仍不提交）

## 推送

- Gitea：`git -c http.sslBackend=openssl -c http.proxy= -c https.proxy= push origin master` → `ff55280c1..a60434f6b`
- GitHub 镜像：`git push https://github.com/KurimulaAiri/blog.git master:master` → 成功

## 构建

Windows 本机无法构建（pnpm 在 UNC 报 EPERM，node_modules 缺 win32 rollup）。改在 148 上构建：

```bash
ssh 192.168.1.148 'export PATH=/www/server/nodejs/v22.23.2/bin:$PATH; cd /opt/kurimula-airi/blog && pnpm docs:build'
```

- Node v22.23.2 / pnpm 11.28.5，**199 pages**（重构前 195），37.3s，成功
- 仅有 shiki 缺 gradle、caniuse-lite 过期、字体/大图未进 PWA 预缓存等老警告

## GitHub Actions

- run `48271728000`（head `a60434f6b`）→ completed / success

## 线上验证（从 148 curl）

- 新页 `.../01-FunctionsAndLimits/Function.html`：200（dateModified 2026-12-09）
- 旧页 `.../FurtherMathematics/Function.html`：404（说明新结构已生效）
- 新页 `.../LimitMethods/EquivalentInfinitesimal.html`：200 且含「等价式两边同时取幂」
- 章节索引 `.../01-FunctionsAndLimits/`：200

## 未完成：CDN 刷新

- 本机 DNS 访问 mcp.kurimula-airi.top 被拒；`192.168.1.121` SSH 连接超时（Connection timed out），无法执行 `doge_cdn_*` 刷新
- 需要用户提供 121 访问方式或 MCP token，或自行触发 CDN 刷新
- 新增 URL 首次访问会直接回源（无旧缓存），但被改动的旧页可能仍命中 CDN 缓存
