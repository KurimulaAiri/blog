---
title: 定积分定义求极限
date: 2026-12-09
icon: integral
order: 50
category:
  - 数学
  - 考研
  - 高数
tag:
  - 求极限方法
  - 第一章
---

## 方法来源

定积分就是黎曼和的极限（最一般的定义）：把 $[a,b]$ 任意分成 $n$ 份，第 $i$ 份长 $\Delta x_i$，在第 $i$ 份上任取一点 $\xi_i$，记 $\lambda=\max\limits_{1\le i\le n}\Delta x_i$，则

$$
\int_a^b f(x)\,\mathrm dx=\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i)\,\Delta x_i,
$$

前提是 $f$ 在 $[a,b]$ 上可积。注意==极限变量是 $\lambda$（最大子区间长度），不是 $n$==；$\xi_i$ 在第 $i$ 份上怎么取都行，和式的极限都一样。

实际做题时取最简单的分法——等分、右端点 $\xi_i=a+\frac{b-a}{n}i$，就得到下面的实用形式。若 $f$ 在 $[0,1]$ 上可积，则

$$
\int_0^1 f(x)\,\mathrm dx=\lim_{n\to\infty}\frac1n\sum_{i=1}^{n}f\!\left(\frac{i}{n}\right).
$$

于是「求 $n$ 项和式的极限」可以反过来变成「求一个定积分」。一般区间 $[a,b]$ 上同理：

$$
\lim_{n\to\infty}\frac{b-a}{n}\sum_{i=1}^{n}f\!\left(a+\frac{b-a}{n}i\right)=\int_a^b f(x)\,\mathrm dx.
$$

## 识别特征

把和式写成 $\dfrac1n\displaystyle\sum_{i=1}^{n}f\!\left(\dfrac{i}{n}\right)$ 的==标准形==，看三点：

1. 提出 $\dfrac1n$（或 $\dfrac{b-a}{n}$）后，剩下的部分必须是 $\dfrac in$ 的函数；
2. $\dfrac in$ 就是积分变量 $x$，求和下标 $i$ 从 $1$ 到 $n$，积分区间通常是 $[0,1]$；
3. 变量替换 $u=1+x$ 之类的换元，等价于换积分区间，不必额外算。

题面出现 $\dfrac{1}{n+1}+\dfrac{1}{n+2}+\cdots+\dfrac{1}{n+n}$、$\dfrac{n}{n^2+1^2}+\cdots$、$\sqrt{1+\frac1n}\cdots$ 这类「分母含 $n+i$ 或含 $i^2/n^2$」的连加，基本都是这一招。

## 夹逼还是定积分：判断标准

两类和式长得很像，判别的关键是看**分母里的「主体部分」和「变化部分」之比**：把第 $i$ 项写成

$$
a_i=\text{主体}_i\left(1+\varepsilon_i\right),
$$

令 $\rho_n=\max\limits_{1\le i\le n}|\varepsilon_i|$（变化部分相对主体的最大占比）。

| $\rho_n$ 的走向 | 含义 | 做法 |
| :--- | :--- | :--- |
| $\rho_n\to0$ | 每一项都能用「主体」代替，累积误差 $\leq\rho_n\sum\lvert\text{主体}_i\rvert\to0$ | **夹逼**：上下界都用主体之和锁死 |
| $\rho_n\not\to0$ | 变化部分与主体==同阶==，换掉就改变了极限 | **定积分定义**：把 $i/n$ 整体当 $x$ |

::: note 两个经典对照
**① 变化可忽略 → 夹逼。** $\lim\limits_{n\to\infty}\left(\dfrac{1}{n+1}+\dfrac{2}{n^2+2}+\cdots+\dfrac{n}{n^2+n}\right)$ 的通项 $\dfrac{i}{n^2+i}=\dfrac{i}{n^2}\cdot\dfrac{1}{1+\frac in}$，主体 $\dfrac{i}{n^2}$，$\varepsilon_i=-\dfrac{i}{n^2+i}$，故 $\rho_n\leq\dfrac1n\to0$。用主体夹逼：

$$
\frac{1}{n^2+n}\sum_{i=1}^n i\ \leq\ \sum_{i=1}^n\frac{i}{n^2+i}\ \leq\ \frac{1}{n^2}\sum_{i=1}^n i,
$$

