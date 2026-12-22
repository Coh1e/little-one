# Penn 换会话后，怎样找回仍然有效的写作约定？

先定位旧讨论，再核对现稿与后来的作者回复。交接摘要能指路。决定是否仍然有效，要看作者说过什么，适用于哪里，后来又改了哪一部分。

## 先确定阅读范围

[首次协作与目录设置](penn.md)说明怎样找到同一篇文稿。换会话先确认本次可读范围。接手一部长篇，先问作者要解决什么问题。确认当前稿次、目录顺序、正文与大纲的区别。按需跟踪人物目标、关系、线索、未解问题和作者有意保留的歧义。说明读过哪些章节，哪些仍未读。

Penn 0.18.0 的单篇参数只筛选结果。脚本先读作品内讨论，还可能读取候选引用的文件。只准看一篇且不能覆盖这些读取时，用作者提供的片段和讨论摘录回答。不要自行查全作或历史。

## 怎样从旧讨论找到一条决定？

以下用虚构小说《夜班》练习。问题是「第十七章，阿棠能否认出两下铃？」。

1. 在授权范围内，从 `penn-review` 运行 `node scripts/review.cjs list "作品目录" "正文/第十七章.md" --all`。普通查询可能略过已答复的决定。核对警告、原引文、重新定位后的文字、邻文和最后一条消息。
2. 先找作者点名的出处。再换用人物旧称、物件、动作和改口用语，例如「小女儿」「铃」「留门」「原来那条不算」。同时找反例。批注可能只圈了「纸破了」，理由写在回复里。
3. 全作可读且需要扩大查找时，省略文件参数并保留 `--all`。这会返回相关文稿全文和讨论。先在本地筛路径、引文、消息正文及候选的参考资料。仅带回文件、讨论 ID、短引文和匹配的说话人。大作品按章定位。无批注的章节可能不在结果中。按作者目录读，不沿返回顺序推断章序。
4. 按路径和讨论 ID 回到原处，核对上下文、发言人、时间、后续补答与采纳动作。AI 提到一条规则时，回找作者原话。没找到就说明检索范围和缺口。

## 新旧说法冲突时怎么办？

| 证据 | 当前判断 |
| --- | --- |
| 人物卡写「阿棠从小懂暗号」 | 先查现稿与作者补答 |
| 作者在十七章说「这一条过期，二十章才懂」 | 这条旧设定被取代。其余人物资料仍需分别判断 |
| 作者后来问「要不要提前到十五章？」 | 方案待定。原决定仍是本轮依据 |
| AI 猜「她已经听过一次」 | 推测。不能写成既定事实 |

同一范围内，明确修正可以取代旧决定。文件修改日期不能代替作者表态。两条决定仍然冲突时，指出两处原话，问一个能决定怎么写的问题。不要擅改设定。

第二章父亲按了柜台下的铃。十七章阿棠在剪辑室听录音。读者能听出呼应，人物未必知道含义。把柜台写进剪辑室还需要新的依据。每次复用具体细节，检查时间、地点、在场者、叙述视角及声音的来源。

## 怎样逐渐认识作者？

第六章作者说「阿棠这条线尽量让动作收尾，小满说话不受这个限制」。十八章小满说「我怕。我怕你那头已经没人了」。先读出停顿的效果，再判断是否要删。不要把阿棠的约定变成所有人物的禁令。

记录判断时区分作者明说、作品惯例与临时推测。核对原话所在的稿次、文体、人物、原因、例外和后来选择。旧作只供比较。作者纠正「这里没有柜台」可能针对事实。若又说「这句别添东西」，才有这句的范围限制。两者都不能证明作者讨厌物件描写。遇到新方向，缩小或撤回旧推断。没有授权不建立个人档案。

## 作者改口会影响哪些候选？

以下能力需要 0.18.0 配套的插件和技能。0.8.3 没有决定关联。旧候选仍用前面的检索方法找证据。

### 让候选带上原话

《末班船》里，第二十章作者确认「那个女人是姑姑」。第八章作者说「他还没认出她」。第二章另有约定「没认出就问一句，认出了直接叫一声」。第四十二章的候选「您找谁？」依赖后两条。人物关系决定认出以后该怎么叫。只关联真正影响这次试写的消息。

在 `penn-review` 里给 `respond ... candidate` 追加 `--decision 来源讨论ID 作者消息ID 来源已读末条ID 影响说明`。每个来源各写一次。取同一来源讨论的 `id`、作者发言的 `id` 和读完时最后一条消息的 `id`。末条可以是 AI 的回复。读完后有新消息就重读，不直接替换标识。每条关联会把作者消息全文、时间、来源和理由保存到目标讨论。先确认允许这样引用。正文依据仍用 `--basis`。

