# 2026-12-02 博客站点域名变更为 md.kurimula-airi.top

## 变更

- 站点主域名由 `https://md.s1r0ko.top` 改为 `https://md.kurimula-airi.top`
- 新域名实测可访问：HTTP 200，解析到 125.77.148.190（旧域名 `md.s1r0ko.top` 经 Cloudflare 返回 502）

## 已修改文件

- `src/.vuepress/theme.ts`：`hostname` 默认值改为 `https://md.kurimula-airi.top`（仍可用 `DOCS_HOSTNAME` 环境变量覆盖）
- `AGENTS.md`：站点地址更新
- `src/.vuepress/config.ts`：注释中域名说明更新

## 注意

- 宝塔网站列表中查不到 `md.kurimula-airi.top`，推测通过隧道/独立服务提供，不经过宝塔站点管理。
- 仓库内已无 `s1r0ko.top` 残留引用（仅历史 .memory 记录保留）。
