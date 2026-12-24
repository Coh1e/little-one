# Scoop 装好了，为什么 CMD 里 Ctrl+T 没反应？

适用于用 Scoop 安装工具、用 Windows Terminal 启动 CMD、用 Clink 加载 clink-fzf 的旧配置。人工排查时，先在出问题的窗口逐项验证。保留原配置，找到第一个不符合预期的结果再改。

## 用同一个文件验证

在空的练习目录放一个 `sample.txt`。以下命令逐行运行。

```bat
where.exe clink
where.exe fd
where.exe fzf
fd --type f
fd --type f | fzf
```

1. 找不到命令时，核对 Scoop 安装结果和新窗口的 PATH。出现多个路径时，先确认使用哪个版本。
2. 第一次搜索应列出样本。若没有，检查当前目录和忽略规则。管道中选中样本并回车，应输出文件名。这只验证了两个程序能配合。
3. 在同一窗口运行 `clink info`。对照启动命令里的 `--scripts`，确认脚本目录包含 `fzf.lua`。能运行 clink.exe 本身不能证明当前 CMD 已加载扩展。
4. 运行 `clink set fzf.default_bindings`。若设置不存在，先查扩展加载和版本。若为关闭，确认没有要保留的自定义绑定后，才用 `clink set fzf.default_bindings true` 启用。用同一配置档新建测试会话，保留原窗口。
5. **人工验收**　输入 `echo `，保留空格，按 Ctrl+T，选中样本并回车。检查文件名是否出现在待执行的命令中。若选择框打开但缺少样本，检查 `FZF_CTRL_T_COMMAND`。若完全没有响应，检查终端是否截获按键。

## 来源与证据

旧配置把安装程序、加载 Lua 扩展和启用按键绑定分成三步。请分别核对命令路径、脚本目录和绑定值。作者后来将命令行工具迁出了 Scoop。以上步骤未在全新安装上复测。

## 关联

- [如何把 CMD 配置、历史和数据分开？](windows-cmd-clink-xdg.md) 对照配置档如何启动 start.cmd 和指定脚本目录。
- [怎样在 Clink 中搜索文件、历史和目录？](clink-search.md) 补齐缺少的扩展，核对文件搜索条件。

[↩ 瓶中小人](README.md)
