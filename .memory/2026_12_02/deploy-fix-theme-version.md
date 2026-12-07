# 2026-12-02 修复宝塔部署：vuepress/utils 缺少 tinyglobby 导出

## 问题

部署日志：

```
SyntaxError: The requested module 'vuepress/utils' does not provide an export named 'tinyglobby'
@vuepress/plugin-markdown-file-tree/dist/node/index.js
```

## 根因

- `package.json` 中 `vuepress-theme-hope` 使用 `^2.0.0-rc.94`，pnpm 重新解析锁文件时升级到了 `rc.111`。
- 主题 `rc.111` 的 peer 依赖要求 `vuepress@2.0.0-rc.32`、`@vuepress/plugin-*@2.0.0-rc.139`，而项目锁定 `vuepress@2.0.0-rc.24`。
- `@vuepress/plugin-markdown-file-tree@rc.139` 从 `vuepress/utils` 导入 `tinyglobby`，rc.24 的 utils 未导出该符号 → 启动失败。

## 修复

1. `package.json`：`vuepress-theme-hope` 由 `^2.0.0-rc.94` 改为精确版本 `2.0.0-rc.94`（该版本 peer 依赖正好是 vuepress rc.24 + 插件 rc.112）。
2. 执行 `pnpm install --lockfile-only` 重新生成 `pnpm-lock.yaml`（避免直接 `pnpm install`，因为工作区是 SMB 网络盘，重装 node_modules 报 EPERM）。
3. 在本地临时目录（C:\...\Temp\blog-build）复制项目并 `pnpm install --frozen-lockfile && pnpm run docs:build`，构建成功（189 页面），验证后已删除临时目录。

## 服务器后续步骤（需在宝塔终端本地执行，不要通过网络盘）

```bash
cd /opt/kurimula-airi/blog
rm -rf node_modules
pnpm install
pnpm docs:build
```

## 二次排查（同日）

修复文件落地后错误依旧，检查服务器侧实际依赖：

- `node_modules/vuepress-theme-hope/package.json` 版本仍为 `2.0.0-rc.111`
- `node_modules/.pnpm` 中仍有 `@vuepress+plugin-markdown-file-tree@2.0.0-rc.139`
- 其目录时间为 15:08，早于 package.json（15:15）/ pnpm-lock（15:16）改动时间

结论：错误来自**未重新安装的旧 node_modules**，不是配置未生效。

## 注意事项

- 工作区 `Z:\` 映射到 `\\192.168.1.148\opt\kurimula-airi\blog`，是宝塔服务器同一目录；在 Windows 侧删除 node_modules 会 EPERM，必须到服务器本地操作。
- 若后续想升级主题到 rc.111+，必须同时升级 vuepress 到 rc.32 及全部 @vuepress/plugin-* 到 rc.139。
