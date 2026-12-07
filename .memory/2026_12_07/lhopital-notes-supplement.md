# 2026-12-07 补充：洛必达「适用类型 + 解题思路」+ 单向性强调

## 来源

课堂截图（方法4 页面的蓝字注 + 红笔批注）：
- 注 1) 适用类型：$\frac00$、$\frac\infty\infty$、$0\cdot\infty$、$\infty-\infty$、$1^\infty$、$0^0$、$\infty^0$
- 注 2) 解题思路：$\frac{0}{0},\frac\infty\infty \Leftarrow \begin{cases}1^\infty\\\infty^0\\0^0\end{cases} \Leftarrow 0\cdot\infty \Leftarrow \infty-\infty$（转化链）
- 红笔在条件 3 上打 ✗、圈"存在"：强调条件 3 是**单向**的

## 已写入 LHopitalsRule.md

1. 原「用法与变形」表格重构为两节：
   - **适用类型：七种未定式**（全部列出）
   - **解题思路：转化链**（$\Longleftarrow$ 链条公式 + 转化手段表）
   - 补充实操细节：$0\cdot\infty$ 挪因子时「简单的放分母」决定化成 $\frac00$ 还是 $\frac\infty\infty$，方向选错会把简单题做复杂；$1^\infty$ 优先用专用公式 $\mathrm e^{\lim\alpha\beta}$（链到 BasicLimits 页）
2. 新增 `::: important 条件 3 的「存在」是单向的`：洛必达是单行道，
   $\lim f'/g'$ 存在 ⇒ $\lim f/g$ 存在；反之不成立。算不出来 ≠ 极限不存在，想证不存在要另找证明。

## 坑记录：第 4 次空产物

14:05 用 Edit 改 LHopitalsRule.md 两处 → 产物立刻 35 字节 →
`cp LHopitalsRule.md .l.tmp && mv .l.tmp LHopitalsRule.md` 修复 → 153471 字节恢复。

**统计：今天 4 次编辑该仓库 md，Edit 直接写 3 次全部中招（09:34 那次侥幸、11:50、14:05），Write 新建 1 次未中招。**
以后对该仓库任何 md 的 Edit/Write 之后，固定动作：查 `.temp/pages/.../*.html.vue` 大小，几十字节就 cp+mv。

## 验证

- 产物 153471 字节，含「转化链」×2 命中
- headless DOM：七种未定式 / 转化链 / 单向性 / 殊途同归 全部 YES，`class="katex-error"` = 0

## 14:10 修正：转化链方向与分层（用户指出）

初版公式写成 `∞−∞ ⇐ 0·∞ ⇐ {1^∞,∞^0,0^0} ⟹ 商式`，方向和分组都歪了。
用户指正：**转换关系一层包含一层**。已改为：

$$\begin{cases}1^\infty\\\infty^0\\0^0\end{cases}\Longrightarrow 0\cdot\infty \Longrightarrow \begin{cases}0/0\\\infty/\infty\end{cases} \Longleftarrow \infty-\infty$$

- 第 1 层（幂指型）取对数 → 第 2 层（0·∞）挪因子 → 商式层（洛必达只认这层）
- ∞−∞ 是**支线**：通分后直接落商式层，不经过 0·∞
- 正文改成"从最外层往里剥"的分层清单

第 5 次空产物：14:10 Edit 后产物 35 字节，cp+mv 修复 → 158882 字节。渲染验证 katex-error=0。

## 16:13 补充：泰勒通项形式（方法5 截图）

课堂截图「方法5 利用泰勒公式求极限」：定理 + 5 条常用泰勒公式的**通项形式**（含 n、余项阶数）。

已写入 `TaylorFormula.md`（麦克劳林表格之后新增「通项形式（展到第 n 项）」小节）：
- 5 条通项式：e^x、sin x（余项 o(x^{2n-1})）、cos x（o(x^{2n})）、ln(1+x)、(1+x)^α（下降连乘系数）
- 5 行「节奏」表：幂次规律 / 符号规律 / 余项
- 两条附注：α 为正整数时系数 = C(m,n)、n>m 恰好终止（二项式定理）；sin/cos 余项阶数为何是 2n-1 / 2n（奇偶性）

第 6 次空产物：16:13 Edit 后 35 字节，cp+mv → 213436 字节，katex-error=0。
今天累计：Edit/Write 写该仓库 md 后必查产物，Edit 中招率 100%（5/5，仅 09:34 首次侥幸）。
