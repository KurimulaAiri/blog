# 2026-12-04 补充极限四则运算法则

## 操作记录

- 文件：`src/art/learning/master/math/FurtherMathematics/FunctionLimitsAndContinuity.md`
- 在「极限概念速查」之后新增「极限的四则运算法则」：
  - $\lim(f\pm g)=\lim f\pm\lim g$
  - $\lim(fg)=\lim f\cdot\lim g$
  - $\lim\frac{f}{g}=\frac{\lim f}{\lim g}$（分母极限 $\neq0$）
- 补充适用条件：两个极限都必须是有限数；不存在或无穷大不能拆；商法则要求分母极限非零；常数可提出；数列极限同理。

## 追加：极限存在性的运算性质（同桌截图）

- 存在 ± 不存在 = 不存在
- 不存在 ± 不存在 = 不一定
- 存在（≠0）× 不存在 = **不存在**（截图把 ×÷ 并列为“不一定”，其中乘法一项不准确，已按严格结论修正）
- 存在（≠0）÷ 不存在 = 不一定（如 $1/(1/x)=x\to0$；$1/\sin(1/x)$ 无极限）
- 不存在 × 或 ÷ 不存在 = 不一定

已写入 `FunctionLimitsAndContinuity.md` 的「极限存在性的运算性质」小节，并给出反证理由。

## 注意事项

- 该法则来自课堂截图「方法 3 利用有理运算法则求极限」。
- 与后续未定式（$\infty-\infty$、$0\cdot\infty$、$\frac00$）处理区分：法则只在极限存在且有限时可直接拆。