两端 $=\dfrac12$ 与 $\dfrac{n+1}{2n}\to\dfrac12$，故极限为 $\dfrac12$。

**② 变化与主体同阶 → 定积分。** $\lim\limits_{n\to\infty}\left(\dfrac{1}{n+1}+\cdots+\dfrac{1}{n+n}\right)$ 的通项 $\dfrac{1}{n+i}=\dfrac1n\cdot\dfrac{1}{1+\frac in}$，主体 $\dfrac1n$，但 $\varepsilon_i=-\dfrac{i}{n+i}$，$\rho_n\to\dfrac12\not\to0$。若硬把每项当成 $\dfrac1n$，得 $n\cdot\dfrac1n=1$，与真值 $\ln2$ 不符——说明必须转定积分。
:::

::: tip 三条速判信号
1. 分母里 $i$ 只以 $\dfrac in$ 的**整体**出现（能提出统一的 $\dfrac1n$）→ 定积分；
2. 各项分母相差只是 $O(1)$ 级别的相对小量（如 $n^2+i$ 对 $n^2$）→ 夹逼；
3. 夹逼放缩后上下界**不相等**（如 $\dfrac12$ 与 $1$）→ 放缩太粗，改走定积分；
   若夹逼上下界相同 → 夹逼本身就是最简单解法，不必算积分。
:::

## 例题

**例** 求 $\lim\limits_{n\to\infty}\left(\dfrac{1}{n+1}+\dfrac{1}{n+2}+\cdots+\dfrac{1}{n+n}\right)$。

::: details 解答

**① 提取 $\frac1n$ 凑标准形。** 通项分母提出 $n$：

$$
\frac{1}{n+i}=\frac1n\cdot\frac{1}{1+\frac in},
$$

故原式

$$
=\lim_{n\to\infty}\frac1n\sum_{i=1}^{n}\frac{1}{1+\frac in}.
$$

**② 认出被积函数与区间。** 令 $x=\dfrac in$，则 $f(x)=\dfrac{1}{1+x}$，$x\in[0,1]$，于是

$$
=\int_0^1\frac{\mathrm dx}{1+x}=\ln(1+x)\Big|_0^1=\ln 2.
$$

:::

::: warning 光靠夹逼不够
对这题直接放缩，每项都夹在 $\dfrac{1}{2n}$ 与 $\dfrac1n$ 之间，得

$$
\frac n{2n}=\frac12\ \leq\ \sum_{i=1}^n\frac1{n+i}\ \leq\ \frac n{n+1},
$$

上下界一个趋于 $\frac12$、一个趋于 $1$，==夹不出结果==。这类题的关键是「和式能配成 $\frac1n\sum f(\frac in)$」，而不是硬夹。
:::

::: tip 补充：用对数不等式也能夹出 $\ln 2$
由 $\dfrac{1}{1+x}<\ln\left(1+\dfrac1x\right)<\dfrac1x\ (x>0)$，对 $x=n+i\ (i=0,1,\cdots,n-1)$ 求和，中间项裂项相消

$$
\sum_{i=0}^{n-1}\ln\frac{n+i+1}{n+i}=\ln\frac{2n}{n}=\ln 2,
$$

两端分别为 $\sum\limits_{i=1}^{n}\dfrac{1}{n+i}$ 与 $\sum\limits_{i=0}^{n-1}\dfrac1{n+i}$，于是

$$
\ln 2-\frac{1}{2n}<\sum_{i=1}^{n}\frac1{n+i}<\ln 2,
$$

夹逼同样得 $\ln 2$。两条路殊途同归，定积分定义更直接，裂项夹逼则体现「$\ln$ 放缩」的威力。
:::

## 易错点

- **少乘区间长度**：$[a,b]$ 上要乘 $\dfrac{b-a}{n}$，只有 $[0,1]$ 时才是 $\dfrac1n$。
- **形式不标准时先整理**：分母同除 $n$、根号内提出 $n^2$，把 $\dfrac in$ 显式露出来。
- **起点无关紧要**：$i$ 从 $0$ 还是从 $1$ 开始，只差有限几项，$n\to\infty$ 时不影响极限，但要保证每一项都写成 $\dfrac{i}{n}$ 的同一种函数形式。
- **先确认可积**：$f$ 在区间上连续（或只有有限个间断点、有界）时定积分存在，才能用定义求极限。
