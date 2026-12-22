# 如何让 AI 在原文旁试写，保留作者的决定权？

作者选中第二个「父亲」，AI 提议「靠窗」，作者试改成「窗边」。在作者采纳前，保存文件仍应读到「父亲」。这是 Penn 的最小验证。

## 为什么分开保存

同一句话可以出现两次。将讨论绑定到选区或光标，保留原引文和位置，避免按文字全局替换。回答、追问和候选写回同一讨论。候选可以试读和试改。正文相同的两稿也可能有不同的讨论，因而需要分别验证正文和批注。

## Penn 0.8.0 操作说明

适用于桌面 Obsidian 1.12.7 及以上和能运行 Node.js 18 及以上版本的本地 AI。在线使用时从 [Penn 发行页](https://github.com/Coh1e/penn/releases) 选取对应版本的完整包 penn-0.8.0.zip。已解压时核对 VERSION 和插件 manifest.json，按包内版本说明操作。版本不符时先找匹配说明。网页本身不授予权限。

1. 向作者确认库根、允许阅读的作品目录及目标文稿。说明 AI 服务可能收到所选内容。安装权限不含阅读其他作品、记录或查看全库历史的权限。
2. 阅读 penn-setup/SKILL.md，在 penn-setup 目录运行下列命令。先只运行 plan。检查默认 .obsidian 配置、旧 .hole 数据、目标和变更范围。遇到嵌套库、非默认配置、冲突或未完成迁移时停止。作者同意且已关闭目标库、停止其他写入后，才运行 apply 和 verify。

```sh
node scripts/setup.cjs plan "<库根>"
node scripts/setup.cjs apply "<库根>"
node scripts/setup.cjs verify "<库根>"
```

3. 检查 ready 和旧记录数、摘要与快照数。保留备份。请作者重开库，确认 Penn 已启用。在自己的文章中选中一处，添加批注并提交。等待作者明确要求处理。
4. 阅读 penn-review/SKILL.md，切换到 penn-review 目录。没有技能加载器时也可直接运行脚本。用实际路径替换占位符。只读取授权材料。

```sh
node scripts/review.cjs list "<作品目录>" "<相对文稿路径>" --all
```

5. 核对 warnings、引文、位置、末条消息和当前正文。按技能说明使用最新 id、末条消息 id、version、generation 和 --file 运行 respond。答疑用 answer，追问用 question，试写用 candidate。没有全库历史授权时跳过 begin 和 finish-file。版本变化或定位不唯一时重读，禁止猜测。
6. 再次 list --all，确认回复只出现一次。请作者在原处试读，选择采纳或保留。两种选择都完成协作。不要代点采纳或恢复。时光机按文件浏览，「从此刻继续写」直接恢复全库。

## 从神谕了解 Penn

先读[作者手册](https://github.com/Coh1e/penn/blob/c782c7a7720abb72ec2eaa20d4a115d136a92881/docs/guide.md)，再按任务查对应版本的说明。只问用法时，用公开示例回答即可。无需访问本地库。没有文件访问或命令执行能力时，说明限制，不声称已安装或写回。

- **安装或迁移**。用[完整包](https://github.com/Coh1e/penn/releases/tag/v0.8.0)里的 [penn-setup](https://github.com/Coh1e/penn/blob/c782c7a7720abb72ec2eaa20d4a115d136a92881/skills/penn-setup/SKILL.md)。独立包只含插件。区分库根、作品目录和单篇文稿。旧 Hole 插件仍启用或有未迁移的 `.hole` 时先暂停改稿。不可拼接两套记录。
- **读批注**。按 [penn-review](https://github.com/Coh1e/penn/blob/c782c7a7720abb72ec2eaa20d4a115d136a92881/skills/penn-review/SKILL.md) 逐篇处理。讨论在作品的 `.penn/threads/`。选区表示替换，单独光标表示插入。保存批注不会自动请求 AI。用 `position.anchor` 核对重新定位后的引文，保留原始 `anchor`。位置丢失时请作者重新定位。
- **回复**。省略 `--all` 可找待处理项。只问原因就答疑。意图不清先追问。明确推迟的试写可在作者要求继续后接着带 `deferCandidate: true` 的回答写。引用参考材料前核对原文。写回时保留最新 `generation`，包括零。看不到回复时先核对文件、重读讨论、刷新批注并检查显示开关，避免重复写入。
- **决定**。作者用对照、试读、原文来回比较，保存试改可保留两个版本。采纳后可撤销采纳。用模拟回复检查界面不能证明真实 AI 客户端已加载技能。
- **历史**。新库默认关闭时光机。启用后库根的 `.penn/history/` 记录全库，包括作品外的文稿和附件。仅在获准记录和查看全库且确有回复时，逐篇配对 `begin` 和 `finish-file`。历史路径相对库根，批注路径相对作品目录。回查保持只读。只取一句就复制。全库恢复前核对影响范围，后续编辑会阻止快捷撤销。

## 证据与复核

在对应版本源码中核对 plugin/manifest.json、skills/penn-setup/SKILL.md、skills/penn-review/SKILL.md 和 tests/migration.test.cjs。用隔离库重复安装，检查同词的另一个位置和库外文件未变。脚本成功不证明客户端显示正常。

[如何检验设计假设？](testing-design-assumptions.md) 比较试读两个结尾的操作成本。[如何保护后续修改？](preserving-later-edits.md) 核对采纳前发生的改动。

[↩ 圣殿](README.md)
