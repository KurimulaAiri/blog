---
title: 泰勒公式
date: 2026-12-07
icon: superscript
order: 40
category:
  - 数学
  - 考研
  - 高数
tag:
  - 求极限方法
  - 第一章
---

## 两种余项

**带佩亚诺余项**（求极限专用）：若 $f$ 在 $x_0$ 处有 $n$ 阶导数，则

$$
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\bigl((x-x_0)^n\bigr).
$$

余项只是一个 $o$，不关心具体是多少，只声明「比 $n$ 阶更高」，所以特别适合**比较阶数、算极限**。

**带拉格朗日余项**（证明题常用）：若 $f$ 在含 $x_0$ 的区间内有 $n+1$ 阶导数，则

$$
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1},
$$

其中 $\xi$ 介于 $x_0$ 与 $x$ 之间。考研里证明不等式、估计误差用它。

## 常用麦克劳林展开（$x\to0$）

| 函数 | 展开 |
| :--- | :--- |
| $\mathrm e^x$ | $1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+o(x^3)$ |
| $\sin x$ | $x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}+o(x^5)$ |
| $\cos x$ | $1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}+o(x^4)$ |
| $\ln(1+x)$ | $x-\dfrac{x^2}{2}+\dfrac{x^3}{3}+o(x^3)$ |
| $(1+x)^\alpha$ | $1+\alpha x+\dfrac{\alpha(\alpha-1)}{2}x^2+o(x^2)$ |
| $\tan x$ | $x+\dfrac{x^3}{3}+o(x^3)$ |
| $\arcsin x$ | $x+\dfrac{x^3}{6}+o(x^3)$ |
| $\arctan x$ | $x-\dfrac{x^3}{3}+o(x^3)$ |
| $\dfrac{1}{1-x}$ | $1+x+x^2+o(x^2)$ |

::: tip 阶数可以按需往后延
表里停在这一阶是因为**做题够用**。若分母是 $x^5$，就把 $\sin x$ 展到 $x^5$、$\cos x$ 展到 $x^4$ —— 需要几阶展到几阶。
:::

## 通项形式（展到第 $n$ 项）

做题时不总是停在固定阶数 —— 把通项记熟，需要几阶写几阶。注意每一条的**余项**（板书用红笔勾出的就是它）：不带 $o(x^n)$ 的展开不是完整等式，比较阶数全靠它。

$$
\mathrm e^x=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+o(x^n)
$$

$$
\sin x=x-\frac{x^3}{3!}+\cdots+\frac{(-1)^{n-1}x^{2n-1}}{(2n-1)!}+o\bigl(x^{2n-1}\bigr)
$$

$$
\cos x=1-\frac{x^2}{2!}+\cdots+\frac{(-1)^{n}x^{2n}}{(2n)!}+o\bigl(x^{2n}\bigr)
$$

$$
\ln(1+x)=x-\frac{x^2}{2}+\cdots+\frac{(-1)^{n-1}x^{n}}{n}+o(x^n)
$$

