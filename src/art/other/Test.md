---
title: 测试用
icon: code
category:
    - 杂项
tag:
    - LaTex
---

## 公式块

### 激活函数

$$
\text{激活函数为：}
$$

$$
\operatorname{ReLU}(x) =
\begin{cases}
x, & x > 0 \\
0, & x \leq 0
\end{cases}
$$

### 输入层到第一个隐藏层

$$
W_1 =
\begin{bmatrix}
0.1 & 0.2 & 0.3 \\
0.3 & 0.2 & 0.1
\end{bmatrix},
\qquad
b_1 =
\begin{bmatrix}
0.5 \\
-0.2 \\
0.3
\end{bmatrix}
$$

### 第一个隐藏层到第二个隐藏层

$$
W_2 =
\begin{bmatrix}
0.2 & 0.4 \\
0.6 & 0.5 \\
0.3 & 0.1
\end{bmatrix},
\qquad
b_2 =
\begin{bmatrix}
0.1 \\
-0.6
\end{bmatrix}
$$

### 第二个隐藏层到输出层

$$
W_3 =
\begin{bmatrix}
0.5 \\
0.5
\end{bmatrix},
\qquad
b_3 =
\begin{bmatrix}
0.4
\end{bmatrix}
$$

## 前向传播计算

已知输入向量：

$$
X =
\begin{bmatrix}
1 \\
-1
\end{bmatrix}
$$

计算输入到第一个隐藏层的输出 $H_1$：

$$
z_1 = W_1^T X + b_1
=
\begin{bmatrix}
0.1 & 0.3 \\
0.2 & 0.2 \\
0.3 & 0.1
\end{bmatrix}
\begin{bmatrix}
1 \\
-1
\end{bmatrix}
+
\begin{bmatrix}
0.5 \\
-0.2 \\
0.3
\end{bmatrix}
=
\begin{bmatrix}
0.3 \\
-0.2 \\
0.5
\end{bmatrix}
$$

$$
H_1 = \operatorname{ReLU}(z_1)
=
\begin{bmatrix}
0.3 \\
0 \\
0.5
\end{bmatrix}
$$

计算第一个隐藏层到第二个隐藏层的输出 $H_2$：

$$
z_2 = W_2^T H_1 + b_2
=
\begin{bmatrix}
0.2 & 0.6 & 0.3 \\
0.4 & 0.5 & 0.1
\end{bmatrix}
\begin{bmatrix}
0.3 \\
0 \\
0.5
\end{bmatrix}
+
\begin{bmatrix}
0.1 \\
-0.6
\end{bmatrix}
=
\begin{bmatrix}
0.31 \\
-0.43
\end{bmatrix}
$$

$$
H_2 = \operatorname{ReLU}(z_2)
=
\begin{bmatrix}
0.31 \\
0
\end{bmatrix}
$$

计算第二个隐藏层到输出层的输出 $H_3$：

$$
z_3 = W_3^T H_2 + b_3
=
\begin{bmatrix}
0.5 & 0.5
\end{bmatrix}
\begin{bmatrix}
0.31 \\
0
\end{bmatrix}
+ 0.4
= 0.555
$$

这里按原文使用线性输出，因此 $H_3 = z_3 = 0.555$。若输出层用于二分类，通常还应经过 sigmoid 等激活函数，不能直接将线性输出当作概率。

## 计算智能

$$
y = 10 + \frac{\sin\left(\frac{1}{x}\right)}{(x - 0.16)^2 + 0.1},
\qquad x \in [0, 1]
$$

该式在 $x=0$ 处未定义；若绘图范围包含 0，需要单独处理该点，避免除零。
