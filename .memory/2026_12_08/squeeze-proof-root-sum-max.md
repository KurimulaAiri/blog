# 根值和极限的夹逼证明补充

日期：2026-12-08

## 操作记录

用户提供手写图片，内容为夹逼不等式：

$$\sqrt[n]{a^n} \le \sqrt[n]{a_1^n+\cdots+a_m^n} \le \sqrt[n]{m\,a^n},\quad a=\max\{a_i\}$$

对应文章：`src/art/learning/master/math/FurtherMathematics/LimitMethods/BasicLimits.md` 中“数列极限常用结论”一节的根值和公式。

## 修改内容

在该公式后新增 `::: details 根值和极限的夹逼证明` 块：

- 下界：最大项 $a^n$；上界：$m$ 项均 $\le a^n$，和 $\le m\,a^n$
- 两端化简为 $a$ 与 $\sqrt[n]{m}\cdot a\to a$（因 $\sqrt[n]{m}\to1$）
- 夹逼得极限 $=\max\{a_i\}$
- 附 `::: tip 使用要点`：极限只由最大项决定，与项数 $m$ 无关

## 注意事项

- 文章位于 LimitMethods 目录（2026_12_07 已从 FunctionLimitsAndContinuity 拆分）
- 遵循项目规范使用 hint 容器（details/tip）与 `==高亮==` 语法，KaTeX 数学公式
