# 博客如何切换浅色与深色并保持可读性？

## 产品要求

首次访问跟随系统。读者选择主题后，两种语言共用选择。按钮提示下一步能切换到什么主题。没有脚本时隐藏按钮，保留系统配色。

## 当前实现

在页面首次绘制前读取 localStorage 的 appearance。只接受 light 或 dark。用根元素的 data-theme 覆盖系统 color-scheme。没有有效值时监听系统变化。点击时先切换页面，再尝试保存。存储不可用时本次切换仍生效。浅色显示月亮，深色显示太阳。同步更新按钮的标题和可访问名称。

bg、ink、body、muted、accent 依次取[素笺](sujian.md)的纸面、标题、正文、辅助信息、链接与焦点。本站另用以下浅色和深色值。

```text
highlight  #f2dcce #57372e
rule       #dedbd3 #44433f
code       #f1efe9 #252523
```

## 验证

在 bg 上检查 ink、body、accent、muted。在 highlight 上检查 ink、accent。在 code 上检查 body、muted、accent。两种主题共 18 对，每对至少 4.5∶1。细线颜色不用于正文。再用[阅读验收](blog-access.md)检查实际焦点和禁用存储时的行为。
