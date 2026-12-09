# $1-\cos^\alpha x$ 等价无穷小补充

日期：2026-12-09

## 操作记录

用户上传截图（$1-\cos x\sim x^2/2$），问「cos 为 α 次方时右侧为什么是 $\frac\alpha2x^2$」。已在 `LimitMethods/EquivalentInfinitesimal.md` 新增「## 幂次推广：$1-\cos^{\alpha}x$」（位于常用等价 tip 之后、幂指型推广之前）。

## 推导核心

$1-\cos^\alpha x=-[(1+u)^\alpha-1]\sim-\alpha u=\alpha(1-\cos x)\sim\frac\alpha2x^2$，其中 $u=\cos x-1\to0$。三次等价串起来用。

## 补充要点

- 特例：$1-\cos^2x\sim x^2$、$1-\sqrt{\cos x}\sim x^2/4$、$1-\cos^3x\sim\frac32x^2$
- warning：$1-\cos^\alpha x$（阶 2，系数 α/2）≠ $(1-\cos x)^\alpha$（阶 $2\alpha$，等价 $(\frac{x^2}2)^\alpha$）
- 例题 $\lim\frac{1-\cos^3x}{x^2}=\frac32$
