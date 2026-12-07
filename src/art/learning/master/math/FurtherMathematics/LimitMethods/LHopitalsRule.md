---
title: 洛必达法则
date: 2026-12-07
icon: divide
order: 30
category:
  - 数学
  - 考研
  - 高数
tag:
  - 求极限方法
  - 第一章
---

## 法则（三个条件）

若

1. $\lim\limits_{x\to x_0}f(x)=\lim\limits_{x\to x_0}g(x)=0$（或同为 $\infty$），即 $\dfrac00$ 型或 $\dfrac{\infty}{\infty}$ 型；
2. $f(x)$、$g(x)$ 在 $x_0$ 的某**去心邻域内可导**，且 $g'(x)\neq0$；
3. $\lim\limits_{x\to x_0}\dfrac{f'(x)}{g'(x)}$ **存在（或为 $\infty$）**；

则

$$
\lim_{x\to x_0}\frac{f(x)}{g(x)}=\lim_{x\to x_0}\frac{f'(x)}{g'(x)}.
$$

### 条件逐条看

| 条件 | 作用 | 少了会怎样 |
| :--- | :--- | :--- |
| 1) 是 $\dfrac00$ 或 $\dfrac{\infty}{\infty}$ | 入场券，只对这两类未定式成立 | 非未定式硬套会得出错误结果 |
| 2) 去心邻域内可导且 $g'\neq0$ | 保证 $\dfrac{f'}{g'}$ 有意义 | $g'$ 有零点时导数比无定义，法则无从谈起 |
| 3) 导数比的极限存在或为 $\infty$ | 保证能「回推」原极限 | 导数比振荡时法则**失效**，但原极限可能仍存在 |

注意条件 2 说的是**去心**邻域 —— $x_0$ 那一点本身可不可导无所谓，因为极限只看附近。

::: important 条件 3 的「存在」是单向的
洛必达是一条**单行道**：$\lim\dfrac{f'}{g'}$ 存在（或 $\infty$）$\Rightarrow$ $\lim\dfrac fg$ 存在（或 $\infty$）。
**反过来不成立** —— $\lim\dfrac{f'}{g'}$ 振荡不存在时，$\lim\dfrac fg$ 可能照样存在（例见下面坑 2）。

所以「洛必达算不出来」只能说明**这条路走不通**，对原极限的存在性不提供任何信息；
想下「极限不存在」的结论，得另找证明（如取特殊路径、夹逼、拆分）。
:::

::: warning 三个经典坑
1. **未定式没验就套**：$\lim\limits_{x\to0}\dfrac{x}{1+x}=0$，若硬用洛必达得 $\lim\dfrac{1}{1}=1$，错得离谱。
2. **导数比不存在不等于原极限不存在**：$\lim\limits_{x\to\infty}\dfrac{x+\sin x}{x}=1$（拆分即得），
   但 $\dfrac{(x+\sin x)'}{x'}=1+\cos x$ 振荡无极限 —— 条件 3 不满足，洛必达失效，只能换方法，**不能断言原极限不存在**。
3. **越导越复杂**：$\dfrac{x}{\sqrt{1+x^2}}$、含根式或反三角的式子，连续求导只会更乱，换等价无穷小或泰勒。
:::

## 适用类型：七种未定式

法则最终只对 $\dfrac00$、$\dfrac\infty\infty$ 直接生效，其余都要先转化：

$$
\frac00,\quad \frac\infty\infty,\quad 0\cdot\infty,\quad \infty-\infty,\quad 1^\infty,\quad 0^0,\quad \infty^0.
$$

## 解题思路：转化链

$$
\begin{cases}1^{\infty}\\[2pt] \infty^{0}\\[2pt] 0^{0}\end{cases}
\;\Longrightarrow\;
0\cdot\infty
\;\Longrightarrow\;
\begin{cases}\dfrac{0}{0}\\[6pt] \dfrac{\infty}{\infty}\end{cases}
\;\Longleftarrow\;
\infty-\infty
$$