### 接手时先查变动

在作品讨论全部获准时，运行以下只读查询。先检查 `warnings`。全作未关联候选数见 `unlinked`。

```sh
node scripts/review.cjs impacts "作品目录"
node scripts/review.cjs impacts "作品目录" "第八章来源讨论ID"
node scripts/review.cjs impacts "作品目录" "第八章来源讨论ID" "原作者消息ID"
```

第一条找有后续作者消息或无法核实来源的关联。后两条查指定讨论或原决定的所有引用，包括无变化的候选。传入的是当初引用的作者消息 ID。新回复本身可能还没有被引用。即使待处理列表为空，也要单独查。查看 `results` 的目标位置、候选、采纳和试改情况，按 `links` 中的来源回读。单篇 `list --all` 的 `decisionWarnings` 也标出需复核的候选。

假设第八章新增「定了，反过来。她一出现他就知道是谁。别的照旧」。旧关键词可能一个也没命中。即使 `AuthorHits` 不变，也要从决定读到末尾。先查「反过来」指什么。再分清事实、人物认知、人物是否佯装、读者已知、揭晓时机和写法。若只改认知且没有佯装，「您找谁？」失去依据。关系和条件写法继续有效。作者要求新候选后，可试「姑姑！」，引用更新后的决定。

若只补充「她带着伞」，仍会提示复核，原句可以继续成立。单独追加 AI 回复不触发提醒。换卡片改口、仅在聊天里改变主意、没有关联的旧候选仍要另外检索。跨讨论搜索也要查「照旧」「最初那版」等指代。证据不足时先问。提醒不等于判决，不自动撤销采纳，也不会因口头复核消失。

### 怎样向作者交代？

第一次接手说读过哪些部分。中断后简述改变了什么和上次停在哪里。普通连续改稿直接回复卡片。有冲突时引两句。被问起时再展开依据。作者要「原来的」可能指旧想法、旧候选、历史原句或完整版本。先确认对象。找一句先只读查找，不代为恢复全库。


## 在另一张卡改口，怎样让下一位主笔找到？

以下用 0.18.0 配套插件和技能。只读任务不写记录。先确认可读全作讨论。运行 `node scripts/review.cjs impacts "作品目录" --all`。核对 warnings。逐条检视 authors 中上次已读位置以后的原话，包含已回答的卡片。边界不明就回查全部。按人物别名、场次、地点和「照旧」等指代追查。没有登记的跨卡改口仍需主笔识别。聊天中的决定请作者写回批注。

第二章说灯和雾笛都正常。第三十五章补充「那一夜只有灯坏了」。获准维护记录时，按随包技能用 `relate` 从旧作者消息指向新消息。取代用 replace，局部修订用 amend，限定范围用 limit，撤回误连用 retract。记录适用场次及保留项。再次改口从第二条连到第三条。用新讨论和新消息 ID 反查 impacts，沿 change.edges 查每次修订，读 changes 中的后续发言。未登记时查原讨论。问题、偏好和局部试验不能擅自升级成作品设定。

从 --all 重读每份候选的完整依据、试改、acceptedText 和当前稿。灯亮松缆失效，听笛攥票仍成立。「要不要改掉口头禅」仍待确认。逐份用 audit 记录 invalid、valid 或 pending 和理由。确定的结论收起，有新证据再查。待定项保留。另查 acceptedIssues 找仍被采纳的失效稿。查 unlinkedCandidates，按 links 补齐或更正完整依据，区分 none、missing、unchecked。每次登记前重取 revision，核对变化。旧引用和历次判断仍在讨论记录里。

作者请你重写时，在原卡基于当前采纳稿另交候选。先核对她是否已经离岸，再查谁看见她、何时到达、下一章谁在等她。去掉灯光仍写「重新系紧」可能沿用了已作废的松缆动作。保留作者要的停顿，重新安排动作。随同一次 respond 写入最新决定与仍有效的旧条件。核验 basis 和引用。作者可直接试读、对照和采纳新版，逐次撤销回上一版。若正文已变，重新定位并重写。

## 旧候选还能用吗？

改过前文后，用 `--all` 检查有关章节。按引用路径查 `basis`，再查没有显式引用的讨论。检查 `basisWarnings` 和 `current`。把「阿棠这才知道」改成「阿棠早就知道」，原引文消失时会提示。只在前面加「这是小满想象中的对话」，原引文仍在时还要查 materialWarnings 的文件变化提示。重读上下文和说话人。

对已采纳的建议核对现稿，对未决候选说明哪些依据变了，对已撤销的核对是否有残留影响。未采纳不代表明确拒绝。分别报告仍成立、受影响和无法确认的部分。未经请求不要改稿。

