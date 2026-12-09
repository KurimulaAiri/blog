# 数学部分文章重构

日期：2026-12-09

## 目标

按「章节目录 + 逻辑顺序」重构 `src/art/learning/master/math`，用户确认：按章节建目录重组、三篇函数文章合并为一篇。

## 新结构

```
math/
├── README.md                    考研数学（板块表 + 学习顺序 + order 约定）
├── LinearAlgebra/README.md      线性代数（待补）
└── FurtherMathematics/          高等数学
    ├── README.md                章节导航 + 考纲提示 + Catalog
    ├── 00-Preliminaries/        00 预备知识（order 1/2/3）
    │   ├── CommonFormulas.md        （原 math/other.md 重命名，order 1）
    │   ├── EquationsAndInequalities.md（order 2）
    │   ├── CoordinateSystemAndItsTransformation.md（order 3）
    │   └── README.md
    ├── 01-FunctionsAndLimits/   01 函数、极限与连续
    │   ├── Function.md             合并版（order 101）
    │   ├── SequencesAndTheirMonotonicity.md（order 102）
    │   ├── FunctionLimitsAndContinuity.md（order 103）
    │   ├── LimitMethods/           （order 110，内部 10~50 不变）
    │   └── README.md
    └── 02-DifferentialCalculus/ 02 一元函数微分学
        ├── LagrangeMeanValueTheorem.md（order 201）
        └── README.md
```

## 合并与删除

- 新建 `01-FunctionsAndLimits/Function.md`：合并原 `Function.md`（零基础：幂指对三角反三角、对称、变换）+ `ConceptsAndCharacteristicsOfFunctions.md`（概念、反函数、复合/隐函数、四特性）+ `GraphOfFunction.md`（基本初等函数、交点例题）
- 合并后顺序：概念 → 反函数 → 复合/隐函数 → 四种特性 → 基本初等函数 → 反双曲函数 → 图像变换 → 对称 → 图像例题 → 重点例题
- 删除：`Function.md`(旧)、`ConceptsAndCharacteristicsOfFunctions.md`、`GraphOfFunction.md`、`Overview.md`（考纲提示并入 FurtherMathematics/README）
- `other.md` → `00-Preliminaries/CommonFormulas.md`，标题改「常用公式速查」，category 由「杂项」改为「高数」

## 链接修复

- EquationsAndInequalities 中 `./LagrangeMeanValueTheorem.md` → `../02-DifferentialCalculus/LagrangeMeanValueTheorem.md`
- 合并版 Function 中 `../other.md` → `../00-Preliminaries/CommonFormulas.md`
- LimitMethods 内部相对链接（`../FunctionLimitsAndContinuity.md`、`./BasicLimits.md` 等）随目录整体移动仍有效
- src/README.md 首页链接指向 `FurtherMathematics/`，仍有效

## 验证

- 自写 Node 脚本扫描全站 md 相对链接：`ALL LINKS OK`
- **构建验证失败**（非本次改动导致）：`pnpm docs:build` 报 `EPERM ... pnpm-workspace.yaml`（网络盘 UNC 不支持）；改用 `node node_modules/vuepress/bin/vuepress-vite.js build src` 报缺少 `@rollup/rollup-win32-x64-msvc`（node_modules 来自 Linux 安装）。本地无法构建，只能静态校验链接。

## 注意事项

- 目录名用 `00-`/`01-`/`02-` 前缀保证 sidebar 顺序，章节目录各带 README（title「00 预备知识」等）用于侧边栏可读标题
- order 约定：预备 1/2/3；第一章 101/102/103，LimitMethods 110；第二章 201（与 math/README 的说明一致）
- 后续新增章节按同样模式建目录 + README