| 原型 | 转化手段 | 化为 |
| :--- | :--- | :--- |
| $1^\infty$、$\infty^0$、$0^0$ | 取对数：$f^g=\mathrm e^{g\ln f}$，而 $g\ln f$ 是 $0\cdot\infty$ 型 | $0\cdot\infty$ |
| $0\cdot\infty$ | 把一个因子写成倒数挪到分母（通常把**简单**的放分母，好求导） | $\dfrac00$ 或 $\dfrac\infty\infty$ |
| $\infty-\infty$ | 通分、有理化、提公因子 | $\dfrac00$ 或 $\dfrac\infty\infty$ |

转化关系是**一层包含一层**，从最外层往里剥：

- **第 1 层（幂指型）**：$1^\infty$、$\infty^0$、$0^0$ 取对数（$f^g=\mathrm e^{g\ln f}$），落到 $0\cdot\infty$ 这一层；
- **第 2 层（$0\cdot\infty$）**：把一个因子写成倒数挪到分母，落到**商式层**；
- **商式层（$\dfrac00$、$\dfrac\infty\infty$）**：洛必达只认这一层，前两层的一切转化最终都为落到这里；
- **支线（$\infty-\infty$）**：它不经过 $0\cdot\infty$，通分、有理化、提公因子后**直接**落到商式层。

每转化一层都要**重新检查类型**：$0\cdot\infty$ 把因子挪到分母时，放左边还是右边决定了化成 $\dfrac00$ 还是 $\dfrac\infty\infty$，选错方向会把简单题做复杂。

$1^\infty$ 型另有专用公式（$\mathrm e^{\lim\alpha\beta}$，见[基本极限与常用结论](./BasicLimits.md)），比取对数 + 洛必达快得多，优先用它。

每用一次都必须**重新检查是否仍是未定式**；求导后先化简（约分、等价代换），再判断新极限。

::: tip 和泰勒的分工
- 求导后结构明显变简单的（有理式、含 $\ln$、含 $\arctan$）→ 洛必达；
- 分母是 $x^k$、分子含 $\sin x$、$\mathrm e^x$、$\ln(1+x)$ 这类好展开的 → [泰勒公式](./TaylorFormula.md)，一步到位；
- 洛必达连用两次以上还没变干净，基本就是选错方法了。
:::

## 例题

**例 1** $\lim\limits_{x\to0}\dfrac{\mathrm e^x-1-x}{x^2}$

$\dfrac00$ 型，用两次：

$$
\lim_{x\to0}\frac{\mathrm e^x-1}{2x}=\lim_{x\to0}\frac{\mathrm e^x}{2}=\frac12.
$$

（泰勒更快：$\mathrm e^x-1-x=\dfrac{x^2}{2}+o(x^2)$，直接得 $\dfrac12$。）

**例 2** $\lim\limits_{x\to0}\dfrac{x-\sin x}{x^3}$

$\dfrac00$ 型，用三次：

$$
\frac{x-\sin x}{x^3}\to\frac{1-\cos x}{3x^2}\to\frac{\sin x}{6x}\to\frac{\cos x}{6}=\frac16.
$$

（泰勒一步：$\sin x=x-\dfrac{x^3}{6}+o(x^3)$。这就是「能用泰勒别用洛必达」的典型。）

**例 3** $\lim\limits_{x\to0^{+}}x\ln x$

$0\cdot\infty$ 型，改写为 $\dfrac{\ln x}{1/x}$ 后是 $\dfrac{\infty}{\infty}$ 型：

$$
\lim_{x\to0^{+}}\frac{\ln x}{1/x}=\lim_{x\to0^{+}}\frac{1/x}{-1/x^2}=\lim_{x\to0^{+}}(-x)=0.
$$

::: note 记忆点
洛必达是「求导代替求值」。它不改变极限是否存在，只改变算法的难易 ——
能用它，是因为 $\dfrac{f'}{g'}$ 比 $\dfrac fg$ 好算；算不动就说明该换工具。
:::
