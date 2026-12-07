# 2026-12-07 拆分「求极限方法」目录 + 洛必达完整三条件

## 做了什么

原 `FunctionLimitsAndContinuity.md` 一个页面塞了「概念 + 四则运算 + 存在性规律 + 洛必达 + 泰勒 + 公式速记 + 连续」，
太长。按用户要求拆成独立目录，方法类页面同级并列。

新目录：`src/art/learning/master/math/FurtherMathematics/LimitMethods/`

| 文件 | 内容 | order |
| :--- | :--- | :--- |
| README.md | 方法总览表 + 选择顺序（4 步） + `<Catalog />` | 110 |
| BasicLimits.md | 两个重要极限、基本极限表（16 条）、多项式之比、$1^\infty$、数列结论、函数增长阶 | 10 |
| EquivalentInfinitesimal.md | 等价表、幂指型推广、加减代换条件（原内容搬入） | 20 |
| LHopitalsRule.md | **完整三条件** + 三个经典坑 + 变形表 + 3 例题 | 30 |
| TaylorFormula.md | 佩亚诺/拉格朗日两种余项、9 条麦克劳林展开、展开阶数规则、3 例题 | 40 |

原页保留（改成"概念与性质"）：本章重点、极限概念速查、四则运算法则、存在性运算性质、
连续/可导同一套规律、非零因子、结论 1)2)3) 证明、连续性。
原「洛必达与泰勒」「常用极限公式速记」整块删掉，替换成指向四页的索引表。

## 洛必达完整三条件（本次截图补充）

1. $\lim f=\lim g=0$（或同为 $\infty$）—— 只对 $\frac00$、$\frac\infty\infty$ 有效；
2. $f,g$ 在 $x_0$ 的**去心邻域内可导**，且 $g'(x)\neq0$；
3. $\lim\frac{f'}{g'}$ **存在（或为 $\infty$）**。

则 $\lim\frac fg=\lim\frac{f'}{g'}$。补了两个教材级反例：
- 非未定式硬套：$\lim_{x\to0}\frac{x}{1+x}=0$，套洛必达得 $1$，错；
- 导数比振荡：$\lim_{x\to\infty}\frac{x+\sin x}{x}=1$，但 $\frac{1+\cos x}{1}$ 无极限 —— 条件 3 不满足，**法则失效 ≠ 原极限不存在**。

## ★ 新增页面后侧边栏不全：必须重启 dev server

现象：4 个新页都能访问、产物也正常，但侧边栏只列当前页（分组下只有 1 项），
`less .temp/internal/themeData.js` 里 `grep -c LimitMethods` = **0**（文件停在 12月2 15:52）。

原因：theme-hope 的 sidebar 结构（`children: "structure"`）在 **dev 启动的 prepare 阶段**展开并写入
themeData，新增页面只触发 routes 更新，不重算 sidebar。

修复：`touch src/.vuepress/theme.ts` → CLI 的 `watchUserConfigFile` 触发 `restart`
（`@vuepress/cli/dist/index.js:473`，进程内递归 `dev()`，不退出进程），
prepare 12.78s，服务约 15s 恢复，侧栏随即完整。

## ★ 空产物坑第三次复现

- 11:43 用 Write 建 4 个新页：产物正常（163KB/129KB/110KB/145KB）；
- 11:50 用 **Edit** 改 README.md 一处链接：`index.html.vue` 立刻变 **35 字节**，日志只有 routes.js HMR。

修复：`cp README.md .r.tmp && mv .r.tmp README.md`（原子 rename），3 秒后回到 15841 字节。

结论：**这个仓库任何 md 被 Edit/Write 直接写过之后，必须查 `.temp/pages/.../*.html.vue` 大小**；
几十字节 = 空页面，`cp+mv` 一次即恢复。Write 新建文件这次没中招，Edit 改已有文件三次里中了两次。

## 顺手修的隐患

README 里原本写死绝对路径 `/art/learning/master/math/FurtherMathematics/FunctionLimitsAndContinuity.html`，
项目支持 `DOCS_BASE` 部署到子路径（/blog/），绝对路径会 404。已改成相对链接 `../FunctionLimitsAndContinuity.md`，
VuePress 自动解析成带 base 的路由。**以后页内链接一律用相对 .md。**

## 验证

- 全站扫描空产物：只剩 `/404.html`（本身无 title，正常）
- 5 个页面 headless 抓 DOM：标题正确、`class="katex-error"` 全为 **0**
- 侧栏：高等数学 → 8 个原页 + 求极限方法（含 4 子页）
- 原页：目录无残留旧章节，索引表、链接正常
- 日志：重启后无新的 broken links 警告（创建瞬间的那几条是时序噪声，重启即消）
