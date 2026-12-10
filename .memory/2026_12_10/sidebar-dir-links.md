# 侧边栏父菜单可点击修复

日期：2026-12-10

## 问题

theme-hope 的 structure 侧边栏默认 `dir.link = false`，目录分组不可点击；README 会被当成独立文章列在分组下（408 真题大题 出现重复项）。且 README 顶层 `index: false` 会让 `dir.index` 默认也为 false，导致该目录在父级侧边栏**完全不出现**（如 math 各章节）。

## 修复方式

给所有「章节/栏目」目录的 README frontmatter 增加：

```yaml
dir:
  link: true
  index: true
```

- `link: true`：分组本身链接到 README，不再重复列出一篇同名文章
- `index: true`：目录仍出现在父级侧边栏
- 顶层 `index: false` 保持不变（继续把 README 排除在文章列表外）

## 涉及文件（共 21 个）

- `art/README.md`、`art/other/README.md`
- `art/learning/`、`bigdata/`、`coding/`、`coding/cy/`、`cy/stage_1~4/`
- `master/`、`master/english/`、`master/politics/`、`master/major/`
- `major/408真题大题/`、`ComputerNetworks/`、`DataStructure/`、`OperatingSystem/`
- `math/`、`FurtherMathematics/`、`00-Preliminaries/`、`01-FunctionsAndLimits/`、`02-DifferentialCalculus/`
- `01-FunctionsAndLimits/LimitMethods/`、`math/LinearAlgebra/`
- stage_* 原有 `dir.order` 保留，合并为 link/index/order

未改：`src/README.md`、`en/README.md`（博客首页）、`en/demo/README.md`。

## 验证

- 148 上 `pnpm docs:build` 成功（约 49s）
- 用 python 解析 dist HTML 的 `<aside>` 中 `aria-label` 链接，确认：
  - `考研数学 → 高等数学 → 00/01/02 → 求极限方法` 每级都可点击且无重复
  - `考研408 → 408 真题大题 + 3 个科目目录`
  - `学习 → 编程相关 → 之前培训的内容 → 一~四阶段` 均可点击
- 未推送部署；工作区改动待用户确认

## 注意

- 不要在首页 README（home: true）上加 dir 配置
- 新增章节目录时同步加这三行，否则分组要么不可点、要么不显示
