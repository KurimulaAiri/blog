# 2026-12-07 补充：结论 1) 2) 3) 的证明

## 来源

课堂截图第二条/第三条：
- 2) $\lim\frac{f}{g}$ 存在，$\lim g=0\Rightarrow\lim f=0$
- 3) $\lim\frac{f}{g}=A\neq0$，$\lim f=0\Rightarrow\lim g=0$

用户要求：**加上证明**。

## 统一套路

三条都归结为一个思路：**把要求的量用「已知量 × / ÷ 已知量」反解**，能不能除过去只看
"除过去那个东西的极限是否非零"。核心恒等式：

$$f=g\times\frac{f}{g}\qquad\left(g\neq0\right)$$

- 证 1) 正向：乘积法则 $\lim fg=\lim f\cdot\lim g=A\lim g$；
  反向：$g=\frac{fg}{f}$，分母 $A\neq0$，商的法则 → $\lim g$ 由 $\lim fg$ 决定。
- 证 2)：$f=g\cdot\frac fg$，设 $\frac fg\to L$（有限），则 $\lim f=0\cdot L=0$。
  直观：有界 × 无穷小 = 无穷小。
- 证 3)：反解 $g=\frac{f}{f/g}$，分母 $A\neq0$，$\lim g=\frac{0}{A}=0$。

## 强调的三个前提（笔记里用 caution/warning 写了）

1. 2) 的"存在"必须是**有限数**，否则反例：$f\equiv1$、$g=x$，$\frac fg\to\infty$、$g\to0$，但 $f\to1\neq0$。
2. 3) 的 $A\neq0$ 必需，否则反例：$f=x$、$g\equiv1$，$\frac fg=x\to0$，$f\to0$，但 $g\to1\neq0$。
3. 恒等式只在 $g(x)\neq0$ 的去心邻域成立，不影响极限结论。

## 写入位置

`src/art/learning/master/math/FurtherMathematics/FunctionLimitsAndContinuity.md`
→「非零因子可先求极限」之后，新增 `### 结论 1) 2) 3) 的证明`（约 55 行），
末尾一句记忆口诀：$f=g\times\frac fg$，三个量中"商 + 其中一个"的极限确定即可算第三个。

## ★ 空产物问题第二次复现（重要）

这次用 Edit 工具直接写这个 md（Z: 网络盘），**产物又一次变成 35 字节**
（`FunctionLimitsAndContinuity.html.vue`，10:16:17 HMR），页面随即空白。

修复方式（本次采用）：

```bash
cd /opt/kurimula-airi/blog/src/art/learning/master/math/FurtherMathematics
cp FunctionLimitsAndContinuity.md .flc.tmp && mv .flc.tmp FunctionLimitsAndContinuity.md
```

`cp` 写临时文件不碰被监控的文件，`mv` 是原子 rename → watcher 收到 change 时读到的必然是完整内容。
3 秒后产物 564986 字节，恢复正常。

**结论：改这个仓库的任何 md 之后，必须检查 `.temp/pages/.../*.html.vue` 是否掉到几十字节；
掉了就 cp+mv 触发一次。** 前一次（09:34）Edit 恰好没踩中，属运气，不是安全。

## 验证

- 产物 564986 字节，含新小节
- headless DOM：`class="katex-error"` = **0**，证 1/2/3、warning 容器、口诀句全部命中
- 行尾 LF（与仓库一致），`git diff` 该文件 +323 行、0 删除
