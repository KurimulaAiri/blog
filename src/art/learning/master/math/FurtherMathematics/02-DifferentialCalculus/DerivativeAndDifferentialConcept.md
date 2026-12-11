---
title: 导数与微分的概念
date: 2026-12-11
icon: superscript
order: 200
category:
  - 数学
  - 考研
  - 高数
tag:
  - 第二章
  - 导数
---

## 导数的定义

设函数 $y=f(x)$ 在点 $x_0$ 的某邻域内有定义。给自变量一个增量 $\Delta x$，相应的函数增量为

$$
\Delta y=f(x_0+\Delta x)-f(x_0).
$$

若极限

$$
f'(x_0)=\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}
=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}
$$

存在，则称 $f(x)$ 在点 $x_0$ 处**可导**，该极限值称为 $f(x)$ 在 $x_0$ 处的**导数**，记作

$$
f'(x_0)\quad\text{或}\quad\left.\frac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=x_0}.
$$

令 $x=x_0+\Delta x$，可写成等价的极限形式：

$$
f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}.
$$

## 两个容易混淆的结论

- $f'(x_0)$ 取决于 $f$ 在 $x_0$ 邻域内的整体取值，不能只由 $f(x_0)$ 一个点确定；但它**与 $f(x_0)$ 有关**——可导必连续，若 $f(x_0)\neq\lim\limits_{x\to x_0}f(x)$，则 $f$ 在 $x_0$ 处必不可导。
- $\lim\limits_{x\to x_0}f(x)$ **与 $f(x_0)$ 的取值无关**：$f(x_0)$ 可以没有定义，也可以与极限值不相等，都不影响该极限是否存在。

::: tip 做题提示
判断分段函数在分界点是否可导，必须用导数定义分别算左右导数，不能直接对分段表达式求导后代入。
:::