$$
(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots+\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n+o(x^n)
$$

各自的**节奏**要记准，写错符号或漏半个阶数是常见扣分点：

| 函数 | 幂次规律 | 符号规律 | 余项 |
| :--- | :--- | :--- | :--- |
| $\mathrm e^x$ | 全部正整数幂 | 系数恒为 $\dfrac1{n!}$ | $o(x^n)$ |
| $\sin x$ | 只有奇数幂 $x,x^3,\dots,x^{2n-1}$ | $(-1)^{n-1}$（正负交替，首项为正） | $o\bigl(x^{2n-1}\bigr)$ |
| $\cos x$ | 只有偶数幂 $x^0,x^2,\dots,x^{2n}$ | $(-1)^{n}$（正负交替，首项为正） | $o\bigl(x^{2n}\bigr)$ |
| $\ln(1+x)$ | 全部正整数幂 | $(-1)^{n-1}$（正负交替，首项为正），分母是 $n$ | $o(x^n)$ |
| $(1+x)^\alpha$ | 全部正整数幂 | 系数 $\alpha(\alpha-1)\cdots(\alpha-n+1)$ 下降连乘 | $o(x^n)$ |

两个附注：

- $(1+x)^\alpha$ 的系数当 $\alpha=m$ 为正整数时就是组合数 $\dbinom{m}{n}$；$n>m$ 后系数含因子 $0$，展开**恰好终止**于 $x^m$ —— 这正是二项式定理。
- $\sin x$ 的余项是 $o\bigl(x^{2n-1}\bigr)$ 而不是 $o(x^{2n})$：奇函数没有偶数次项，“下一项”就是 $x^{2n+1}$，比它低的阶都归进余项；$\cos x$ 同理是 $o\bigl(x^{2n}\bigr)$。

## 求极限：展开到哪一阶

**规则：分母是 $x^k$，分子就展开到 $x^k$；若首项抵消，继续往后展，直到出现第一个不为零的项。**

例 1：$\lim\limits_{x\to0}\dfrac{x-\sin x}{x^3}$

分母是 $x^3$ → 展开到 $x^3$：$\sin x=x-\dfrac{x^3}{6}+o(x^3)$，

$$
\lim_{x\to0}\frac{x-\left(x-\dfrac{x^3}{6}+o(x^3)\right)}{x^3}=\lim_{x\to0}\frac{\dfrac{x^3}{6}+o(x^3)}{x^3}=\frac16.
$$

例 2：$\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$

$$
\tan x-\sin x=\left(x+\frac{x^3}{3}\right)-\left(x-\frac{x^3}{6}\right)=\frac{x^3}{2}
\Rightarrow \text{原式}=\frac12.
$$

例 3：$\lim\limits_{x\to0}\dfrac{\cos x-\mathrm e^{-\frac{x^2}{2}}}{x^4}$

都用 $x^4$ 阶：$\cos x=1-\dfrac{x^2}{2}+\dfrac{x^4}{24}+o(x^4)$，
$\mathrm e^{-\frac{x^2}{2}}=1-\dfrac{x^2}{2}+\dfrac{x^4}{8}+o(x^4)$，

$$
\text{原式}=\lim_{x\to0}\frac{\left(\dfrac1{24}-\dfrac18\right)x^4+o(x^4)}{x^4}=\frac1{24}-\frac18=-\frac1{12}.
$$

::: warning 三个易错
1. **加减不能只展首项**：$\tan x-\sin x$ 都取 $x$ 会抵消成 $0$，必须展到 $x^3$。
2. **阶数不够会算错**：分母 $x^4$ 而分子只展到 $x^2$，余项 $o(x^2)$ 除以 $x^4$ 后是 $o(x^{-2})$，没有意义。
3. **别漏余项**：写 $o(x^n)$ 才是完整等式，比较阶数全靠它。
:::

## 与等价无穷小的关系

等价无穷小就是泰勒的**首项**：

$$
\sin x=x+o(x)\Rightarrow \sin x\sim x,\qquad x-\sin x=\frac{x^3}{6}+o(x^3)\Rightarrow x-\sin x\sim\frac{x^3}{6}.
$$

所以：乘除里的等价代换 = 泰勒取一阶；**加减里一阶不够（抵消了）→ 必须往后展开**。
这就是[等价无穷小](./EquivalentInfinitesimal.md)在加减中失效的根本原因，也是「卡住就上泰勒」的理由。

::: note 和洛必达的分工
分母是 $x^k$、函数好展开 → 泰勒（一步出结果，还能看出阶数）；
求导后变简单、或含 $\ln$、$\arctan$ 等难展开但好求导 → [洛必达法则](./LHopitalsRule.md)。
两者可以混用：先用等价代换化简，再用泰勒定阶。
:::
