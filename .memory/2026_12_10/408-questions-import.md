# 2026-12-10 导入 408 真题大题题库（119 题）与连续性概念补充

## 内容

- 用户提供两份 PDF（专题分类 133 页 / 分章节 119 页），解析确认是**同一套 119 道 408 统考真题大题**的两种编排。
- 用 pdfplumber 逐页抽取 + 正则切题（`N．【YYYY 统考真题】`），按 (题号, 标签, 题干前缀) 匹配合并，119/119 全部对齐，仅 2 题因抽取差异手工归位（2021 计数排序→专题二、2012 文件系统→专题六）。
- 新目录 `src/art/learning/master/major/408真题大题/`（侧边栏 structure 自动生成，无需改配置）：
  - `README.md` 总索引（order 1）
  - `数据结构.md` 34 题（order 2）、`计算机组成原理.md` 34 题（order 3）、`操作系统.md` 34 题（order 4）、`计算机网络.md` 17 题（order 5）
  - `专题分类.md` 11 个专题索引（order 6），锚点用 @mdit-vue slugify 规则生成并逐一验证 0 失效
  - 每题：清理后的题干（KaTeX）+ `::: details 解答`；关键数值多经官方答案核对
- 原卷插图无法从文本提取，约 40 题在解答开头标注"原图缺失，按真题原卷常见数据解答"，需对照原卷核对。
- `FunctionLimitsAndContinuity.md` 连续性章节扩充：三个定义（增量/极限/单侧）+ 左右连续定理（来自板书照片）。
- `AGENTS.md` 新增规范第 7 条：学习内容优先插入现有章节，不适合才新增页面并同步索引。

## 构建验证

- 本机 `pnpm docs:build` 成功：206 pages，无断链；遗留 KaTeX 中文警告（公式内裸写"补/成功"等，建议 `\text{}`，未阻塞）。
- frontmatter `category: 408` 需加引号（YAML 数字告警），已修。

## 推送 + 构建 + 部署

- commit `bd21db95a` `feat: 导入 408 真题大题题库（119 题双编排+解答），补充函数连续性定义并新增内容录入规范`
- 暂存：`git add -A src .memory AGENTS.md`（避开 `pnpm-workspace.yaml`）
- 推送：`git push blog master` → `dff8bbbf1..bd21db95a`
- GitHub Actions run `48345882983`（head `bd21db95a`）→ completed / success
- 源站验证（IP `185.199.108.153`）：
  - `/art/learning/master/major/408真题大题/数据结构.html`：200，含 `details 解答`
  - `/art/learning/master/major/408真题大题/专题分类.html`：200
  - `/art/learning/master/math/FurtherMathematics/01-FunctionsAndLimits/FunctionLimitsAndContinuity.html`：200，含「左连续且右连续」
- CDN 刷新（121，MCP `doge_cdn_create_refresh_task`，`rtype=path`）：
  - `https://md.kurimula-airi.top/`
  - `https://md.kurimula-airi.top/art/learning/master/major/408真题大题/`
  - `https://md.kurimula-airi.top/art/learning/master/math/FurtherMathematics/01-FunctionsAndLimits/`
  - 任务 `PATH.TX.649787257418480696`，3 条成功 100%
- 121 SSH：`ssh -p 25184 -i ~/.ssh/kurimula_server_ed25519 root@121.196.229.10`（别名 `kurimula-121` 未生效，用直连参数）
- 121 python3 是 3.6，SSL 需 `ssl._create_unverified_context()`；MCP 参数名是 `urls`（不是 `paths`）；`query` 参数名是 `id`（不是 `task_id`）
- 用完已删除 121 与本机的临时 MCP 脚本（含 token）
