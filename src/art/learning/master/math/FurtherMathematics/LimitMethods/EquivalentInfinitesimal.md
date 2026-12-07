---
title: 等价无穷小代换
date: 2026-12-07
icon: arrows-left-right
order: 20
category:
  - 数学
  - 考研
  - 高数
tag:
  - 求极限方法
  - 第一章
---

乘除里的第一选择：把复杂因子换成与它等价的简单因子，一步降维。

## 常用等价（$x\to0$）

$$
\sin x\sim x,\quad \tan x\sim x,\quad \arcsin x\sim x,\quad \arctan x\sim x,\quad 1-\cos x\sim\frac{x^2}{2},
$$

$$
\ln(1+x)\sim x,\quad \mathrm{e}^x-1\sim x,\quad a^x-1\sim x\ln a,\quad (1+x)^\alpha-1\sim\alpha x,
$$

$$
x-\sin x\sim\frac{x^3}{6},\quad \tan x-x\sim\frac{x^3}{3},\quad \arcsin x-x\sim\frac{x^3}{6},\quad x-\arctan x\sim\frac{x^3}{3},
$$

$$
x-\ln(1+x)\sim\frac{x^2}{2},\quad \mathrm{e}^x-1-x\sim\frac{x^2}{2}.
$$

::: tip 这些等价从哪来
全部是泰勒展开取首项：$\sin x=x+o(x)$ 给出 $\sin x\sim x$；
$x-\sin x=\dfrac{x^3}{6}+o(x^3)$ 给出 $x-\sin x\sim\dfrac{x^3}{6}$。
所以「等价代换失效」的地方，换成[泰勒公式](./TaylorFormula.md)就一定能做。
:::

## 推广（幂指型）

把 $(1+x)^\alpha-1\sim\alpha x$ 中的 $x$ 换成无穷小 $\alpha(x)$、指数换成 $\beta(x)$，若

$$
\alpha(x)\to0,\qquad \alpha(x)\beta(x)\to0,
$$

则

$$
(1+\alpha(x))^{\beta(x)}-1\sim\alpha(x)\beta(x).
$$

推导：

$$
(1+\alpha)^\beta-1=\mathrm{e}^{\beta\ln(1+\alpha)}-1.
$$

由 $\alpha\to0$ 得 $\ln(1+\alpha)\sim\alpha$，又 $\alpha\beta\to0$ 保证指数 $\beta\ln(1+\alpha)\to0$，故由 $\mathrm{e}^u-1\sim u$ 得

$$
\mathrm{e}^{\beta\ln(1+\alpha)}-1\sim\beta\ln(1+\alpha)\sim\alpha\beta.
$$

注意条件是 $\alpha\beta\to0$，不是 $\alpha\beta$ 有极限即可；若 $\alpha\beta\to A\neq0$，则不能再用 $\mathrm{e}^u-1\sim u$。

例：$\lim\limits_{x\to0}\dfrac{(1+x^2)^{\frac1x}-1}{x}$。取 $\alpha=x^2\to0$、$\beta=\frac1x$，有 $\alpha\beta=x\to0$，故分子 $\sim x$，原极限 $=1$。

::: warning 替换条件
等价无穷小替换只对==乘除因子==成立；在加减中直接替换可能丢掉高阶项导致结果错误，此时应改用泰勒展开到足够阶数，或确认替换后各项不会相互抵消。
:::

## 加减代换的条件

在同一极限过程中，设 $\alpha\sim\alpha_1$，$\beta\sim\beta_1$。

**1. 乘除关系可以直接替换**

$$
\lim\frac{\alpha}{\beta}
=\lim\frac{\alpha_1}{\beta}
=\lim\frac{\alpha}{\beta_1}
=\lim\frac{\alpha_1}{\beta_1}.
$$

**2. 加减关系在满足条件时可以替换**

- 若 $\lim\dfrac{\alpha_1}{\beta_1}=A\neq1$，则 $\alpha-\beta\sim\alpha_1-\beta_1$；
- 若 $\lim\dfrac{\alpha_1}{\beta_1}=A\neq-1$，则 $\alpha+\beta\sim\alpha_1+\beta_1$。

推导（以差为例）：

$$
\frac{\alpha-\beta}{\alpha_1-\beta_1}
=\frac{\beta}{\beta_1}\cdot
\frac{\frac{\alpha}{\beta}-1}{\frac{\alpha_1}{\beta_1}-1},
$$

当 $\alpha\sim\alpha_1$、$\beta\sim\beta_1$ 且 $A\neq1$ 时，上式极限为 $1\cdot\dfrac{A-1}{A-1}=1$，故 $\alpha-\beta\sim\alpha_1-\beta_1$；和的情形只需把条件换成 $A\neq-1$。

**3. 做题判断方法**

- 先看两项等价主部之比：相减时是否为 $1$、相加时是否为 $-1$。等于临界值时低阶项正好抵消，不能直接替换，必须用泰勒展开到更高阶。
- 常见反例：$\tan x-\sin x$ 中 $\tan x\sim x$、$\sin x\sim x$，比值 $1$，直接替换会得到 $0$；应化为
  $$
  \tan x-\sin x=\tan x\,(1-\cos x)\sim x\cdot\frac{x^2}{2}=\frac{x^3}{2}.
  $$
- 条件满足的例子：$\sin x+\tan x\sim x+x=2x$（比值 $1\neq-1$）；$\sin x-\tan 2x\sim x-2x=-x$（比值 $\frac12\neq1$）。

::: note 一句话总结
乘除随便换；加减先看主部比，比值不是 $1$（相减）、$-1$（相加）才能换，卡在临界值就上泰勒。
:::
