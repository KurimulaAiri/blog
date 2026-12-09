# 单调有界准则求递推数列极限方法补充

日期：2026-12-08

## 操作记录

用户提供手写板书图片（方法 7：利用单调有界准则求极限，例 43：$x_1>0,\ x_{n+1}=\frac12(x_n+\frac1{x_n})$），要求将方法加入对应文章。

对应文章：`src/art/learning/master/math/FurtherMathematics/SequencesAndTheirMonotonicity.md`（此前全文未出现“单调有界准则”，在“单调数列”与“处理数列的考虑地方”两节之间新增内容）。

## 新增内容

- **单调有界准则**陈述 + 递推数列两步法：①证收敛（单调+有界）②解不动点 $a=f(a)$ 并按界取舍
- **warning 提示**：直接解 $a=f(a)$ 的前提是已证收敛；$x_{n+1}=1-x_n$ 振荡不收敛，$a=\frac12$ 仅是“若收敛则必为”
- **details 完整解答**（例 43）：归纳保号 → 均值不等式得 $x_n\ge1(n\ge2)$ → 作差 $\frac{1-x_n^2}{2x_n}\le0$ 得单调减（附比值法）→ 夹逼取极限解 $a^2=1$，由 $a\ge1$ 舍 $-1$ 得 $a=1$
- **tip 套路总结**：开平方迭代三步固定套路

## 注意事项

- LimitMethods 目录（README/BasicLimits 等）只覆盖函数极限四板斧，不含数列递推方法；数列类结论放 SequencesAndTheirMonotonicity.md 更合适
- 遵循项目规范：hint 容器（details/warning/tip）、`==高亮==`、KaTeX
