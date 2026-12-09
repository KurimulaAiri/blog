---
title: 数列及其单调性
date: 2025-05-14
icon: calculator
order: 102
category:
  - 数学
  - 考研
  - 高数
tag:
  - 第一章
  - 零基础
---

## 数列的概念

对于每个 $n \in N_+$ ，如果按照某一法则，对应着一个确定的实数 $x_n$，这些实数 $x_n$ 按照下标 $n$ 从小到大排列的一个序列

$$
x_1, x_2, x_3, \cdots, x_n, \cdots
$$

这个序列称为数列，简记为 $\{x_n\}$

数列 $\{x_n\}$ 可看作自变量为正整数 $n$ 的函数

$$

x_n = f(n), n \in N_+

$$

当自变量 $n$ 取 $1, 2, 3, \cdots$ 一切正整数时，对应的函数值就排列成数列 $\{x_n\}$

## 等差数列

首项 $a_1$，公差 $d$ 的数列 $a_1,a_1+d,a_1+2d,\ldots,a_1+(n-1)d,\ldots$ 称为等差数列（$d=0$ 时是常数列）。

1. 通项公式 $a_n = a_1 + (n - 1)d$

2. 前 $n$ 项的和：$S_n = \frac{n}{2}\big(2a_1 + (n - 1)d\big) = na_1 + \frac{n(n - 1)}{2}d = \frac{n}{2}(a_1 + a_n)$

## 等比数列

首项为 $a_1$，公比为 $q$ 的数列 $a_1,a_1q,a_1q^2,\ldots,a_1q^{n-1},\ldots$ 称为等比数列（$a_1\neq0$；$q=0$ 时从第二项起均为 0，通常单独讨论）。
1. 通项公式 $a_n = a_1q^{n - 1}$

2. 前 $n$ 项和 $S_n = \begin{cases}na_1, &q = 1, \\ \\ \frac{a_1(1 - q^n)}{1 - q}, &q \neq 1, \\ \end{cases}$

::: details 证明

$$
\begin{cases}

&S_n = a_1 + a_1q + a_1q^2 + \cdots + a_1q^{n - 1} &\text{\textcircled{1}} \\

&qS_n = a_1q + a_1q^2 + a_1q^3 + \cdots + a_1q^n &\text{\textcircled{2}} \\

&S_n - qS_n = a_1 - a_1q^n &\text{由 \textcircled{1} - \textcircled{2} 得} \\

&S_n(1 - q) = a_1 - a_1q^n &\text{即} \\

&S_n = \frac{a_1(1 - q^n)}{1 - q} &\text{化简得}

\end{cases}
$$

:::

3. 常用 $1 + q + q^2 + \cdots + q^{n - 1} = \frac{1 - q^n}{1 - q}(q \neq 1)$ 

## 单调数列

若对所有正整数 $n$，有 $a_{n+1}\geq a_n$（或 $a_{n+1}\leq a_n$），则称数列 $\{a_n\}$ 为单调不减（或不增）数列。将 $\geq$（或 $\leq$）换成 $>$（或 $<$），则称为严格单调递增（或递减）数列。注意“递增”在部分教材中可指非严格递增，阅读题目时应注意是否要求严格。

## 单调有界准则

单调有界数列必收敛：单调递增且有上界的数列极限存在，单调递减且有下界的数列极限存在。

由此得到求==递推数列== $x_{n+1}=f(x_n)$ 极限的标准方法（两步走）：

1. **证收敛**：用数学归纳法、均值不等式等证明数列单调且有界，由单调有界准则断定 $\lim x_n$ 存在，记为 $a$；
2. **解不动点**：对递推式 $x_{n+1}=f(x_n)$ 两边取极限，得 $a=f(a)$，解方程求 $a$。若有多根，按数列的界（如各项 $\geq 1$、$>0$）取舍。

::: warning 前提不能少
第 2 步能做的==前提是极限已证存在==。若不先证收敛直接解 $a=f(a)$，逻辑不完整；有的递推数列（如 $x_{n+1}=1-x_n$，从 $x_1=1$ 出发得 $1,0,1,0,\cdots$）根本不收敛，硬解 $a=1-a$ 得到的 $a=\frac12$ 只是“若收敛则必为此值”。
:::

**例（利用单调有界准则求极限）** 设 $x_1>0$，$x_{n+1}=\dfrac12\left(x_n+\dfrac1{x_n}\right)$，$n=1,2,\cdots$，求 $\lim\limits_{n\to\infty}x_n$。

::: details 解答

**① 证有界。** 由 $x_1>0$，归纳可知一切 $x_n>0$。对 $n\geq 2$，由均值不等式

$$
x_{n+1}=\frac12\left(x_n+\frac1{x_n}\right)\geq \sqrt{x_n\cdot\frac1{x_n}}=1,
$$

即从第 $2$ 项起 $x_n\geq 1$（==有下界 $1$==）。

**② 证单调。** 当 $n\geq 2$ 时

$$
x_{n+1}-x_n=\frac{1}{2x_n}-\frac{x_n}{2}=\frac{1-x_n^2}{2x_n}\leq 0,
$$

故 $\{x_n\}$（从第 $2$ 项起）单调递减。也可用比值判别：$\dfrac{x_{n+1}}{x_n}=\dfrac12\left(1+\dfrac1{x_n^2}\right)\leq 1$。

单调递减且有下界，由单调有界准则知 $\lim\limits_{n\to\infty}x_n$ 存在，记为 $a$。

**③ 解不动点。** 对递推式两边取极限：

$$
a=\frac12\left(a+\frac1a\right)\ \Longrightarrow\ a=\frac1a\ \Longrightarrow\ a^2=1\ \Longrightarrow\ a=\pm1.
$$

由 $a\geq 1$ 舍去 $-1$，得 $\lim\limits_{n\to\infty}x_n=1$。
:::

::: tip 套路总结
这类 $x_{n+1}=\frac12\!\left(x_n+\frac{c}{x_n}\right)$ 递推（开平方迭代）几乎总是同一三步：==先归纳保号，再均值不等式定界，后作差（或作比）定单调==，最后解 $a=f(a)$ 并按界取舍。
:::

## 处理数列 $\{a_n\}$ 的一些需要考虑地方

1. $S_n$ 与 $a_n$ 的关系：$a_n=S_n-S_{n-1}\ (n\geq2)$，而 $a_1=S_1$。使用前 $n$ 项和求通项时，必须单独验证 $n=1$，不能默认上式在 $n=1$ 时成立（因为 $S_0$ 未必有定义）。

2. 变形手段 （可能和其他的存在可裂项的规则结合，例如：$\ln$）
  - 错位相消法（前面证明等比数列求和公式的证明）
  - 裂项相消法（将一项拆成多项如：$\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1}$）
  - 乘除相消法（假设题目中存在 $\frac{a_n}{a_{n-1}}=c$ 的关系，且各项非零，则 $a_n=\frac{a_n}{a_{n-1}}\cdot\frac{a_{n-1}}{a_{n-2}}\cdots\frac{a_2}{a_1}\cdot a_1$，从而推出通项）

**例：裂项求和。** 求 $S_n=\sum_{k=1}^n\frac1{k(k+1)}$。由 $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$，得
$$
S_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac1{n+1}\right)=1-\frac1{n+1}=\frac{n}{n+1}.
$$

**易错点**：相邻项相消后，只剩首尾边界项；写通项公式时要注意下标从 1 还是从 0 开始。