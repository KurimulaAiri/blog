---
title: LaTex常用公式标记
icon: inbox
category: 实用文档
tag:
  - LaTex
  - markdown
---

## 常用希腊字母

|             符号              |           代码            |        符号        |      代码      |          符号          |        代码        |           符号            |         代码          |
| :---------------------------: | :-----------------------: | :----------------: | :------------: | :--------------------: | :----------------: | :-----------------------: | :-------------------: |
|          $\alpha$           |         `\alpha`          |     $\beta$      |    `\beta`     |  $\gamma$, $\Gamma$  | `\gamma`, `\Gamma` |  $\delta$, $\Delta$   |  `\delta`, `\Delta`   |
| $\epsilon$, $\varepsilon$ | `\epsilon`, `\varepsilon` |     $\zeta$      |    `\zeta`     |        $\eta$        |       `\eta`       | $\theta$, $\vartheta$ | `\theta`, `\vartheta` |
|           $\iota$           |          `\iota`          |     $\kappa$     |    `\kappa`    |       $\Theta$       |      `\Theta`      |        $\lambda$        |       `\lambda`       |
|            $\mu$            |           `\mu`           |      $\nu$       |     `\nu`      |    $\xi$, $\Xi$    |    `\xi`, `\Xi`    |     $\pi$, $\Pi$      |     `\pi`, `\Pi`      |
|          $o$, $O$           |         `o`, `O`          |    $f$, $F$    |    `f`, `F`    | $\rho$, $\varrho$  | `\rho`, `\varrho`  |  $\sigma$, $\Sigma$   |  `\sigma`, `\Sigma`   |
|           $\tau$            |          `\tau`           |    $\upsilon$    |   `\upsilon`   |   $\phi$, $\Phi$   |   `\phi`, `\Phi`   |        $\varphi$        |       `\varphi`       |
|           $\chi$            |          `\chi`           | $\psi$, $\Psi$ | `\psi`, `\Psi` | $\omega$, $\Omega$ | `\omega`, `\Omega` |       $\Upsilon$        |      `\Upsilon`       |

## 特殊符号显示

|  符号  | 代码 |  符号  | 代码 |       符号       |      代码      |      符号      |      代码      |     符号     |     代码     |
| :----: | :--: | :----: | :--: | :--------------: | :------------: | :------------: | :------------: | :----------: | :----------: |
| $\$$ | `\$` | $\%$ | `\%`  |      $\{$      |      `\{`      |     $\}$     |      `\}`      |     $\_$     |     `\_`      |
|  $\#$  | `\#` |  $\&$  | `\&` | $\text{\^{x}}$ | `\text{\^{x}}` | $\text{\~{x}}$ | `\text{\~{x}}` | $\backslash$ | `\backslash` |

## 常用符号

|  符号  | 代码 |  符号  | 代码 |  符号  | 代码 |  符号  | 代码 |  符号  | 代码 |
| :----: | :--: | :----: | :--: | :----: | :--: | :----: | :--: | :----: | :--: |
| $\infty$ | `\infty` | $\nabla$ | `\nabla` | $\triangle$ | `\triangle` | $\surd$ | `\surd` | $\partial$ | `\partial` |
| $\prime$ | `\prime` | $\forall$ | `\forall` | $\exists$ | `\exists` | $\in$ | `\in` | $\ni$ | `\ni` |
| $\not=$ | `\not=` | $\not\subset$ | `\not\subset` | $\subset$ | `\subset` | $\supset$ | `\supset` | $\subseteq$ | `\subseteq` |
| $\supseteq$ | `\supseteq` | $\cup$ | `\cup` | $\cap$ | `\cap` | $\leq$ | `\leq` | $\geq$ | `\geq` |

## KaTeX 公式对齐

在 Markdown 中可使用 `aligned` 环境对齐多行公式：

```latex
\begin{aligned}
(a+b)^2 &= a^2 + 2ab + b^2 \\
a^2-b^2 &= (a+b)(a-b)
\end{aligned}
```

渲染效果：

$$
\begin{aligned}
(a+b)^2 &= a^2 + 2ab + b^2 \\
a^2-b^2 &= (a+b)(a-b)
\end{aligned}
$$

`&` 标记对齐位置，`\\` 换行。单独的 `$$` 代码块应放在行首，块内不要混入 Markdown 标题或普通文本。并非所有 LaTeX 宏都受 KaTeX 支持，可先查阅文末的 KaTeX 支持列表。

## 运算符号

| 符号 | 代码 | 符号 | 代码 | 符号 | 代码 | 符号 | 代码 |
| :--: | :--: | :--: | :--: | :--: | :--: | :--: | :--: |
| $\times$ | `\times` | $\div$ | `\div` | $\pm$ | `\pm` | $\mp$ | `\mp` |
| $\oplus$ | `\oplus` | $\otimes$ | `\otimes` | $\odot$ | `\odot` | $\sum$ | `\sum` |
| $\prod$ | `\prod` | $\coprod$ | `\coprod` | $\int$ | `\int` | $\oint$ | `\oint` |

## 参考

[常用数学公式和符号 - 知乎](https://zhuanlan.zhihu.com/p/464237097)
[Katex支持功能](https://katex.org/docs/supported.html)
[Katex支持列表](https://katex.org/docs/support_table.html)

