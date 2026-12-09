# 对数不等式补充

日期：2026-12-09

## 操作记录

用户手写图片：$\frac{x}{1+x}<\ln(1+x)<x$，要求补充该基本不等式。

对应文章：`src/art/learning/master/math/FurtherMathematics/EquationsAndInequalities.md`「几种基本不等式」一节，作为第 8 条追加（接在柯西不等式之后、二次函数不等式之前）。

## 新增内容

- 陈述：$x>0$ 时 $\frac{x}{1+x}<\ln(1+x)<x$；注明 $-1<x<0$ 时两不等号同时反向
- details 证明：构造 $f=\ln(1+x)-x$、$g=\ln(1+x)-\frac{x}{1+x}$，求导判单调，与 $f(0)=g(0)=0$ 比较
- tip 用途：放缩 $\ln$ 标配、数列求和估计、拉格朗日中值定理直接结论、与 $\ln(1+x)\sim x$ 呼应

## 注意事项

- 该节编号列表为 1~7（7 为柯西不等式，原文误写"某西"），新增条目沿用编号 8
- 遵循项目规范：hint 容器（details/tip）、`==高亮==`、KaTeX
