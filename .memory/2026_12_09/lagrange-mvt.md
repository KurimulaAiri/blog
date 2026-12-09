# 拉格朗日中值定理知识点补充

日期：2026-12-09

## 操作记录

用户要求补充拉格朗日中值定理。math 目录此前只有极限、数列、函数、不等式等文章，==没有微分中值定理相关页面==，因此新建：

- 新增：`src/art/learning/master/math/FurtherMathematics/LagrangeMeanValueTheorem.md`（order 201，按「章节号+小节号」编号，归第二章）
- 更新：`EquationsAndInequalities.md` 第 8 条对数不等式的 tip 中，给「拉格朗日中值定理」加站内链接

## 文章结构

定理陈述（闭区间连续 + 开区间可导）→ 几何意义（切线平行割线）→ 与罗尔定理关系（辅助函数 $F(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a)$）→ 三种等价写法 → 三个推论（常值判定、单调判定、Lipschitz 估计）→ 三个例题（证 $\frac{x}{1+x}<\ln(1+x)<x$、$\mathrm e^x>1+x$、求 $\lim x\ln\frac{x+1}{x}$）→ 易错点（含柯西中值定理的区分）

## 注意事项

- 该项目 `order` 采用「章节号+小节号」：第一章 101/102/104，第二章用 201
- 之前对数不等式 tip 里提到中值定理但无链接，已补 `./LagrangeMeanValueTheorem.md`
- 遵循项目规范：hint 容器、`==高亮==`、KaTeX、frontmatter
