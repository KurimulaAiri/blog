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

## 无穷小的比较

同一极限过程中，$\alpha(x)\to0$、$\beta(x)\to0$，且 $\beta(x)\neq0$（去心邻域内）。比较二者就是**算商 $\dfrac{\alpha}{\beta}$ 的极限**：

| $\lim\dfrac{\alpha}{\beta}$ | 名称 | 记号 |
| :--- | :--- | :--- |
| $0$ | $\alpha$ 是 $\beta$ 的**高阶**无穷小（$\alpha$ 趋于 $0$ 更快） | $\alpha=o(\beta)$ |
| $\infty$ | $\alpha$ 是 $\beta$ 的**低阶**无穷小（$\alpha$ 趋于 $0$ 更慢） | $\beta=o(\alpha)$ |
| $c\neq0$ 且 $c\neq1$ | **同阶**无穷小（速度相同，比例不为 $1$） | $\alpha=O(\beta)$，$\beta=O(\alpha)$ |
| $1$ | **等价**无穷小 | $\alpha\sim\beta$ |
| 不存在（振荡） | 无法比较 | —— |

**k 阶无穷小**：若 $\lim\dfrac{\alpha}{\beta^k}=c\neq0$（$k>0$），称 $\alpha$ 是==关于 $\beta$ 的 $k$ 阶无穷小==，阶数越高趋于 $0$ 越快。例如 $x\to0$ 时：

- $1-\cos x$ 是 $x$ 的 **2 阶**无穷小（$\lim\frac{1-\cos x}{x^2}=\frac12\neq0$）；
- $x-\sin x$ 是 $x$ 的 **3 阶**无穷小（$\lim\frac{x-\sin x}{x^3}=\frac16$）；
- $1-\cos^\alpha x$ 仍是 **2 阶**（系数 $\frac\alpha2$，见下文幂次推广）。

::: note 几个记号的区别
- $\alpha=o(\beta)$：$\dfrac{\alpha}{\beta}\to0$，即「$\alpha$ 比 $\beta$ 高阶」；
- $\alpha=O(\beta)$：$\dfrac{\alpha}{\beta}$ 有界，只说明不更高阶；
- $\alpha\sim\beta$：$\dfrac{\alpha}{\beta}\to1$，等价是==同阶且比例恰为 $1$== 的特殊情形，所以「等价 $\subset$ 同阶」。
:::

**用比较看运算**（求极限时的「主部」思想）：

1. **相加取低阶**：$\alpha$ 是 2 阶、$\beta$ 是 3 阶，则 $\alpha+\beta\sim\alpha$——低阶项主导，高阶项可丢。
2. **相减可能升阶**：同阶的两项相减，主部抵消，阶数会升高，这就是==加减中直接等价替换失效==的根源（见下文「加减代换的条件」，如 $\tan x-\sin x$ 从 1 阶升到 3 阶）。
3. **乘除阶数相加**：$k$ 阶乘 $m$ 阶得 $k+m$ 阶。

::: tip 比较阶数的一般步骤
先看能不能直接算 $\lim\frac{\alpha}{\beta}$；算不动就各自用等价无穷小或泰勒展开到最低非零阶，再比首项的指数和系数。比较无穷小的本质就是==比「最低阶」==。
:::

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

## 幂次推广：等价式两边同时取幂

若在同一极限过程中 $\alpha(x)\sim\beta(x)$，且 $\alpha,\beta>0$（或指数为整数，底数不必为正），则对任意常数 $k$，

$$
\bigl[\alpha(x)\bigr]^k\sim\bigl[\beta(x)\bigr]^k.
$$

理由只有一行：$\dfrac{\alpha^k}{\beta^k}=\left(\dfrac{\alpha}{\beta}\right)^k\to1^k=1$。

**例**（图中式子）：$x\to0^+$ 时

$$
\ln^{\alpha}(1+2x)=\bigl[\ln(1+2x)\bigr]^\alpha\sim(2x)^\alpha=2^\alpha x^\alpha.
$$

注意==系数要一起乘方==：结果是 $2^\alpha x^\alpha$，不是 $2x^\alpha$，也不是 $x^\alpha$。

**常用连带结果**（$x\to0$，取底数为正的一侧）：

$$
(\sin x)^\alpha\sim x^\alpha,\qquad
(\tan x)^\alpha\sim x^\alpha,\qquad
(\arcsin x)^\alpha\sim x^\alpha,
$$

$$
\bigl[\ln(1+x)\bigr]^\alpha\sim x^\alpha,\qquad
(\mathrm e^x-1)^\alpha\sim x^\alpha,\qquad
(x-\sin x)^k\sim\frac{x^{3k}}{6^k}.
$$

::: warning 两个前提
1. **底数要为正**：实数次幂 $u^\alpha$ 要求 $u>0$。如 $\ln(1+2x)$ 只在 $x>0$ 时为正，$x\to0^-$ 一侧要改用 $|\ln(1+2x)|$ 或指数取整数；若 $k$ 为偶数，则对两侧都成立。
2. **仍只能用在乘除因子**：$(a-b)^k$ 这种「先加减小括号、再乘方」的结构，括号内不能直接换等价，需先做内部化简。
:::

::: note 文中已有的三种「幂次」结论，别混
| 形式 | 结果 | 说明 |
| :--- | :--- | :--- |
| $(1+x)^\alpha-1$ | $\sim\alpha x$ | 指数在==外层==，底数趋于 $1$ |
| $1-\cos^\alpha x$ | $\sim\dfrac{\alpha}{2}x^2$ | 先乘方再相减，阶由 $1-\cos x$ 决定 |
| $[\ln(1+2x)]^\alpha$ | $\sim 2^\alpha x^\alpha$ | 等价式两边==同时取幂==，本题 |
:::

## 幂次推广：$1-\cos^{\alpha}x$

$x\to0$、$\alpha$ 为常数时，

$$
1-\cos^{\alpha}x\sim\frac{\alpha}{2}x^2.
$$

**推导**：把 $\cos^\alpha x$ 看成 $(1+u)^\alpha$，其中 $u=\cos x-1\to0$。于是

$$
1-\cos^{\alpha}x=-\left[(1+u)^{\alpha}-1\right]\sim-\alpha u=\alpha(1-\cos x)\sim\frac{\alpha}{2}x^2.
$$

三步各用一次等价：$(1+u)^\alpha-1\sim\alpha u$ → $u=-(1-\cos x)$ → $1-\cos x\sim\dfrac{x^2}{2}$。$\alpha=1$ 就退化回 $1-\cos x\sim\dfrac{x^2}{2}$。

**常用特例**：

$$
1-\cos^2x\sim x^2,\qquad 1-\sqrt{\cos x}=1-\cos^{\frac12}x\sim\frac{x^2}{4},\qquad 1-\cos^3x\sim\frac32x^2.
$$

::: warning 别和 $(1-\cos x)^\alpha$ 混淆
$1-\cos^{\alpha}x$（先乘方再相减）的阶是 $2$，系数 $\dfrac\alpha2$；
$(1-\cos x)^\alpha$（先相减再乘方）的阶是 $2\alpha$，等价于 $\left(\dfrac{x^2}{2}\right)^\alpha$，两者完全不同。
:::

例：$\lim\limits_{x\to0}\dfrac{1-\cos^3x}{x^2}=\dfrac32$。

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
