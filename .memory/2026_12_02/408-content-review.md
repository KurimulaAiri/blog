# 2026-12-02 408 笔记概念错误审查与修复

## 范围

- 计算机网络（24 篇）、数据结构（6 篇）、操作系统（24 篇）重点核查
- 核对方式：逐段阅读高风险章节 + 逐条验算公式/示例 + 子代理辅助审计（结论均人工复核）
- 构建验证：临时目录 `pnpm install --frozen-lockfile && pnpm docs:build`，189 页构建成功

## 已修复（计算机网络）

| 文件 | 问题 | 修复 |
| --- | --- | --- |
| ErrorCorrectionCoding.md | “可检测所有奇数个错误”缺少生成多项式含 $x+1$ 的前提；称 CRC“具有一定纠错能力” | 补充前提；明确 CRC 属检错编码，通常丢弃重传 |
| ErrorCorrectionCoding.md | 校验位位置写成 $i=0..k-1$ 放在 $H_{2^i}$，与后文 P1→H1 矛盾 | 改为 $i=1..k$ 放在 $H_{2^{i-1}}$ |
| ErrorCorrectionCoding.md | 检错/纠错区分未说明“最多 2 位错误”前提 | 补充前提说明 |
| FunctionalityOfTheNetworkLayer.md | 闭环拥塞控制写成“通过 ICMP 传递拥塞信息、调整路由表” | 改为监测队列/丢包，调整发送速率与转发策略；注明源点抑制已废弃 |
| IPv4.md | 子网划分树“高度不超过 $h-1$”会导致只剩 1 位主机号 | 改为 $h-2$ |
| IPv4.md | 路由器转发流程缺 TTL 减 1 与重算首部校验和 | 已补充 |
| IPv4.md | “ARP 是链路层协议”与 408 口径不符 | 改为教材通常归入网络层，报文封装在链路层帧中 |
| ServicesProvidedByTheTransportLayer.md | cwnd=12 超时后写 ssthresh=12，且“8 翻倍 16”自相矛盾 | 改为 ssthresh=6，慢开始 1→2→4→6 后进入拥塞避免 |
| ApplicationLayer.md | “第一个/最后一个标签不能是减号”表述错误；顶级域名处“服务”为错字 | 改为每个标签首尾不能是减号；“第一部分” |

## 已修复（数据结构）

| 文件 | 问题 | 修复 |
| --- | --- | --- |
| Algorithm.md | 大 O 定义写成极限等于常数 k（这是 Θ） | 改为存在常数 C、n0 使 T(n) ≤ C·f(n) |
| Algorithm.md | 乘法准则示例把加法 $n^3+n^2\log n$ 当乘法 | 换成嵌套循环示例，并注明加法用加法准则 |
| Algorithm.md | 比较 $n^3$ 与 $n^2\log n$ 后结论写成 $O(n)$ | 改为 $O(n^3)$ |
| Algorithm.md | “多层循环只看最深层”缺前提 | 补充嵌套循环、独立边界前提 |
| Algorithm.md | $S(n)=O(1)$ 直接等同原地工作 | 改为“辅助空间为常量级”才叫原地工作 |
| Stack.md | “两栈顶指针差值就是栈中元素个数”错误 | 改为空闲单元 $top_2-top_1-1$，元素总数 $(top_1+1)+(MAXSIZE-top_2)$ |

## 已修复（操作系统）

| 文件 | 问题 | 修复 |
| --- | --- | --- |
| Memory.md | 物理地址写成 `P × 块大小 + W`，把页号当块号 | 改为块号 b：`b × 块大小 + W` |
| Memory.md | $2500\%1024$ 写成 425，且 8×1024+425≠8644 | 改为 452，结果 8644 |
| Memory.md | 邻近适应优点写成首次适应的“优先低地址” | 改为从上次位置继续扫描、减少查找开销 |
| VirtualMemory.md | CLOCK 示例：页 0 已被淘汰后下一步却“命中” | 修正后两行，缺页 7 次、置换 4 次 |
| ArchitectureOfTheOperatingSystem.md | 微内核缺点写成“内核内各功能不能直接调用” | 改为内核外的功能模块需消息传递 |
| SystemCall.md | 系统调用分类“进程管理” | 改为“进程通信” |
| TheOperatingMechanismOfTheOperatingSystem.md | 称“内存清零”不作为特权指令通用例子 | 按 408 教材口径列为特权指令典型例子 |
| Signal.md | “某进程向该进程传递信号”主体错误 | 改为另一进程或内核向该进程发送 |
| Deadlock.md | SPOOLing 打印数据写入“输入井” | 改为“输出井” |
| Deadlock.md | 试探分配步骤标题误作“安全算法” | 改为“试探分配（预分配）” |
| Process.md | 直接通信接收消息从 P 的队列取出 | 改为从 Q 的队列取出 |
| Process.md | 索引方式写成维护“一个索引表” | 改为按状态建立多张索引表 |
| ProcessSynchronizationAndMutualExclusion.md | 互斥锁“被阻塞”与忙等实现矛盾 | 改为忙等（自旋） |
| ProcessSynchronizationAndMutualExclusion.md | wait/signal 形参 s 为值传递导致死循环/失效 | 统一改为 `int S` |
| ProcessSynchronizationMutualExclusionRelatedIssues.md | 误称“奇数先左、偶数先右”会死锁 | 改为教材标准正确解法 |
| ProcessSynchronizationMutualExclusionRelatedIssues.md | trylock 成功/失败分支后又无条件 V 两次，重复释放 | 删除多余 V 与重复“思考” |

## 说明

- 子代理在工作区额外生成了 `os-408-memory-review.md`、`os-408-process-scheduling-review.md` 两份审计记录（位于 .memory/2026_12_02/）。
- `.memory/` 与 `pnpm-workspace.yaml` 目前为未跟踪文件。
