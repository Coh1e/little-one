# 关闭输入后，为什么还要读取子进程输出？

关闭标准输入的写端只表示数据已送完。子进程仍可输出结果。进程退出后，管道里也可能还有数据。

## 分别确认三个结果

1. 写入期间并行读取标准输出和已重定向的标准错误。分开保存两路数据。只写不读可能使双方都在等待管道空间。
2. 送完输入后关闭写端。继续读取两个输出流，直到各自返回文件结束标志（EOF）。二进制协议按字节读取。
3. 单独收集进程退出码。按工具约定判断是否成功。

## 检查最后一个字节

| Termole 会话测试的步骤 | 预期 |
| --- | --- |
| 写入十六进制 00 FF 80 0D 0A 1B，保持写端打开 | 原样读回六个字节。进程仍在运行 |
| 关闭写端 | 标准输出末尾增加星号（2A） |
| 读取退出状态 | 退出码为 23。诊断只进入标准错误 |

另一个用例通过独立终端在 EOF 后接收按键 k。预期输出为 FF 6B 00，退出码为 52。只有标准输入的程序无法从已关闭的管道接收按键。

另测大输出。让子进程在读取下一批输入前写出大量数据。设置等待上限并核对总字节数。单个星号不足以验证管道写满时的行为。

## 来源与证据

- Termole `6762dce` · [Applet 的标准流和退出约定](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/docs/design/applet.md#L3-L20)。同项目的 [Pipe 动作](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/docs/design/pipe.md#L3-L10)只负责单向发送终端文本。
- [会话测试](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/src/session.zig#L768-L819)检查回显、诊断分流、末尾星号和退出码。[交互探针](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/tests/hosted.zig#L555-L598)与[调用方断言](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/tests/hosted.zig#L617-L709)另查 EOF 后的按键和输出。

以上为固定版本的用例和预期。收录时未重跑测试，大输出场景是扩展验证建议。

## 关联

- [取消之后收到成功回调怎么办？](late-success-after-cancellation.md) 若调用方取消等待，检查迟到的结果是否带来外部影响。
- [目标文件收到本次写入的字节了吗？](checking-write-bytes.md) 把输出保存到文件后，核对目标字节。

[↩ 圣殿](README.md)
