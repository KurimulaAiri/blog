---
title: 函数
date: 2025-05-07
icon: calculator
order: 9
category:
  - 数学
  - 考研
  - 高数
tag:
  - 零基础
---

## 幂函数

1. 称 $y = x^\mu$ 为幂函数，其中 $\mu$ 为实数。常见定义域为 $x>0$；当 $\mu$ 为整数或特定分数时，定义域可按运算意义扩大，例如 $y=x^2$ 的定义域为 $\mathbb R$，$y=x^{\frac12}$ 的定义域为 $[0,+\infty)$，$y=x^{-1}$ 的定义域为 $(-\infty,0)\cup(0,+\infty)$

2. 常用的幂函数有 $y = x$， $y = x^2$， $y = \sqrt{x}$， $y = x^3$， $y = \sqrt[3]{x}$， $y = \frac{1}{x}$

## 指数函数

1. 称 $y = a^x (a > 0, a \neq 1)$ 为指数函数，其中 $a$ 为常数

2. 常用的指数函数： $y = e^x$

3. 指数运算法则（其中 $a\text{、}b$ 为正实数，$\alpha\text{、}\beta$ 为任意实数）

$$

\begin{aligned}

a^\alpha \cdot a^\beta = a^{\alpha + \beta} \\ 
\\
\frac{a^\alpha}{a^\beta} = a^{\alpha - \beta} \\
\\
a^\alpha \cdot b^\alpha = (ab)^\alpha \\
\\
(a^\alpha)^\beta = a^{\alpha\beta}\quad (a>0) \\
\\
a^{-\alpha} = \frac{1}{a^\alpha} \\
\\
\Big(\frac{a}{b}\Big)^{\alpha} = \frac{a^\alpha}{b^\alpha}

\end{aligned}

$$

## 对数函数

1. 称 $y = \log_a x\ (a > 0,\ a \neq 1)$ 为对数函数，其中 $a$ 为常数，$x > 0$，它是指数函数 $y = a^x$ 的反函数

2. 常用的对数函数：$y = \ln x$（自然对数 $\ln x = \log_e x$，其中 $e\approx2.71828$）

3. 对数运算法则（$M,N>0$）

$$

\begin{array}{c}

\log_a M + \log_a N = \log_a MN \\
\\
\log_a \frac{M}{N} = \log_a M - \log_a N \\
\\
\log_a M^n = n \log_a M \\
\\
\frac{1}{n} \log_a M = \log_a \sqrt[n]{M} \text{（幂的对数等于对数的倍数）} \\
\\
\log_a 1 = 0 \\
\\
\log_a a = 1 \\

\end{array}

$$

## 对称问题

点、函数图像和方程曲线在几种常见的中心对称、轴对称变换下的情况。设原曲线为 $F(x,y)=0$，对称点记为 $(X,Y)$，则对称后的曲线方程为 $F(X,Y)=0$。

| 对称轴（中心） | 对称点 $(X,Y)$ | 函数图像的对称关系 | 曲线 $F(x,y)=0$ 的对称方程 |
| :----: | :----: | :----: | :----: | :----: |
| $x=0$ | $(-x,y)$ | $y=f(-x)$ | $F(-x,y)=0$ |
| $y=0$ | $(x,-y)$ | $y=-f(x)$ | $F(x,-y)=0$ |
| $(0,0)$ | $(-x,-y)$ | $y=-f(-x)$ | $F(-x,-y)=0$ |
| $y=x$ | $(y,x)$ | $x=f(y)$ | $F(y,x)=0$ |
| $y=-x$ | $(-y,-x)$ | $x=-f(-y)$ | $F(-y,-x)=0$ |
| $x=m$ | $(2m-x,y)$ | $y=f(2m-x)$ | $F(2m-x,y)=0$ |
| $y = n$ | $(x, 2n-y)$ | $y = 2n - f(x)$ | $f(x, 2n-y) = 0$ | |
| $(m,0)$ | $(2m-x,-y)$ | $y=-f(2m-x)$ | $F(2m-x,-y)=0$ |
| $(0,n)$ | $(-x,2n-y)$ | $y=2n-f(-x)$ | $F(-x,2n-y)=0$ |
| $(m,n)$ | $(2m-x,2n-y)$ | $y=2n-f(2m-x)$ | $F(2m-x,2n-y)=0$ |
| $y=x+b$ | $(y-b,x+b)$ | $x=f(y-b)-b$ | $F(y-b,x+b)=0$ |
| $y=-x+b$ | $(b-y,b-x)$ | $x=b-f(b-y)$ | $F(b-y,b-x)=0$ |

## 三角函数

1. $y=\sin x$：定义域为 $\mathbb R$，值域为 $[-1,1]$，周期为 $2\pi$，奇函数。

2. $y=\cos x$：定义域为 $\mathbb R$，值域为 $[-1,1]$，周期为 $2\pi$，偶函数。

3. $y=\tan x=\frac{\sin x}{\cos x}$：定义域为 $\{x\in\mathbb R\mid x\neq\frac{\pi}{2}+k\pi,\ k\in\mathbb Z\}$，值域为 $\mathbb R$，周期为 $\pi$，奇函数。

## 反三角函数

先限制自变量的取值，使三角函数严格单调，再取反函数。以下均指主值：

| 函数 | 定义域 | 值域 | 恒等式 |
| :---: | :---: | :---: | :---: |
| $y=\arcsin x$ | $[-1,1]$ | $[-\frac\pi2,\frac\pi2]$ | $\sin(\arcsin x)=x$ |
| $y=\arccos x$ | $[-1,1]$ | $[0,\pi]$ | $\cos(\arccos x)=x$ |
| $y=\arctan x$ | $\mathbb R$ | $(-\frac\pi2,\frac\pi2)$ | $\tan(\arctan x)=x$ |

常用关系：$\arcsin x+\arccos x=\frac\pi2\ (x\in[-1,1])$。反三角函数通常写成 $y=\arcsin x$ 等形式，自变量为原函数的值。

- [其他相关常用结论](../other.md)

## 函数的一些变换规则

设 $y=f(x)$，$x_0,y_0,k$ 为常数，$k>0$，则
$$

\begin{cases}
y=f(x)\pm y_0, & \text{上下平移 }|y_0|\text{，上加下减};\\
y=f(x\pm x_0), & \text{左右平移 }|x_0|\text{，左加右减};\\
y=kf(x), & \text{纵坐标变为原来的 }k\text{ 倍};\\
y=f(kx), & \text{横坐标变为原来的 }\frac1k\text{ 倍}.
\end{cases}

$$

例：$y=(x-1)^2+2$ 由 $y=x^2$ 向右平移 1 个单位、向上平移 2 个单位得到；$y=f(2x)$ 的图像被横向压缩为原来的一半。

