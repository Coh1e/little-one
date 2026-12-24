# 勾选常亮后，屏幕为什么仍可能熄灭？

把人的选择、在途申请、已确认的请求和实际效果分开。按[旧版行为](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md)，只有[会话](unsleep-session.md)活跃、已选常亮、确认目标会话解锁、系统防睡已生效、屏幕请求既未生效也不在途时，才申请一次常亮。

锁屏或锁态未知时只撤常亮，保留选择、系统请求和期限。取消勾选还要清除选择。解锁时重新判断。在途时取消再勾选也不重复申请。已选但未施加时显示未生效。[会话通知](https://learn.microsoft.com/en-us/windows/win32/termserv/wm-wtssession-change)带会话标识。其他会话解锁不能证明目标已解锁。

运行中申请失败或仅撤常亮失败，旧版停止整个会话，报告原因，不循环重试。完整释放失败时两项都显示释放未确认。另见[迟到的成功](late-success-after-cancellation.md)。

## 换用计数请求时

[PowerSetRequest](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-powersetrequest) 对指定对象和请求类型增加计数。[PowerClearRequest](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-powerclearrequest) 减少一次。若锁屏时释放结果不明，先前份额可能仍在。解锁后盲目再加一次，随后减一次可能留下余额。旧核心发出一次全撤，不能证明平台计数归零。

在 Modern Standby 设备上使用电池时，系统睡眠超时到期 5 分钟后，Windows 会终止 SystemRequired 和 ExecutionRequired 请求。按上面的 PowerSetRequest 文档确定起算点。别从申请时刻开始算，也别推广到显示请求。应用不限时仍需核实[实际下载效果](windows-download-awake.md)。请求失效后如何提示、怎样处理剩余显示请求，需要单独决定。

[↩ 瓶中小人](README.md)