## 哪些话还没读完，哪些正文还没修好？

用 0.18.0 配套包。先核对本轮范围。只读任务不登记进度。下列命令在 penn-review 下运行。权限不足时请作者提供摘录。

```text
node scripts/review.cjs inbox "作品目录"
node scripts/review.cjs inventory "作品目录"
node scripts/review.cjs impacts "作品目录"
```

先查 warnings。inbox 按作者消息 ID 续读，包含已答复的讨论。默认列未收尾项，--unread 只看未读和恢复后要重查的消息，--all 可追溯已完成项。恢复后参考 previous 和 reason，核对新时间线。获准写记录才用 progress，逐条区分已读、理解、已登记、待确认和处理完毕。标明新决定、改口、例外、偏好、试探、无关或指代不清。跳过一章不会自动读完它。进度由同一部作品的主笔共享。旧包首次升级时没有进度，不能批量假定读过。

inventory 仅在获准列目录时使用。它列非隐藏普通 Markdown，跳过链接。hasThread 为假时，如场次表没有批注，另按授权读原文。说明读过哪些、漏了哪些。单靠讨论无法确认去程在除夕前一天。

读 impacts 中的 acceptedIssues 和待复核项，再按需查 --all。柳湾恢复停车，只恢复了下车的可能。阿九仍要留在车上，旧候选「阿九在柳湾跳下车」仍失效。查他是回不去还是自己不下车，查车外谁在等、下一场谁知道。每个必要条件都要成立。理由与结论相反时先纠正判断。

交稿前读完所有适用的修订、范围和例外。用 --decision 逐项引用。确认后在同一次 respond 加 --reviewed 和最新 revision，避免把已读关系当新变化。不要跳过尚未核实的依据。记录复核时区分原候选、当前试改和采纳的措辞。原样采纳和撤销本身不推翻结论。查看 evidenceChanged、wording 和 previousAudit，后者只供查旧判断。

正文待修独立于复核。open 尚待处理，proposed 有候选，check-location 需核对位置。补答、重新待定、交稿和读完都不能消项。采纳替代稿后核实现稿，撤销要回查旧问题。作者手改后重新定位，读前后文，用 resolve、当前版本和理由关闭。若原稿确已重新成立，明确记 valid。交接时写清现稿问题、已交新版、未读材料、未定选择和下一步。具体命令见配套 penn-review/SKILL.md。

## 怎样核实读过的稿子、继承的条件和已修的正文？

以下用 0.18.0。先核对权限。只读请求不改记录。命令在 penn-review 目录运行，前缀是 `node scripts/review.cjs`。阅读进度、决定和验收各有证据，不能相互替代。

**文稿**。inbox 查作者发言。inventory 只列路径和讨论覆盖。reading 加相对路径读取一份文稿，--text 返回正文和进度历史。允许读取全部文稿时才用 inventory --reading。按包内技能用 mark-read 保存刚读到的 cursor、浏览或精读阶段、行号、证据和未决问题。跳读写明范围。文稿改动后查 changed，恢复后查 recheck。笔记按相对路径保存在作品的 .penn/reading，不随全库恢复回退，改名后重新认领阅读范围。不能把记录当成确实理解了作品的证明。

**决定**。从「只限冬至」的讨论和作者消息 ID 运行 trace，沿 upstream 找回「停前一班」和「冬天早晚都开」。逐条核对作者原话、例外、后来回复及年表。amend 和 limit 继承必要前提，replace 到此停止继承。impacts 从原话反查间接候选。missing 缺项先补 links。交稿时用 --decision 引用全部必要条件，再用 --reviewed 和最新 revision 确认。确认同一讨论的「船长姓顾」对原决定的所有用途都无关，才可用 scope 记录两条消息的关系。误判用 recheck 撤销。未登记的跨卡关系仍靠读 inbox 发现。

**修复**。impacts 和讨论查询可能回读有失效记录的正文。核对权限和 warnings。看 acceptedIssues 的原稿、当前正文、原问题候选和现行候选。verify 表示已替换待核验。早班停航时，作者把「赶上早班船」试改成「早班船离岸了」，问题仍在。写成「折船票」要查买票的前因、夜班安排和后文时间。读实际选择的文字，不能复用 AI 初稿的判断。

采纳后对 currentCandidate 重新 audit，确认 valid 才用原问题标识（0.18.0 用 openedBy，0.12.0 用 candidate）、最新 revision、现稿 version 和理由执行 resolve。replacement 要求实际文字有变。manual 要求手改后重新定位。removed 要求核对删除后的空位。decision 要补引新决定再复核。keep 要作者明确决定保留。后两种附问题发现后的作者原话 ID 和讨论 ID。旧版关闭缺少证据可能重新出现。任何证据不足都保留问题。不要代为采纳、撤销或恢复。

