# 怎样让 CMD 启动时只显示五项系统信息？

安装 fastfetch。在 XDG_CONFIG_HOME 下创建 fastfetch 目录。备份原配置。将以下内容写入 config.jsonc。

```bat
notepad "%XDG_CONFIG_HOME%\fastfetch\config.jsonc"
```

```json
{
    "logo": {
        "type": "none"
    },
    "display": {
        "separator": "  ",
        "key": {
            "width": 9
        }
    },
    "modules": [
        "os",
        "kernel",
        "uptime",
        "cpu",
        "memory"
    ]
}
```

## 先单独验证

```bat
fastfetch --config "%XDG_CONFIG_HOME%\fastfetch\config.jsonc"
```

应只显示系统、内核、运行时间、处理器和内存。检查是否隐藏了标志和色块。若输出不符，先核对配置路径。验证通过后，把同一条命令放在 start.cmd 的 clink inject 之前。

## 来源与证据

示例来自作者曾用的 fastfetch 配置。先用上面的命令核对五项输出，再在新 CMD 窗口比对启动输出。未在全新安装上复测。

## 关联

- [如何把 CMD 配置、历史和数据分开？](windows-cmd-clink-xdg.md) 单独运行成功后，核对启动脚本中的调用位置。
- [恢复配置时怎样识别部署后的手工修改？](restoring-settings.md) 部署五项输出后又手工增减了字段。只凭原配置的备份，能认出这些改动吗？

[↩ 瓶中小人](README.md)
