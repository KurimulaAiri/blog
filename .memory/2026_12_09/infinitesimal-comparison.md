# 无穷小的比较补充

日期：2026-12-09

## 操作记录

用户要求补充无穷小的比较（高阶、等价、同阶等）。原文章只有等价表，没有比较的分类。已在 `LimitMethods/EquivalentInfinitesimal.md` 开头新增「## 无穷小的比较」，并把 `FunctionLimitsAndContinuity.md` 的索引行同步加上「无穷小比较」。

## 新增内容

- 判定表：$\lim\frac{\alpha}{\beta}=0$（高阶 $o$）、$=\infty$（低阶）、$=c\ne0,c\ne1$（同阶 $O$）、$=1$（等价 $\sim$）、不存在（无法比较）
- $k$ 阶无穷小定义 $\lim\frac{\alpha}{\beta^k}=c\ne0$；例：$1-\cos x$ 2 阶、$x-\sin x$ 3 阶、$1-\cos^\alpha x$ 仍 2 阶
- note：$o$ / $O$ / $\sim$ 三个记号区别，等价 ⊂ 同阶
- 主部三条运算规律：相加取低阶、相减可能升阶（等价代换在加减中失效的根源）、乘除阶数相加
- tip：比较本质是比「最低阶」

## 注意

- 比较必须在同一极限过程，且 $\beta$ 在去心邻域非零
