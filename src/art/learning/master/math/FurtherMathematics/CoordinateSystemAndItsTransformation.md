---
title: 坐标系及其变换
date: 2025-05-14
icon: calculator
order: 14
category:
  - 数学
  - 考研
  - 高数
tag:
  - 零基础
---

## 三大坐标系

- 直角坐标系

- 极坐标系

- 参数方程体系（$\begin{cases}x = x(t), \\ y = y(t), \end{cases}$）

## 直角坐标系

在平面上作两条互相垂直且有公共原点的数轴，称直角坐标系。

### 坐标变换

1. 坐标系的平移

设平面上有一直角坐标系（称为旧坐标系），其原点为 $O$，坐标轴为 $Ox$、$Oy$。设平面上又有另一坐标系（称为新坐标系），其原点为 $O'$，坐标轴为 $O'X$、$O'Y$，设 $O'X$、$O'Y$ 分别与 $Ox$、$Oy$ 平行并且正方向相同，新坐标轴可以看作将旧坐标轴经过平移而得到。设点 $O'$ 在旧坐标系中的坐标为 $(a,b)$

设平面上有一点 $M$，它在旧坐标系中的坐标为 $(x,y)$，在新坐标系中的坐标为 $(X,Y)$，下面研究两组坐标之间的关系。
从点 $M$ 分别作 $Ox$、$O'X$ 轴的垂线，垂足为 $P$、$P'$，则

$$
OP=x,\quad O'P'=X,\quad ON=a,
$$

故：

$$
x = a + X
$$

从点 $M$ 作 $Oy$ 轴的垂线，同样可得：

$$
y = b + Y
$$

于是就建立了新旧坐标之间的互换关系

$$
\begin{cases}
x = a + X, \\
y = b + Y.
\end{cases}
\qquad \text{即：} \qquad
\begin{cases}
X = x - a, \\
Y = y - b.
\end{cases}
$$

$(a, b)$ 是新坐标系原点 $O'$ 在旧坐标系中的坐标

2. 坐标系的旋转 :thumbsup:


设平面上有两个直角坐标系，原点都为 $O$。旧坐标轴为 $Ox,Oy$，新坐标轴为 $OX,OY$，$OX$ 由 $Ox$ 绕原点逆时针旋转 $\theta$ 得到。设点 $M$ 的新、旧坐标分别为 $(X,Y),(x,y)$。

记：

$$
|OM| = r
$$

设由 $Ox$ 轴按逆时针方向旋转到 $\overline{OM}$ 所成的角为 $\varphi$ ，由 $OX$ 轴按逆时针方向旋转到 $\overline{OM}$ 所成的角为 $\varphi'$ ，则有：

$$
\cos{\varphi} = \frac{x}{r}, \sin{\varphi} = \frac{y}{r}. \\
\cos{\varphi'} = \frac{X}{r}, \sin{\varphi'} = \frac{Y}{r}.
$$

而 $\theta$ 、 $\varphi'$ 、 $\varphi$ 之间的关系为：

$$
\varphi = \theta + \varphi'.
$$

由此可知，

