# 2026-12-03 补充幂指型等价无穷小结论

## 操作记录

- 文件：`src/art/learning/master/math/FurtherMathematics/FunctionLimitsAndContinuity.md`
- 在「等价无穷小（$x\to0$）」小节末尾新增「推广（幂指型）」：

$$
\alpha(x)\to0,\ \alpha(x)\beta(x)\to0\ \Longrightarrow\ (1+\alpha(x))^{\beta(x)}-1\sim\alpha(x)\beta(x)
$$

- 给出了推导：$(1+\alpha)^\beta-1=e^{\beta\ln(1+\alpha)}-1$，$\ln(1+\alpha)\sim\alpha$，$e^u-1\sim u$。
- 强调条件必须是 $\alpha\beta\to0$，而非仅“极限存在”。
- 例题：$\lim_{x\to0}\frac{(1+x^2)^{1/x}-1}{x}=1$。

## 注意事项

- 该结论来自课堂截图【注】的推广，前提是 $\alpha\to0$ 且 $\alpha\beta\to0$，不要与 $1^\infty$ 型求极限公式混淆：后者用于求 $(1+\alpha)^\beta$ 的极限，前者用于把 $(1+\alpha)^\beta-1$ 替换成 $\alpha\beta$。
