---
title: 方程与不等式
date: 2025-05-06
icon: calculator
order: 2
category:
  - 数学
  - 考研
  - 高数
tag:
  - 零基础
---

## 一元二次方程及其解

$ax^2 + bx + c = 0 ( a \neq 0 )$ 为一元二次方程，记 $\Delta = b^2 - 4ac$

- 当 $\Delta > 0$ 时，方程有两个不相等的实数根， $x_1 = \frac{-b + \sqrt{\Delta}}{2a}, x_2 = \frac{-b - \sqrt{\Delta}}{2a}$

- 当 $\Delta = 0$ 时，方程有两个相等的实数根， $x_1 = x_2 = \frac{-b}{2a}$

- 当 $\Delta<0$ 时，方程无实根，有两个不相等的共轭复数根，$x_{1,2}=\frac{-b\pm\sqrt{-\Delta}\,\mathrm i}{2a}$，其中 $\mathrm i^2=-1$

## 一元 $n$ 次方程根与系数的关系

设 $f(x)=a_nx^n+\cdots+a_1x+a_0=0\ (a_n\neq0)$ 的 $n$ 个复根为 $x_1,\ldots,x_n$（重根按重数计），则

$$

\begin{cases}

x_1 + x_2 + \cdots + x_n = -\frac{a_{n-1}}{a_n} \\

x_1x_2 + x_1x_3 + \cdots + x_{n-1}x_n = \frac{a_{n-2}}{a_n} \\

x_1x_2x_3 + x_1x_2x_4 + \cdots + x_{n-2}x_{n-1}x_n = \frac{a_{n-3}}{a_n} \\

\cdots \\

x_1x_2 \cdots x_n = (-1)^n \cdot \frac{a_0}{a_n} \\

\end{cases}

$$

反之亦成立

常考：设 $ax^2 + bx + c = 0(a \neq 0)$ 的两个根为 $x_1, x_2$，则 $\begin{cases} x_1 + x_2 = -\frac{b}{a},\\ x_1x_2 = \frac{c}{a} \end{cases}$

## 重要不等式及其应用

### 不等式的三条性质

- 若$a > b$，则 $a + c > b + c$;

- 若$a > b$，$c > 0$，则 $ac > bc$;

- 若$a > b$，$c < 0$，则 $ac < bc$;

### 几种基本不等式

1. 若 $a>0$，则 $|x|>a\Leftrightarrow x>a$ 或 $x<-a$；$|x|<a\Leftrightarrow -a<x<a$。

2. 若 $a<0$，则 $|x|>a$ 恒成立（因为 $|x|\geq0>-a$）；而 $|x|<-a\Leftrightarrow -(-a)<x<-a$，即 $a<x<-a$。

3. 若 $b>a>0$，则 $a\leq|x|<b\Leftrightarrow a\leq x<b$ 或 $-b<x\leq-a$。

4. $|ax+b|>c\ (c>0)$ 等价于 $ax+b>c$ 或 $ax+b<-c$；$|ax+b|<c\ (c>0)$ 等价于 $-c<ax+b<c$。若 $a<0$，每次同除以 $a$ 都要改变不等号方向。

5. 均值不等式：$\frac{2}{\frac1a+\frac1b}\leq\sqrt{ab}\leq\frac{a+b}{2}\leq\sqrt{\frac{a^2+b^2}{2}}\ (a,b>0)$

上面的式子依次代表了 $a,b$ 的调和平均值、几何平均值、算术平均值、均方根（等号均在 $a=b$ 时成立）。

6. 三角不等式：$\bigl||a|-|b|\bigr|\leq|a\pm b|\leq|a|+|b|$。其中 $|a+b|$ 的上界等号在 $ab\geq0$ 时成立，下界等号在 $ab\leq0$ 时成立；$|a-b|$ 的上界等号在 $ab\leq0$ 时成立，下界等号在 $ab\geq0$ 时成立。

