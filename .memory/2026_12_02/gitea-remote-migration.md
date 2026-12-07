# 2026-12-02 远程仓库切换到 Gitea

## 操作记录

- 原远程：`origin` → `https://github.com/KurimulaAiri/blog.git`
- 新远程：`origin` → `https://git.kurimula-airi.top/kurimula-airi/md-blog.git`
  - Gitea 仓库全名：`kurimula-airi/md-blog`（原 blog 已更名为 md-blog）
  - SSH 克隆地址：`ssh://git@git.kurimula-airi.top:2222/kurimula-airi/md-blog.git`
- 本地 `master` 与远程出现分叉（本地 1 个提交 / 远程 1 个提交），采用 `git stash` + `git pull --rebase` + `git stash pop` 合并，无冲突。
  - 远程提交：`b27b135a0 完善文章格式与内容修正，迁移准备：更名 md-blog`
  - 本地提交（rebase 后）：`27500aa17 build: base 与 hostname 改为环境变量可覆盖`
- 最终状态：工作区干净，`master` 领先 `origin/master` 1 个提交（尚未推送）。

## 注意事项

1. 本机 Git 全局配置了 `http.proxy = http://127.0.0.1:10809`，该代理未运行时访问 Gitea 失败。
   - 临时绕过：`git -c http.proxy= -c https.proxy= fetch/pull/push`
   - 尝试 `git config --global http.https://git.kurimula-airi.top.proxy ""` 无法持久化空值，后续需注意。
   - 可行的持久方案：修改 `~/.gitconfig`，手动添加
     ```ini
     [http "https://git.kurimula-airi.top"]
         proxy =
     ```
     或在使用前启动本地代理。
2. 仓库已更名 md-blog，之后推送需使用新地址。
3. `src/.backup/test.html` 的改动仅为换行符（LF/CRLF）差异，stash 前后内容无实质变化。

## 相关文件

- `.git/config`：`origin` URL
- `src/.vuepress/config.ts`：`base: process.env.DOCS_BASE || "/"`
- `src/.vuepress/theme.ts`：`hostname: process.env.DOCS_HOSTNAME || "https://md.s1r0ko.top"`
