---
title: 求极限方法
date: 2026-12-07
index: false
icon: square-root-variable
order: 110
category:
  - 数学
  - 考研
  - 高数
tag:
  - 求极限方法
dir:
  link: true
  index: true
---

求极限的四种常规武器，加上「$n$ 项和式」专用的定积分定义法，按「先化简、再算、算不动就换」的顺序用。

## 方法总览

| 方法 | 适用特征 | 页面 |
| :--- | :--- | :--- |
| 基本极限 + 四则运算 | 能直接代入或拆成已知极限的乘积、商 | [基本极限与常用结论](./BasicLimits.md) |
| 等价无穷小代换 | 乘除因子，或加减但主部不抵消 | [等价无穷小代换](./EquivalentInfinitesimal.md) |
| 洛必达法则 | $\dfrac00$、$\dfrac\infty\infty$ 型，求导后明显变简单 | [洛必达法则](./LHopitalsRule.md) |
| 泰勒公式 | 分母是 $x^k$，分子含 $\sin x$、$\mathrm e^x$、$\ln(1+x)$ 等好展开项 | [泰勒公式](./TaylorFormula.md) |
| 定积分定义 | $n$ 项连加，能写成 $\frac1n\sum f\!\left(\frac in\right)$ | [定积分定义求极限](./DefiniteIntegralDefinition.md) |

## 选择顺序

1. **先看型**：能直接代入就代入；不是未定式（$\dfrac{0}{\infty}$、$\dfrac{\infty}{0}$、$\infty+\infty$ 等）直接得结果。
2. **能拆就拆**：极限非零的因子先求出来（见 [函数极限和连续](../FunctionLimitsAndContinuity.md) 的「非零因子可先求极限」）。
3. **乘除优先等价代换**，一步化简；加减要看主部是否抵消。
4. **$\dfrac00$ 型二选一**：好求导走洛必达，好展开走泰勒。分母是 $x^k$ 时泰勒通常更快。
5. **$1^\infty$ 型**套 $\mathrm e^{\lim \alpha\beta}$，别绕洛必达。
6. **数列的 $n$ 项连加**：看分母「变化部分 / 主体部分」之比是否一致趋于 $0$——趋于 $0$ 走夹逼，不趋于 $0$ 就凑 $\frac1n\sum f\!\left(\frac in\right)$ 转定积分（判据见 [定积分定义求极限](./DefiniteIntegralDefinition.md)）。

::: tip 一句话分工
等价无穷小是泰勒的「首项」，洛必达是「求导代替求值」，泰勒是「展开代替求值」。
加减抵消了、洛必达越导越乱时，就是该上泰勒的信号。
:::

## 本目录页面

<Catalog />
