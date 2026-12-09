# 定积分定义求极限方法补充

日期：2026-12-09

## 操作记录

用户提供手写板书（方法 8：利用定积分定义求极限，例 44：$\lim\sum\frac1{n+i}$），要求补充该积分解法知识点。

原先 math 目录下没有积分相关文章，因此新建页面：

- 新增：`src/art/learning/master/math/FurtherMathematics/LimitMethods/DefiniteIntegralDefinition.md`（order 50，紧随泰勒公式）
- 更新：`LimitMethods/README.md` 方法总览表新增一行 + 「选择顺序」新增第 6 条（n 项连加先凑黎曼和）

## 知识要点（来自板书）

- 核心：$\int_0^1 f=\lim \frac1n\sum f(i/n)$；$[a,b]$ 上乘 $\frac{b-a}{n}$，取 $a+\frac{b-a}{n}i$
- 例 44：$\frac{1}{n+i}=\frac1n\cdot\frac{1}{1+i/n}\Rightarrow \int_0^1\frac{dx}{1+x}=\ln2$
- 板书左侧对照：直接放缩得 $\frac12\le S_n\le\frac n{n+1}\to1$，夹不出结果（已写入 warning）
- 板书右侧：由 $\frac1{1+x}<\ln(1+\frac1x)<\frac1x$ 对 $x=n+i$ 求和，裂项得 $\ln2-\frac1{2n}<S_n<\ln2$，也能夹出 $\ln2$（已写入 tip）

## 注意事项

- sidebar 为目录自动生成（.vuepress 中无硬编码 LimitMethods），新建 md 即自动进侧边栏
- 遵循项目规范：hint 容器、`==高亮==`、KaTeX、frontmatter
