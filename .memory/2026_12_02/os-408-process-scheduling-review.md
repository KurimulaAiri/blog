# 408 操作系统 进程/线程/调度/同步/死锁 审校记录（2026-12-02）

## 范围
- src/art/learning/master/major/OperatingSystem/Process.md
- Thread.md / Scheduling.md / ProcessSynchronizationAndMutualExclusion.md
- ProcessSynchronizationMutualExclusionRelatedIssues.md / Deadlock.md

## 结论
整体质量较高（大量加了"某些系统/通常"限定），仅少量确定错误：

1. Deadlock.md:84 SPOOLing 打印数据应进"输出井"，文中写成"输入井"。
2. ProcessSynchronizationMutualExclusionRelatedIssues.md:531 误判"奇数先左、偶数先右"会成环；该法即王道教材给出的正确解法之一。
3. Process.md:370 直接通信接收时应从"Q 的消息队列"取消息，文中写成 P 的队列（与上一步矛盾）。
4. ProcessSynchronizationMutualExclusionRelatedIssues.md:553-554 trylock 代码块末尾多出两条无配对 V，会导致信号量计数上溢。
5. Deadlock.md:248 小标题"安全算法"实为银行家算法第③步的试探分配，不是 Work/Finish 安全性算法。
6. ProcessSynchronizationAndMutualExclusion.md:412 说获取不到锁"会被阻塞"，与同页忙等待 acquire() 及"缺点忙等待"矛盾。
7. Process.md:167 索引方式应为"按状态分别建就绪索引表/阻塞索引表"，文中"维护一个索引表"不准确。
8. ProcessSynchronizationAndMutualExclusion.md:473-476 wait(int s) 形参与全局 S 混用，while(s<=0) 判据永不变化。

## 注意
Scheduling.md 的各类调度算例（FCFS/SJF/SRTN/HRRN/RR/MFQ）数值均已复核无误；Thread.md 未发现概念错误。
