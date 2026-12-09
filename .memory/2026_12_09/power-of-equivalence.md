# 等价式两边同时取幂（含系数乘方）

日期：2026-12-09

## 操作记录

用户上传手写：$\ln^\alpha(1+2x)\sim(2x)^\alpha=2^\alpha x^\alpha$，要求补充该等价并查文中是否有类似项。

已确认文中原有两类「幂次」结论：
- $(1+x)^\alpha-1\sim\alpha x$（指数在外层，底数→1）
- $1-\cos^\alpha x\sim\frac\alpha2x^2$（先乘方再相减）
但没有「等价式两边同时取幂」这条，已补充。

## 新增内容

`01-FunctionsAndLimits/LimitMethods/EquivalentInfinitesimal.md`，在「常用等价」与「1-cos^α」之间新增「## 幂次推广：等价式两边同时取幂」：

- 规则：$\alpha\sim\beta$ 且 $\alpha,\beta>0$（或整数幂）⇒ $\alpha^k\sim\beta^k$，证明 $\left(\frac{\alpha}{\beta}\right)^k\to1$
- 例：$\ln^\alpha(1+2x)\sim(2x)^\alpha=2^\alpha x^\alpha$，强调**系数一起乘方**（不是 $2x^\alpha$）
- 连带：$(\sin x)^\alpha\sim x^\alpha$、$(x-\sin x)^k\sim x^{3k}/6^k$ 等
- warning：底数须为正（实数幂）、只能用于乘除因子
- note 三行表对比三种幂次结论，避免混淆

## 注意

- 文中 1-cos^α 与本次结论形式相近但对象不同，已用表格区分
- 文章已随 2026-12-09 重构移动到 `01-FunctionsAndLimits/LimitMethods/`