$$
\begin{cases}
x &= r\cos{\varphi} = r\cos(\theta + \varphi') = r\cos{\theta}\cos{\varphi'} - r\sin{\theta}\sin{\varphi'} \\
&= X\cos{\theta} - Y\sin{\theta}. \\
y &= r\sin{\varphi} = r\sin(\theta + \varphi') = r\cos{\theta}\sin{\varphi'} + r\sin{\theta}\cos{\varphi'} \\
&= X\sin{\theta} + Y\cos{\theta}.
\end{cases}
$$

故点 $M$ 的新、旧坐标间的关系式为（旧坐标化为新坐标）：
$$
\begin{cases}
x &= X\cos\theta - Y\sin\theta, \\
y &= X\sin\theta + Y\cos\theta.
\end{cases}
$$

解出 $x,y$，得到由旧坐标求新坐标的公式：
$$
\begin{cases}
X &= x\cos\theta + y\sin\theta, \\
Y &= -x\sin\theta + y\cos\theta.
\end{cases}
$$

记忆要点：$x=X\cos\theta-Y\sin\theta$ 与 $X=x\cos\theta+y\sin\theta$ 中的 $y$ 项符号不同，可用 $\theta=\frac\pi2$ 检验：新 $x$ 轴指向旧 $y$ 轴时，$X=y,\ Y=-x$。

## 极坐标系


在平面上任取一点 $O$，从 $O$ 作一条射线 $Ox$，再取一定的长度单位，这样就建立了平面上的极坐标系。点 $O$ 称为极点，射线 $Ox$ 称为极轴。

这里采用考研中常用的狭义约定：$r\geq0$，$\theta\in[0,2\pi)$。注意 $r=0$ 时极角不确定，极点可表示为 $(0,\theta)$（任意 $\theta$）。若允许 $r<0$，则同一点也可用其他极坐标表示。

极坐标系下的曲线方程：

$$
r = r(\theta) \quad \text{或} \quad F(r, \theta) = 0 \text{（隐式表达）}
$$

### 几种常见曲线的极坐标方程


- **过点 $A(a,\alpha)$，倾斜角为 $\beta$ 的直线。**

由正弦定理（采用有向距离，允许 $\rho$ 为负）
$$
\frac{a}{\sin[\pi-(\theta-\beta)]}=\frac{\rho}{\sin(\alpha-\beta)},
$$
可得
$$
\rho=\frac{a\sin(\alpha-\beta)}{\sin(\theta-\beta)}.
$$
当 $\sin(\theta-\beta)=0$ 时，该方程对应平行于极轴的渐近方向，应结合原直线方程理解。


特例：

**a.** 当 $\alpha = 0$ 时，$\rho = \frac{a\sin{\beta}}{\sin{\beta - \theta}}$ ，表示过极轴上一点 $A(a,0)$ ，倾斜角为 $\beta$ 的直线

**b.** 当 $\alpha = 0, \beta = \frac{\pi}{2}$ 时，$\rho \cos{\theta} = a$ ，表示过极轴上一点 $A(a,0)$ ，与极轴垂直的直线（此时极点到直线的距离为 $|a|$ ）

**c.** 当 $\alpha = \frac{\pi}{2}, \beta = 0$ 时，$\rho \sin{\theta} = a$ ，表示过极轴上一点 $A(a,\frac{\pi}{2})$ ，与极轴平行的直线（此时极点到直线的距离为 $|a|$ ）


- **以 $A(a,\alpha)$ 为圆心、半径为 $R$ 的圆（$R>0$）。**

圆心到动点的距离为 $R$，由余弦定理
$$
R^2=a^2+\rho^2-2a\rho\cos(\alpha-\theta).
$$
这里用 $R$ 表示半径，避免与极径 $\rho$ 混淆。


特例：

**a.** 当 $\alpha=0,\ R=|a|$ 时，由 $R^2=a^2$ 得 $\rho(\rho-2a\cos\theta)=0$，除去极点后为 $\rho=2a\cos\theta$，表示圆心在 $A(a,0)$、半径为 $|a|$ 的圆。若限定 $r\geq0$，则 $a<0$ 时应写为 $\rho=-2a\cos\theta$。

**b.** 当 $\alpha=\frac\pi2,\ R=|a|$ 时，同理有 $\rho=2a\sin\theta$，表示圆心在 $A(a,\frac\pi2)$、半径为 $|a|$ 的圆；$a<0$ 时在 $r\geq0$ 约定下取 $\rho=-2a\sin\theta$。

## 直角坐标和极坐标的关系

下面，我们要建立点的直角坐标与极坐标的关系。它将会对“点与坐标”“曲线与方程”的研究带来很多便利。

通常设极坐标系的极点与直角坐标系的原点重合，极轴与 $x$ 轴正方向一致。设点 $M$ 的直角坐标为 $(x,y)$，极坐标为 $(\rho,\theta)$（这里用 $\rho$ 表示极径），则

$$
x=\rho\cos\theta,\qquad y=\rho\sin\theta.
$$

也可以表示为：

$$
\rho^2=x^2+y^2,\qquad \tan\theta=\frac{y}{x}.
$$

当 $\rho>0$ 时，也可以写成

$$
\rho=\sqrt{x^2+y^2},\qquad
\sin\theta=\frac{y}{\rho},\qquad
\cos\theta=\frac{x}{\rho}.
$$

在极点处 $\rho=0$，不能计算 $y/\rho$ 或 $x/\rho$，但 $x=y=0$ 仍成立。

## 重点例题

**例 7.4（直角坐标与极坐标互化）** 将圆 $x^2+y^2=2x$ 化为极坐标方程。

代入 $x=\rho\cos\theta$、$x^2+y^2=\rho^2$，得 $\rho^2=2\rho\cos\theta$，即 $\rho(\rho-2\cos\theta)=0$。除去极点后，圆的方程为 $\rho=2\cos\theta$。验证：圆心为 $(1,0)$，半径为 1，与 $\rho=2\cos\theta$ 一致。

**易错点**：约去 $\rho$ 会丢失极点 $(0,0)$；判断曲线是否完整时，应检查被约去的因子是否对应曲线上的点。