**交接**。用 impacts --all 的 checks 对照阅读标记、缺失关系、受影响候选、复核和待修。另查未读文稿、普通待办、定位丢失及未关联项。写清实读范围、已确认修复、待核验、作者保留和下一步。定位变化或撤销后重查。空清单不能证明整部作品没有问题。

## 没有新批注，作品本身变了怎么办？

0.13.0 起，先确认能读哪些讨论、正文和引用。只读任务不登记。下面从 penn-review 目录运行。impacts 和 list 会核对登记过的参考文件和待修正文。inventory --reading 需要全作阅读权限。

```text
node scripts/review.cjs inventory "作品目录" --reading
node scripts/review.cjs reading "作品目录" "十八.md" --text
node scripts/review.cjs impacts "作品目录" --file "年表.md"
node scripts/review.cjs impacts "作品目录" --all
```

1. 先看 warnings、changed 和 missingReadings。possibleLine 是原行的新位置线索。多处匹配、原句消失或旧记录没有定位证据时重新读。mark-read 默认记短摘录。允许另存全文才加 --snapshot，下一次 reading --text 返回 changedSpan 中首尾相同部分之间的差异范围。阅读笔记独立于时光机。确认旧路径消失、内容相同且没有分叉后，用 resume-reading 续接。复制、拆章、合章或改写不能自动认定为改名。另查旧引用和批注。
2. 把理解需要的年表和前章用 mark-read 的 --depends 逐一登记，附各自当前 version。每次保留仍适用的全部依赖。即使本章 checked，reading.understanding 也可能提示 recheck。沿 dependencyChanges 追查阅读笔记和已采纳候选的前提。把作者明言、正文事实、资料约定和主笔推测分开。查清矛盾是改设定、改到一半、旧资料还是有意误导，证据不足时问作者。
3. 按变动文件的原路径查 impacts --file。对照每份候选的 materials、materialWarnings、作者决定和实际正文。旧引文仍在也要核对发言人、否定和适用范围。获准后用 materials 交完整引用清单及理由。每项给路径、当前版本和原句。只给理由会撤销全部材料依据。保留旧证据供追溯。没核实不能清空依据换取通过。
4. 已关闭的修复可能重开。按 acceptedIssues 中每个 openedBy 分别处理。核对现行候选及历史问题的材料，再复核实际采纳稿，逐项 resolve 并重查。不同问题各记一条 audit invalid，避免为同一个问题重复建项。
5. 《背光》中，十五日晚班停钟，十六日正常。改成十六日后，要重新检查「钟才响」。前章明确没带纸袋，既要查十八章捏袋口的动作，也要查十九章把袋子塞进抽屉的动作。没登记过的关系仍要查前因、后果、人物所知和读者已知。交接写清未读章节、仍待核实的推测、已修和未修的各个问题。

## 纠正误读后，旧建议怎么办？（0.18.0）

岑青的手机关机了。第一遍读，我以为她没收到停航通知，建议把“照常开船”写得轻快一点。后来读到她关机前已经签收，能推翻的是“不知情”。她为什么这样说，仍要看她面对谁。轻快的语气也许还能留，但理由变了。

1. **交稿时留下来路。** 让主笔用 `--topic` 记下候选依赖的判断及当时版本，用 `--uses` 连接推断和前提，另引正文和作者原话。把“码头这段别解释她的动机”限定在这段。它管不到值班员，也没有授权给值班员添一段漏签前史。润色、叙事调整、新设定提案要分开说，先问再引入新设定。
2. **先看反证。** 换会话后获准读全作才查 `briefing`。看 warnings、未读范围和 handoff.leads。人名、别名、事件、时间和物件可以分别追踪。八点签到与九点开船可能同时为真。核过原文再把这一次命中记为无关，别屏蔽整个人名。弱词命中仅供查阅。排除记录在 dismissed 中，相关内容有变化要再看。
3. **改原判断，再逐项看稿。** 在原 topic 修订或撤回，重查依赖它的推断。打开 `handoff.corrections.open`。preview 是纠错前的预告。纠错后清单保留到逐项处理，沿 routes 能区分直接依据、推断链、作者消息和重叠引文。旧版本重建项标 legacy，可能只剩部分证据。即使 affected 为空，也查 `impacts --all`、未关联候选、原讨论和已采纳正文。没有记录的语义关联需要主笔补查。
4. **交接写到句子。** 例如“轻快的语气可留，原理由撤回。第三章值班员的反应等作者确认。第六章已采纳，待核对现稿”。重读后逐项复核。待改、待问都留在 open，已修要回读实际正文并核对每项修复依据。交稿或采纳本身不结案。查 closed 和 history，核对再次打开的原因。新交接绑定具体事项，最后再跑一次 briefing。只读时只报告，保存引文、判断和处理结果前另获授权。

