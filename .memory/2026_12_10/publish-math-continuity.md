# 发布：侧边栏修复 + 连续性补充 + 脱敏

日期：2026-12-10

## 本次发布内容（commit `3a90255bd`）

1. 侧边栏：21 个目录 README 加 `dir: { link: true, index: true }`
2. `7.md` 脱敏：真实域名/品牌词替换为 example.com 占位
3. 新增「间断点及其分类」
4. 新增「连续性的运算与性质」定理 1~4、「闭区间上连续函数性质」定理 5~8

## 流程与结果

- 提交：`3a90255bd fix: 侧边栏目录可点击、正文脱敏并补充间断点与连续性定理`
- 推送 Gitea：`dff8bbbf1..3a90255bd`
- 推送 GitHub（SSH，https 偶发 reset）：`a73c0fc0c..3a90255bd`
- GitHub Actions run `48513367078`：success
- CDN 目录刷新任务 `PATH.TX.649890420234399811`：`/` 与 `/art/` 两条，约 100s 后「成功 100%」

## 线上验证（从 148 curl CDN）

- `01-FunctionsAndLimits/FunctionLimitsAndContinuity.html`：200，含「定理 8」「间断点」
- `art/learning/coding/7.html`：200，无 kuaidimao/lcbcity 残留，含 vendor.example.com
- `art/learning/master/math/index.html`：200，`aria-label="高等数学"` 链接 1 个（父菜单可点）

## 复用要点

- 121 入口 `ssh kurimula-121`；MCP token 在 `~/mcp.conf.bak.20261111-154705`
- python3.6 需 `ssl._create_unverified_context()`
- 目录刷新一次可传多个 path（`/` 和 `/art/`），约 1.5~2 分钟完成
- 用完删除 121 `/tmp` 与本机临时脚本
