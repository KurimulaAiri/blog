---
title: 备忘录
icon: clipboard-check
category: 
    - 备忘录
    - 杂项
---

# 常用命令速记

## Git

```bash
git status
git diff
git add <file>
git commit -m "<type>: <description>"
git log --oneline -n 10
git remote -v
```

提交前检查 `git diff --staged`，确认没有误加入密钥、构建产物或无关文件。需要撤销修改时，先区分工作区、暂存区和本地提交，不要直接使用破坏性命令。

## 站点

```bash
pnpm docs:dev
pnpm docs:clean-dev
pnpm docs:build
```

构建产物和缓存目录不要提交。依赖或锁文件变化时，应同时检查安装命令与 CI 使用的包管理器版本。

## 待办记录

- [ ] 修改后检查标题层级、链接与代码块闭合。
- [ ] 发布前在本地完成生产构建。
- [ ] 定期检查外链与外置 PDF、音视频资源是否仍可访问。