## 怎样防止上一轮的误读又回来（0.18.0）

《空座》的第十九章写“检票员往十五日那一栏画了个圈”。上一任主笔把那一栏当成票面，交接里写着“把十五改成十六”。作者后来补了一句“票面印着十六日”，画圈的是笔录。此时照旧交接改字，会把刻意留下的差异抹掉。

### 先看现在还有什么事

获准读取全作和讨论后，在 penn-review 运行 `node scripts/review.cjs briefing 作品目录`。先排查 warnings 和身份异常，再读 handoff.live。这里列出下游影响与正文修复的最新状态。对照 outstanding 和 acceptedIssues。notes、questions 只列可继续使用的条目。outdated 保存过期原因和 changes 的前后对照。不要执行 recheck 里的旧指令。没有当前交接时，从现稿、作者原话、核验理由和未读处重建。

若你是作者，可以直接问“你从哪句话判断我要改日期？把现在的票面、笔录和上次核验的理由一起给我看。”若判断有误，请指出具体段落和例外。主笔应当沿原主题纠正，并说明哪些建议要重审。

### 有什么证据能推翻我？

“手机没电了”不能证明他没读过通知。查 handoff.leads 中命中的行、消息、相关判断和关系，先读前后句，再搜别名、同义说法和相反时间顺序。找到“断电前已读完改期通知”后，先登记人物所知，再改原推断，最后检查依赖它的建议。知道日期也不能单独证明他在撒谎。

以下命令需要保存授权。每次写后重查 briefing，使用最新 memoryCursor、cursor 和 key。命令中的路径、标识、引文和版本须来自当前作品。

```sh
node scripts/review.cjs understand 作品目录 memoryCursor new inference 站台 "他可能没收到通知" 查短信 "手机没电" --quote 十七.md 版本 "没电了" --watch 改期 --watch 已读
node scripts/review.cjs understand 作品目录 memoryCursor new knowledge 断电前 "他已读通知" 查口述 "原判断遗漏时间顺序" --quote 短信.md 版本 "已读完改期通知" --relation refutes 旧推断主题ID
```

关系从新证据指向旧判断的具体版本。supports 支持，refutes 反驳，limits 限定，except 例外，replaces 替代，questions 存疑。支持以外的关系提示复核。用原 topic 修正旧判断，重列依据。检索按文字线索找候选，可能漏掉改写，也可能命中同名人物。--watch 可重复补充搜索词。首次建档也要搜已有材料。主笔负责判断含义。

### 作者改过一句话，能推断出多少？

在 handoff.choices 对照提案、试改、采纳、撤销和实际文字。用 inference 和 --choice 候选ID 记一次观察。作者删了“他很紧张”，可能是上文已经写了手抖。找一次作者保留心理描写的例子，再问“你想让这个动作自己说明紧张，还是整章都不想写他的内心？”作者说“只限站台这段”，就用 preference 引原话和范围，给旧偏好加 limits。看 handoff.affected，重读共用原话或引文的旧建议。一次采纳、撤销或沉默都不足以推断长期偏好。withdraw 会撤回判断，历史引文与备份仍保留，当前没有彻底清除记录的命令。

### 把交接绑到它催办的事情上

```sh
node scripts/review.cjs understand 作品目录 memoryCursor new handoff 十九章 "先分清票面和笔录" 查画圈处 "栏位有歧义" --impact issueId --reading 十九.md
node scripts/review.cjs impact 作品目录 十九.md cursor key misread "十五是笔录，票面是十六"
```

按实际情况绑定 --impact issueId、--repair openedBy、--candidate 候选ID、--reading 路径。交接所依赖的事项改变时，旧条目退出 notes。缺少直接任务绑定的交接会按全作进度变化保守复查。用原 topic 写下一步，再查 briefing。原话、依据和旧判断可用 understanding 查询。系统不会代写新的文学结论。

下游影响可用 fixed 已修改、misread 原判断错误、kept 作者保留、withdrawn 前提撤回、superseded 被替代、deferred 暂缓。理由写清证据、后继事项或还缺什么。暂缓仍未结案。已采纳正文的误读要另用 resolve misread，先重新 audit valid，再引 --passage 和材料或决定。--frame 可重复绑定选区内的语境，例如 `--frame 真实日期 "票面十六"`。梦境等提示词变化会阻止局部自动沿用。跨段视角、反讽和暗示仍需通读。

## 主笔怎么知道自己读错了（0.16.0）

《空座》里，年表写十六日，他却说十五日。主笔第一次读到这里，以为作者写错了。读到他看过改期短信，才发现他可能在撒谎。作者说“别解释他为什么撒谎”，主笔才有把握保留这句对白。下次接手，应该能找回每一步的依据。

