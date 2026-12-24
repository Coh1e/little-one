# 中文输入法怎样避免重复上屏？

编辑器每轮组合最多提交一次。用组合状态识别本轮输入。两轮输入可以产生相同文字。

## 重放一轮组合

www-editor 浏览器版使用独立的临时输入框。普通键盘输入走另一条路径。

| 事件 | 编辑器的动作 | 本轮累计提交次数 |
| --- | --- | --- |
| compositionstart | 开始组合 | 0 |
| compositionupdate 返回 pin | 只更新预编辑文字 | 0 |
| compositionend 返回「拼音😀」 | 先结束组合，再提交结果 | 1 |
| 再次收到结束事件，文字不同 | 忽略该事件 | 1 |
| 随后收到 input | 清理临时输入框 | 1 |

## 检查是否漏字

- 连续两轮确认「好」。正文应为「好好」。
- 选中原文后开始组合。以空结果结束。预编辑文字应消失。原文应保留。
- 再次选中原文并确认替换。撤销一次应恢复原文。

若编辑器通过 input 接收粘贴或普通文字，保留这些路径。合成事件只能验证处理顺序。用真实输入法另查焦点、候选窗位置和移动端软键盘。

## 来源与证据

- www-editor `62ee07b` · [事件处理与绑定](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/src/app/browser_ime.c#L27-L82)和[输入路径与验证范围](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/docs/design/architecture/layers.md#L26-L36)。该版浏览器输入桥接依赖 Emscripten 7.0.5。
- [Node 事件测试](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/test_browser_ime.c#L33-L59)重复 100 轮，断言每轮只提交一次。[浏览器探针](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/browser_ime_dom.c#L10-L59)另查焦点、组合事件和取消。项目记录区分了合成事件与实机输入，收录时未重跑测试。

## 关联

- [怎样判断两个文件是同一个文件？](file-identity.md) 输入时按组合轮次区分动作。保存后复制文件，哪些记录可以跟着内容走？
- [怎样避免自动化撤销用户的操作？](automation-feedback-loops.md) 相同文字不能证明重复提交。同一路径也不能证明重复移动。

[↩ 瓶中小人](README.md)
