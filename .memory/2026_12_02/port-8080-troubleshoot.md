# 2026-12-02 在 148 上修复 8080 访问（并纠正 121/148 混淆）

## 重要区分

- **121**：阿里云生产机（MCP 宝塔工具指向这里，公网 121.196.229.10:25184），不是博客所在机。
- **148**：家庭内网服务器（192.168.1.148），博客仓库在 `/opt/kurimula-airi/blog`，可通过 `ssh root@192.168.1.148` 免密登录。
- 之前误在 121 上创建临时计划任务 ID=117，已立即删除，未执行。

## 148 实际状态

- 博客 dev 服务正在运行：`npm run docs:dev` → `vuepress-vite dev src`，监听 `0.0.0.0:8080`（用户 www）
- 本地 `curl http://127.0.0.1:8080/` 返回 200
- 已安装主题为 `vuepress-theme-hope@2.0.0-rc.94`（依赖修复已在该机生效）
- Node 版本较旧：v14.21.3，pnpm 12.3.4
- `pnpm-workspace.yaml` 内容为 allowBuilds 模板（@parcel/watcher、esbuild 需要选择 true/false），仅 www 可读写

## 访问失败原因与修复

1. **协议错误**：dev server 是 HTTP，访问 `https://192.168.1.148:8080/` 必然失败，应使用 `http://`
2. **firewalld 未放行 8080**：`firewall-cmd --list-ports` 中没有 8080，但 22/80/443/8000/8088 等均放行 → 端口级拦截
3. 修复命令（已执行）：

```bash
firewall-cmd --permanent --add-port=8080/tcp
firewall-cmd --reload
```

4. 验证：开发机 `curl http://192.168.1.148:8080/` 返回 200（耗时 0.017s）

## 域名情况

- `md.kurimula-airi.top`：Server 为 GitHub.com（腾讯 CDN 加速），是原站正式站点，与 148 的 dev server 无关
- `md.s1r0ko.top`：旧域名，经 Cloudflare 返回 502

## 遗留

- 8080 上的服务是 `npm run docs:dev`（开发模式），非生产构建；重启服务器后不会自动恢复