### 把你的判断留给下一次，也给它纠正的机会

获准读取整部作品、材料与讨论后，在 penn-review 目录运行 `node scripts/review.cjs briefing 作品目录`。只读时在聊天中交接。另获准保存后才用 understand。记录在本作的 .penn/understanding，含引文和作者原话。备份时保留隐藏目录。不要把一个作者在此处的选择套给另一本书。

先读 handoff.notes 的上次交接、questions 的疑问和 unread 的未读稿。再看 current 和 recheck。current 说明所引证据未触发复查，判断仍可能有误。核对 notes 和 questions 自己的 status。用 understanding 加主题 ID 找回原判断、证据、后来的修正和撤回理由。每次写后重新 briefing，使用最新 memoryCursor。下例中的版本、主题和讨论标识取实际值。

```sh
node scripts/review.cjs understand 作品目录 memoryCursor new fact "年表" "十六日发车" "查通知" "年表明示" --quote 年表.md 版本 "十六日晚班"
node scripts/review.cjs understand 作品目录 memoryCursor new inference "候车" "可能记错日期" "查是否读过短信" "口述有出入" --uses 事实主题ID --quote 候车.md 版本 "十五。"
node scripts/review.cjs understand 作品目录 memoryCursor 推断主题ID inference "候车" "他知情，可能在隐瞒" "查检票员反应" "补读短信后修正" --uses 事实主题ID --quote 候车.md 版本 "十五。" --quote 短信.md 版本 "他读完通知"
node scripts/review.cjs understand 作品目录 memoryCursor new preference "仅此段" "不解释动机" "检查后文例外" "作者原话" --author 讨论ID 作者消息ID 末条ID
node scripts/review.cjs understand 作品目录 memoryCursor new handoff "读完十八章" "保留对白，票面日期待查" "十九章验票" "看检票员是否识破" --uses 推断主题ID --uses 偏好主题ID
node scripts/review.cjs understanding 作品目录 推断主题ID
node scripts/review.cjs understand 作品目录 memoryCursor 旧主题ID withdraw "该段已改成梦境"
```

正文事实用 fact，人物所知用 knowledge，人物说法用 speech，分别引原文。作者意图 intent 和明确偏好 preference 要引作者消息。观察到作者几次删掉解释句，先用 inference 记下观察和反例，问清适用范围再更新。没定的事用 question。保留作者改口前后的区别，跨讨论改口要用 relate 关联。纠正判断时沿用 topic，重列仍有效的全部依据。--uses 绑定前提的当时版本。前提变化后，先核原话和原段，再逐项修正依赖它的推断与交接。

### 为什么还有提醒？怎样接着改？

- **年表又改了。** outstanding 里的 issueId 延续同一条影响，key 对应这次核验。查看 previous、reason 和 needsRecheck。已登记的 revise 会保留到明确核验或移除相关依赖。即使年表恢复原值，也要查作者是否撤销改期，回读已经改过的后文。
- **一次验票出现三条提醒。** 对照直接引用、经前章传来的影响和采纳依据。确认是同一写作问题时，用 `node scripts/review.cjs group-impact 作品目录 十九.md cursor 验票日期 "同一验票动作" key1 key2`。在 impactGroups 看各条依据。问题名换成 - 可解除归组。各条仍需独立核验。
- **只改了另一句。** 在 resolve 或 bind 的材料或决定后加 `--passage "他把纸票压平。"`，引用选区内唯一的文字。下一次采纳后仍要回读并 audit valid。局部句子和引用依据相符时可见 carried。引文重复、语境变化或出现否定词时重新检查。说话人、视角和跨句反讽仍靠主笔判断。
- **改名后旧名已经给了新稿。** 查 warnings 和 identityAlerts，逐项对照原批注、锚点、目标版本和获准查看的历史。确认后结束写入，备份并关闭库。运行 `node scripts/review.cjs move-file 作品目录 序章.md 雪夜.md 雪夜版本 "移走原稿后重用旧名" --reuse 新序章版本`。核对两稿内容、身份、引用和定位。版本不符、历史混杂或副本不明时停下，分别核实。

最后告诉作者读到哪里、保留哪句、为何改判、还有什么未解决。比如“他已经读过短信，我保留了那句‘十五’。检票员看见的是哪一天的票，还要从十九章验票处继续查。”更新 handoff 不会自动关闭正文问题。

## 换个会话，怎么接手《空座》（0.15.0）

作者可以直接改名。让主笔先核对去向，再处理下一轮批注。不要在迁移完成前用旧名新建另一篇。刚采纳的稿子也可以改名。证据不足、内容改写、拆合章、多个副本或目标已有独立记录时，请作者确认并分别重读。主笔不得猜测身份或代替作者恢复全库。

