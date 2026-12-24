# Unsleep 在哪些供电状态下允许运行？

旧版选择在供电信息不足时保护电量。按[原设计](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md)从上到下取首个匹配项。禁止时拒绝开启，运行中则立即停止。

| 条件 | 结果 |
| --- | --- |
| 读取失败 | 禁止，状态未知 |
| 已插电或明确无电池 | 允许 |
| 供电来源或电量未知 | 禁止，状态未知 |
| 电量 ≤ 保护线 | 禁止，低电 |
| 电量 > 保护线 | 允许 |

## 先处理旧线，再处理新线

默认 20%，只接受 10%、20%、30%。停止时也可改。拒绝非法值，重选不写盘。开启前、电源变化和改线时采样。先按旧线处理读数，再保存新选择。若仍运行，立即按新线复判。对照[调低保护线的旧观察](unsleep-observations.md)。

运行时采样间隔不得超过 5 秒。记录实际采样时间。若事件处理阻塞 6 秒，最后停因正确也不能证明按时检查。用[短暂低电反例](independent-evidence.md)检查中间状态。

## Windows 的未知值

按 [SYSTEM_POWER_STATUS](https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-system_power_status) 分字段解释。BatteryFlag 为 255 时未知，其中也含 128 位。先排除未知，再判断无电池。BatteryLifePercent 的 0 是有效读数，255 才表示未知。读取成功且已明确插电时，按表独立放行。

[↩ 瓶中小人](README.md)
