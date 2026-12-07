# 2026-12-02 补充考研极限常用公式

## 操作记录

- 修改文件：`src/art/learning/master/math/FurtherMathematics/FunctionLimitsAndContinuity.md`
- 在「洛必达与泰勒」之后、「连续性」之前新增 `## 常用极限公式速记`，包含：
  - 两个重要极限
  - $x\to0$ 基本极限表（16 条，含 $\frac{x-\sin x}{x^3}$、$\frac{\tan x-x}{x^3}$、$\frac{\ln\cos x}{x^2}$ 等）
  - 等价无穷小（含高阶项等价，如 $x-\sin x\sim\frac{x^3}{6}$）
  - 加减替换条件 warning 提示
  - $1^\infty$ 型极限公式
  - 数列极限常用结论（$\sqrt[n]{n}$、$q^n$、$\sqrt[n]{a_1^n+\cdots}$ 等）
  - 函数增长阶（$\ln x\ll x^p\ll a^x\ll x!\ll x^x$）

## 2026-12-02 追加：等价无穷小代换技巧（来自用户上传的课堂截图）

在同一极限过程，设 $\alpha\sim\alpha_1$、$\beta\sim\beta_1$：

1. 乘除可直接替换：$\lim\frac{\alpha}{\beta}=\lim\frac{\alpha_1}{\beta_1}$。
2. 加减有条件替换：
   - 若 $\lim\frac{\alpha_1}{\beta_1}=A\neq1$，则 $\alpha-\beta\sim\alpha_1-\beta_1$；
   - 若 $\lim\frac{\alpha_1}{\beta_1}=A\neq-1$，则 $\alpha+\beta\sim\alpha_1+\beta_1$。
3. 推导核心：$\frac{\alpha-\beta}{\alpha_1-\beta_1}=\frac{\beta}{\beta_1}\cdot\frac{\alpha/\beta-1}{\alpha_1/\beta_1-1}$，条件保证分母极限不为 0。
4. 做题技巧：相减看比值是否为 1、相加看是否为 -1；为临界值时低阶项抵消，需泰勒展开。反例 $\tan x-\sin x$（比值 1，结果为 $\frac{x^3}{2}$）；正例 $\sin x+\tan x\sim2x$、$\sin x-\tan2x\sim-x$。

已写入 `FunctionLimitsAndContinuity.md` 的「等价无穷小代换技巧（加减代换的条件）」小节。

## 2026-12-02 样式调整：分数统一用 \frac

- 将文中数学模式内的斜杠分数改为 LaTeX `\frac`（含嵌套分数）。
- 同步处理其他页面：`EquationsAndInequalities.md`、`Memory.md`（页号取整、多级页表）、`Scheduling.md`（平均带权周转时间）、`ServicesProvidedByTheTransportLayer.md`（cwnd 减半）、`TheBasicConceptOfCommunication.md`（信噪比 S/N）。
- `I/O`、`bit/s` 等单位或术语中的斜杠保持不变。

## 2026-12-02 追加：多项式之比极限（第二张课堂截图）

对照截图「方法 1 利用基本极限求极限」，原有页面已覆盖：$\frac{\sin x}{x}\to1$、$(1+x)^{1/x}\to e$、$(1+1/x)^x\to e$、$\frac{a^x-1}{x}\to\ln a$、$\sqrt[n]{n}\to1$、$\sqrt[n]{a}\to1$。

缺失项已补入：$x\to\infty$ 时多项式之比
- $n=m$：$\frac{a_n}{b_m}$；$n<m$：$0$；$n>m$：$\infty$（判断无穷符号需看首项系数与幂次奇偶）。
位置：`FunctionLimitsAndContinuity.md` 基本极限表之后，新增「多项式之比的极限」小节。

## 2026-12-02 追加：$1^\infty$ 型快速解法（第三张课堂截图）

截图结论：若 $\lim\alpha(x)=0$、$\lim\beta(x)=\infty$ 且 $\lim\alpha(x)\beta(x)=A$，则 $\lim(1+\alpha(x))^{\beta(x)}=e^A$。

已作为「快速解题形式」补入 `FunctionLimitsAndContinuity.md` 的「$1^\infty$ 型极限」小节，并加了一个例子 $\lim_{x\to0}(1+2x)^{3/x}=e^6$。

## 注意事项

- 公式全部使用 KaTeX 语法，表格中使用 `\lim\limits` 与 `\dfrac` 保证行内显示效果。
- 未执行构建验证；如 KaTeX 渲染异常可运行 `pnpm docs:build` 检查。
