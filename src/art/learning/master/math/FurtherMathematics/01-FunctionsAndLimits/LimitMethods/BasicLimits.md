---
title: 基本极限与常用结论
date: 2026-12-07
icon: chart-line
order: 10
category:
  - 数学
  - 考研
  - 高数
tag:
  - 求极限方法
  - 第一章
---

这些是「地基」：能用它们算的，不要动洛必达。

## 两个重要极限

$$
\lim_{x\to0}\frac{\sin x}{x}=1,\qquad
\lim_{x\to\infty}\left(1+\frac1x\right)^x=\lim_{x\to0}(1+x)^{\frac1x}=\mathrm{e}.
$$

第一个是 $0/0$ 型但**不能**用洛必达证明（求 $\sin$ 的导数时就用到了它，属于循环论证），考研里可以直接引用。

## 基本极限（$x\to0$）

| 极限 | 结果 |
| :--- | :--- |
| $\lim\limits_{x\to0}\dfrac{\sin x}{x}$ | $1$ |
| $\lim\limits_{x\to0}\dfrac{\tan x}{x}$ | $1$ |
| $\lim\limits_{x\to0}\dfrac{\arcsin x}{x}$ | $1$ |
| $\lim\limits_{x\to0}\dfrac{\arctan x}{x}$ | $1$ |
| $\lim\limits_{x\to0}\dfrac{1-\cos x}{x^2}$ | $\dfrac12$ |
| $\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}$ | $1$ |
| $\lim\limits_{x\to0}\dfrac{\mathrm{e}^x-1}{x}$ | $1$ |
| $\lim\limits_{x\to0}\dfrac{a^x-1}{x}$ | $\ln a\ (a>0,a\neq1)$ |
| $\lim\limits_{x\to0}\dfrac{(1+x)^\alpha-1}{x}$ | $\alpha$ |
| $\lim\limits_{x\to0}\dfrac{x-\sin x}{x^3}$ | $\dfrac16$ |
| $\lim\limits_{x\to0}\dfrac{\tan x-x}{x^3}$ | $\dfrac13$ |
| $\lim\limits_{x\to0}\dfrac{\arcsin x-x}{x^3}$ | $\dfrac16$ |
| $\lim\limits_{x\to0}\dfrac{x-\arctan x}{x^3}$ | $\dfrac13$ |
| $\lim\limits_{x\to0}\dfrac{x-\ln(1+x)}{x^2}$ | $\dfrac12$ |
| $\lim\limits_{x\to0}\dfrac{\mathrm{e}^x-1-x}{x^2}$ | $\dfrac12$ |
| $\lim\limits_{x\to0}\dfrac{\ln\cos x}{x^2}$ | $-\dfrac12$ |

## 多项式之比的极限（$x\to\infty$）

设 $a_n\neq0$、$b_m\neq0$，则

$$
\lim_{x\to\infty}\frac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_1x+b_0}
=\begin{cases}
\dfrac{a_n}{b_m}, & n=m,\\[6pt]
0, & n<m,\\[6pt]
\infty, & n>m.
\end{cases}
$$

记忆方法：比较分子、分母的最高次幂——同次取首项系数之比，分母次数高则极限为 $0$，分子次数高则为无穷大（若要写成 $+\infty$ 或 $-\infty$，需再看首项系数符号与最高次幂的奇偶性）。

## $1^\infty$ 型极限

若 $\lim f(x)=1$、$\lim g(x)=\infty$，且 $\lim g(x)\bigl[f(x)-1\bigr]$ 存在，则

$$
\lim f(x)^{g(x)}=\mathrm{e}^{\lim g(x)[f(x)-1]}.
$$

**快速解题形式**：若 $\lim\alpha(x)=0$、$\lim\beta(x)=\infty$，且 $\lim\alpha(x)\beta(x)=A$，则

$$
\lim\bigl(1+\alpha(x)\bigr)^{\beta(x)}=\mathrm{e}^{A}.
$$

它就是把底数写成 $f=1+\alpha$ 后的上式：$g(f-1)=\beta\alpha$。做题时直接令底数为“$1+$ 无穷小”，用指数乘这个无穷小求极限，再把结果放到 $\mathrm{e}$ 的指数上。

例：$\lim\limits_{x\to0}(1+2x)^{\frac{3}{x}}$，这里 $\alpha=2x\to0$、$\beta=\frac{3}{x}\to\infty$，且 $\alpha\beta=6$，故原式 $=\mathrm{e}^{6}$。

## 数列极限常用结论

$$
\lim_{n\to\infty}\sqrt[n]{n}=1,\quad \lim_{n\to\infty}\sqrt[n]{a}=1\ (a>0),\quad \lim_{n\to\infty}q^n=0\ (|q|<1),
$$

$$
\lim_{n\to\infty}\frac{n^k}{a^n}=0\ (a>1),\quad \lim_{n\to\infty}\left(1+\frac1n\right)^n=\mathrm{e},\quad \lim_{n\to\infty}\left(1-\frac1n\right)^n=\mathrm{e}^{-1},
$$

$$
\lim_{n\to\infty}\sqrt[n]{a_1^n+a_2^n+\cdots+a_m^n}=\max\{a_1,a_2,\cdots,a_m\}\quad(a_i>0).
$$

::: details 根值和极限的夹逼证明

记 $a=\max\{a_1,a_2,\cdots,a_m\}$，则每一项都满足 $a_i^n\le a^n$，且最大项本身给出下界，于是

$$
\sqrt[n]{a^n}\ \le\ \sqrt[n]{a_1^n+a_2^n+\cdots+a_m^n}\ \le\ \sqrt[n]{m\,a^n}.
$$

两端分别化简：

$$
\sqrt[n]{a^n}=a,\qquad \sqrt[n]{m\,a^n}=\sqrt[n]{m}\cdot a\ \xrightarrow[n\to\infty]{}\ a,
$$

因为 $\lim\limits_{n\to\infty}\sqrt[n]{m}=1$（$m$ 为固定常数）。由夹逼准则即得

$$
\lim_{n\to\infty}\sqrt[n]{a_1^n+a_2^n+\cdots+a_m^n}=a=\max\{a_1,a_2,\cdots,a_m\}.
$$

::: tip 使用要点
$n$ 次方会把最大项“放大”到压倒其余各项，所以根值和的极限只由==最大项==决定，与项数 $m$ 无关。做题时先找最大底数，直接写出答案。
:::

## 函数增长阶（$x\to+\infty$）

$$
\ln x\ll x^p\ (p>0)\ll a^x\ (a>1)\ll x!\ll x^x,
$$

即

$$
\lim_{x\to+\infty}\frac{\ln x}{x^p}=0,\qquad \lim_{x\to+\infty}\frac{x^p}{a^x}=0\ (a>1).
$$

增长阶就是「谁吃谁」：分母增长更快则极限为 $0$，分子更快则发散。做 $\dfrac\infty\infty$ 型时先比阶，往往不用动洛必达。