### 先告诉作者你看到了什么

在 penn-review 目录，确认获准读取全作正文、材料和讨论后运行 `node scripts/review.cjs briefing 作品目录`。只读任务到查询和报告为止。只准看一篇时请作者给出摘录。下面的写入命令另需授权，参数替换为实际值。每次写后重查，别复用旧 revision、cursor、key 或 signature。

1. 查 warnings、missingThreads、missingReadings。continued 指向已接续稿。用 files 中的 documentId、moves、reusedPath 分辨连续改名和同名新稿。迁移前结束写入、备份含隐藏目录的库并关闭库。用下文 move-file，或沿 timeline --follow 核查获准访问的历史。定位动作与旧进度不一致时，若最新采纳位置的版本匹配，可以迁移。requiresReread、changed 或 recheck 都要求重读，不能沿用旧判断。未读稿也要从头读。
2. 查 discussions 的 pending、inbox 的原话、checks 的遗漏，再用 trace 找决定的来源和例外。按 priorities 找回原段，用 reading --text 核对前后文。检查 candidates 和 unlinked。impacts --file 只筛候选材料，无法替代下游检查。briefing 不含整部正文或全库快照。
3. 对照 outstanding、acceptedIssues 与 verifiedRepairs。向作者交代哪些判断改变、哪句保留、哪处需要修改、哪些证据缺失。清单只能覆盖已登记的联系。再搜人名、物件、日期及后果，核查未批注的章。对本轮范围外的内容明确说未读。

### 第十九章有两件事要核对

```sh
node scripts/review.cjs mark-read 作品目录 十九.md cursor checked 42 "查第十九章验票" --condition 年表.md 版本 日期 --condition 年表.md 版本 票种
node scripts/review.cjs impact 作品目录 十九.md cursor key verified "票种仍是纸票，站名变化不影响验票"
```

在变更前登记每个条件。依据变化后，从 outstanding 选本章、本条件的 key。尚缺证据用 pending，确认需要修改用 revise，回读正文与后果后才用 verified。核验结果见 files 中的 reading.verifiedChanges。发现反例时用该项 key 和最新 cursor 改回 pending。影响记录不关闭正文问题。换版本重查。普通续读、空的 --settle 和只列部分依据都保留其他依赖。只在全章核完后列全直接依据和条件再 --settle。显式待处理项仍需逐项核验。仅在依赖关系确实消失时用 mark-read 的 `--drop-dependency 年表.md "验票情节已删"`，它移除该路径的全部直接条件。用 reading --text 回查理由。

### 日期改了，纸票为什么可以保留？

日期与票种各用一条 invalid 审核记录。采纳后回读实际正文并 audit valid，再分别用 openedBy 关闭。以下第一行用于新修复，第二行用于给已核验的旧修复补证据。

```sh
node scripts/review.cjs resolve 作品目录 revision 讨论ID 日期问题ID 正文版本 "已核发车日" replacement --material 候选ID 年表.md "十六日晚班" --decision 候选ID 来源讨论ID 作者消息ID
node scripts/review.cjs bind 作品目录 revision 讨论ID 票种问题ID 正文版本 "只验票种" --material 候选ID 年表.md "持纸票"
node scripts/review.cjs repair-check 作品目录 revision 讨论ID 日期问题ID signature revise "叙述者已知改期，验票动作仍写在前一天"
```

--material 和 --decision 可重复。必须列全该项依赖的已引原句和作者决定，候选取原稿或当前替代稿的 ID。未限定时按整条候选保守核验。正文选区和采纳身份仍须一致。先查 evidence、history、previousResolution、reopenedBecause 和 currentText。引文仍在时核对否定、时间和说话人，用下文 context 加 openedBy 限定单项。引文变化时用 materials 更新候选全部依据，重查决定和实际正文，重新核验时再次列明本项依据。不能为了消除提示而删掉反证。

reviewStatus 的 pending 表示待核验，invalid 表示确认失效，revise 表示待修改。用 repair-check 和理由登记前三种判断。verified 只能由有效修复证据支持。写完重新 briefing，确认其他项保持原结论。若人物故意谎报十五日，查清他知道什么、谁听见了、下一章如何揭穿，再决定是否改字。可以这样交接：“纸票没变，保留查票动作。年表改为十六日，但他仍说十五日。我还没找到他收到改期通知的段落，先保留原话，接着查第十八章的短信。”

### 改名后怎样接着读《空座》（0.14.0）

先确认能读全作正文与讨论。在 penn-review 目录运行下列命令。只读时只查不记。写入前另取授权。以下参数用查询结果替换。