7. 某西不等式: 设 $a_1,\ldots,a_n$ 与 $b_1,\ldots,b_n$ 为两组实数，则
$$
\left(\sum_{i=1}^n a_i^2\right)\left(\sum_{i=1}^n b_i^2\right)\geq\left(\sum_{i=1}^n a_ib_i\right)^2,
$$
等号当且仅当两组数成比例（含某一组全为零的情形）。等价地，
$$
\sqrt{\sum_{i=1}^n a_i^2}\sqrt{\sum_{i=1}^n b_i^2}\geq\left|\sum_{i=1}^n a_ib_i\right|.
$$
在向量语言中，令 $\boldsymbol a=(a_1,\ldots,a_n)$、$\boldsymbol b=(b_1,\ldots,b_n)$，则
$$
\|\boldsymbol a\|\|\boldsymbol b\|\geq|\boldsymbol a\cdot\boldsymbol b|.
$$
这是因为 $\boldsymbol a\cdot\boldsymbol b=\|\boldsymbol a\|\|\boldsymbol b\|\cos\theta$，而 $|\cos\theta|\leq1$，等号当且仅当两向量共线。

::: details 证明

令 $A=\sum a_i^2,\ B=\sum b_i^2,\ C=\sum a_ib_i$。若 $B=0$，则所有 $b_i=0$，结论显然成立。

若 $B>0$，则对任意实数 $t$，
$$
0\leq\sum(a_i-tb_i)^2=A-2tC+t^2B.
$$
取 $t=\frac{C}{B}$，得 $0\leq A-\frac{C^2}{B}$，即 $AB\geq C^2$。等号成立当且仅当存在 $t$ 使所有 $a_i-tb_i=0$，即两向量共线。

:::

8. 对数不等式：当 $x>0$ 时

$$
\frac{x}{1+x}<\ln(1+x)<x.
$$

（若 $-1<x<0$，两个不等号同时反向：$x<\ln(1+x)<\frac{x}{1+x}$。）

::: details 证明

右半边：令 $f(x)=\ln(1+x)-x$，则 $f'(x)=\frac{1}{1+x}-1=-\frac{x}{1+x}<0\ (x>0)$，故 $f$ 在 $[0,+\infty)$ 单调减，$f(x)<f(0)=0$，即 $\ln(1+x)<x$。

左半边：令 $g(x)=\ln(1+x)-\frac{x}{1+x}$，则 $g'(x)=\frac{1}{1+x}-\frac{1}{(1+x)^2}=\frac{x}{(1+x)^2}>0\ (x>0)$，故 $g$ 单调增，$g(x)>g(0)=0$，即 $\frac{x}{1+x}<\ln(1+x)$。
:::

::: tip 用途
这是==放缩 $\ln$ 的标配==：数列求和放缩（如 $\ln(1+\frac1n)$ 夹在 $\frac{1}{n+1}$ 与 $\frac1n$ 之间）、估计对数和；它也正是[拉格朗日中值定理](../02-DifferentialCalculus/LagrangeMeanValueTheorem.md) $\ln(1+x)=\frac{x}{1+\xi}\ (0<\xi<x)$ 的直接结论。与等价无穷小 $\ln(1+x)\sim x$ 相呼应：$x\to0^+$ 时左右两端都趋于 $x$。
:::

### 二次函数的不等式

设 $f(x)=ax^2+bx+c\ (a\neq0)$，$\Delta=b^2-4ac$，对称轴为 $x=-\frac{b}{2a}$。

- 若 $a>0,\ \Delta>0$，两根为 $x_1<x_2$，则 $f(x)>0\Leftrightarrow x<x_1$ 或 $x>x_2$；$f(x)<0\Leftrightarrow x_1<x<x_2$。
- 若 $a>0,\ \Delta=0$，则 $f(x)\geq0$ 恒成立，仅在 $x=-\frac{b}{2a}$ 处取等号。
- 若 $a>0,\ \Delta<0$，则 $f(x)>0$ 恒成立。
- 若 $a<0$，各项不等号反向。例如 $\Delta>0$ 时，$f(x)>0\Leftrightarrow x_1<x<x_2$，$f(x)<0\Leftrightarrow x<x_1$ 或 $x>x_2$。

例：$x^2-3x+2>0$。因 $a>0$，两根为 1 和 2，故 解集为 $(-\infty,1)\cup(2,+\infty)$；相应 $x^2-3x+2<0$ 的解集为 $(1,2)$。

## 补充内容

- 一般的，设一元二次方程 $ax^2 + bx + c = 0$ 的两个实根为 $x_1, x_2$，且一个大于 $m$ ，另一个小于 $m$ ，则有 $a \cdot f(m) < 0$ （其中 $f(x) = ax^2 + bx + c$ ）
