# 取消之后收到成功回调怎么办？

先检查请求是否改变了外部状态。只读查询过期时可以丢弃结果。请求已经取得资源时，按用户当前意图决定保留哪些资源。

## 延迟一次常亮请求的结果

Unsleep 分别请求系统防休眠和屏幕常亮。让系统防休眠先生效。暂缓返回常亮结果。在每种状态下注入同一份成功结果。

| 回调到达时的状态 | 预期动作 | 应保留的状态 |
| --- | --- | --- |
| 仍在运行、已解锁且仍需常亮 | 确认常亮 | 两项请求都有效 |
| 锁屏 | 只撤销常亮 | 防休眠、截止时间和常亮偏好 |
| 用户取消常亮 | 只撤销常亮 | 保留防休眠和截止时间。清除常亮偏好 |
| 用户已停止 | 再次释放两项请求 | 会话保持停止 |

## 执行前再检查

只撤销常亮的动作会再次请求系统防休眠。如果排队后会话停止，改为释放两项。模拟释放失败。界面应显示「未确认」。

只读对照可用 www-kdbx 的备份列表。关闭视图会改变视图编号。旧查询不得更新新视图。

若允许并发会话，在旧回调到达前启动新会话。检查旧请求的清理操作是否误释放新资源。单次请求测试不覆盖这种情况。

## 谁还能执行清理？

区分会话停止、本次持有已确认释放、所有持有者均已释放。[计数请求](unsleep-requests.md)减一次后仍可能有余额。如果进程在清理前消失，正常退出路径无法证明剩余效果。另查平台回收了什么，还有谁在持有。先对照[独立持有者](windows-download-awake.md)，再判断效果归谁。

## 来源与证据

- Unsleep `0c580ec` · [请求状态与故障规则](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md#L24-L64)、[结果处理与释放判断](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/src/core/model.c#L450-L521)和 [Windows 调用](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/src/win32/app.c#L312-L360)。
- [锁屏用例](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/tests/test_c4_lock_sleep.c#L107-L128)和[停止用例](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/tests/test_c5_failure.c#L249-L269)手动注入迟到的结果，检查模型排出的动作。该版 Windows 实现同步回填调用结果。[项目记录](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/plan/README.md#L5-L14)中实机电源行为仍待复验，不能由模型测试推断 Windows 实际发生过相同时序。
- www-kdbx `02a8345` · [关闭视图和丢弃过期列表结果](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L86-L112)。收录时核对了以上实现和用例，未重跑测试。

## 关联

- [怎样避免自动化撤销用户的操作？](automation-feedback-loops.md) 释放资源又触发了通知。怎样认出自己的清理动作，同时保留用户刚发出的新指令？
- [关闭输入后，为什么还要读取子进程输出？](reading-after-stdin-eof.md) 取消等待不保证操作停止。同样，关闭输入后，子进程还有哪些结果没交出来？
- [正文没变时，哪些索引结果可以复用？](refreshing-backlinks.md) 同样是取消操作，为什么扫描到一半的结果可以丢弃，已经生效的常亮请求却需要处理？

[↩ 瓶中小人](README.md)