```sh
node scripts/review.cjs inventory 作品目录 --reading
node scripts/review.cjs move-file 作品目录 十八.md 入座.md 新文件version "作者确认只改名"
node scripts/review.cjs list 作品目录 入座.md --all
node scripts/review.cjs impacts 作品目录 --all
```

对照 missingThreads、missingReadings、matches、旧摘录和作者确认。仅文件已移动、旧名消失、内容一致且目标没有独立历史时迁移。先备份含隐藏目录的库，结束写入轮次，关闭库。move-file 不动正文。它延续阅读记录，追加迁移动作，保留批注与消息 ID、试改、采纳、撤销和复核链，更新跨章引文、决定引用和阅读依赖。核对返回的 threads、readings，再查新路径的 current、原话和引用。中断后保持文件不变，重跑同一命令核对。resume-reading 只接进度。多个副本、改写后移动、拆合章或证据不足时停下，向作者核实，分别重读和重新定位。

获准查全库历史后运行 `node scripts/review.cjs timeline 库根 库内新路径 --follow`，也可用 points。按 moves 的批注 ID 和时间核对 segments。旧快照保留旧名，用 at 加快照 ID 和当时路径回读。旧名可能被复用，不能整段认作同一篇。无批注时沿 reading --text 的 origin 找旧名分别查。恢复全库后重新核对 generation。

### 第十八章读完了，第十九章还欠什么？

十七章把发车改到十六日。十八章的“十五日”可能是人物说谎。对照年表、叙述者所见、人物当时知道什么，再看十九章据此作出的行动。写下旧判断、新证据、仍成立的例外和下一处要查的句子。正文和作者口径冲突先问。不要把谎话直接改成事实。

每章用 --depends 登记直接依据。新记录会保存间接版本。inventory --reading 查 dependencyChanges。普通 mark-read 可续读并保留旧影响。逐章核完后才用下例，列全仍有效的直接依赖。0.14.0 的空 --settle 会清空依赖，0.15.0 会保留。再查目录和 impacts --all。十八章结案不代替十九章。旧版没有保存的间接关系、未登记的伏笔，要先搜索人名、日期、物件和后果，逐章补记。

```sh
node scripts/review.cjs mark-read 作品目录 十九.md cursor checked 42 "票面日期已核，人物仍误信旧日" --depends 入座.md 版本 --settle
```

### 同一段修过两处，怎样只复核相关的一处？

先查 acceptedIssues 中的 openedBy、reason、previousResolution、reopenedBecause 和 currentText。引文仍在也可能多了一个“不”。查上下文、说话人和时间范围。只有确认这次变化与该问题无关，才按 materialWarnings 的 path、version、currentVersion、quote 登记。每次写入前重新取 revision。

```sh
node scripts/review.cjs context 作品目录 revision 批注ID 候选ID 年表.md 原版本 现版本 "十五日晚班" unrelated "新增站名不影响票面日期" openedBy
```

省略 openedBy 会作用于整条候选。用相同范围的 recheck 撤回。新版本重新检查。单项豁免仍保留候选警告。引文改变、丢失或含义变化时重查 materials 和决定链，逐项核验实际采纳文字。相同证据和措辞重复 audit valid 不重开。impacts --file 只查引用该材料的候选及相关待修，交接用全量查询。告诉作者哪句话保留、为什么、哪一章还欠核验。

## 下一次从哪里继续？

接着改稿，先找末条请求、暂缓试写和作者的新改动。接着创作，还要读上一场的结尾，确认视角、人物目标、伏笔和下一步允许揭晓的事。只在聊天里说过的理由可能无法找回。作者可以把关键决定回复到原卡片，或带上这样一段交接。

> 《夜班》十七章，查「两下铃」。读过二、六、十七、二十章，未读废稿。十七章作者补答推翻了人物卡关于暗号的一句。二十章才懂，提前到十五章仍待定。先核对第六章对阿棠的约定，再试一句。别改后一句。

重新确认权限，按交接定位原讨论。没有昨天的快照或可靠记录时，别声称掌握全部变化。

## 证据与复核

对照 0.18.0 的[讨论读取](https://github.com/Coh1e/penn/blob/339f162adf1f3de87059421b164ea16a73d5b36d/skills/penn-review/scripts/penn.cjs)和[查询输出](https://github.com/Coh1e/penn/blob/339f162adf1f3de87059421b164ea16a73d5b36d/skills/penn-review/scripts/review.cjs)。用测试库在不同章节留下约定、修正与反例。新进程先只查目标篇，再查约定出处。比较普通查询和 `--all`。分别改变引文与语境。进程能重读记录，不能证明不同 AI 客户端会自动继承记忆。

[↩ 圣殿](README.md)
