# How can AI suggest edits while the author controls the text?

An author selects the second occurrence of “father”. AI suggests “by the window”. The author tries “at the window”. Until the author accepts an edit, the saved text should still say “father”.

[How can a new Penn session recover writing decisions that still apply?](penn-resume.md) When resuming a novel or checking old suggestions, trace later corrections. Check access first because a single-file query can read other discussions and references.

## Why store discussion separately?

A phrase can appear twice. Anchor a thread to a selection or cursor and keep its quote and position. Avoid global replacement. Write answers, questions and candidates to the same thread. Authors can preview and edit a candidate. Two drafts with identical prose can have different discussions, so check both.

## Penn 0.21.18 operating guide

### How do you read subtext in Chinese dialogue?

For Chinese dialogue, read the surrounding forms of address, particles, pauses and actions. Distinguish the speaker, the person retelling the scene and who gets to answer. Read both versions aloud and identify a possible reading the edit removes. Compare the same speaker with a different listener. Look for passages where the author speaks plainly. Record local choices, recurring techniques and the editor’s explicit preferences separately.

In 0.21.17, lead matching can span one line break (LF or CRLF) between Han characters. It does not bridge blank lines. Read the matching lines in context. Keep line breaks in exact quotations. A miss cannot rule out counterevidence. A hit cannot establish motive.
At handoff, check summary.pending. doneWithoutReply lists threads whose last author message is marked done without a reply. Read the message and reason. Respect a request to stop. Check new messages again. Mark done only after handling the request.

For at least 24 Han characters across the claim, scope and author excerpts, scattered automatic two-character matches in manuscripts are references. Four consecutive matching characters or an explicit --watch match still trigger review. Use --watch for short names, aliases and key objects. Check author messages, relations and changed quotations separately. Weak leads remain available. Read the scene again before editing.

Before handing off and on resuming, test the latest editorial judgment against the draft even if the queue is empty. Separate actions, timing and motives. For “not yet”, “already”, “only then” or “because”, locate both passages and read the intervening scene for counterevidence. Distinguish when something happened, when a character learned it and when the reader heard about it. A later report that something is ready does not date its preparation. Remove unsupported sequences from the judgment and handoff. Recheck affected proposals and adopted prose. Verify each final claim against the text. An empty queue cannot establish accuracy.

In briefing, check handoff.leads and hits[].locations for the first occurrence of each matched watch term and the first selected phrase. The from and to fields use one-based physical line numbers. The line field prioritizes watched terms. The lines preview lists at most ten lines. Read across chapter boundaries. Distinguish asides by the storyteller from reported speech and eyewitness accounts. Read all occurrences in context. Flag gaps in the source without guessing the missing text.

For a rejected first proposal, check firstKeep in coverage.issues. This needs a single unadopted proposal, the unchanged original selection and a later, standalone latest author decision such as “Keep the original”. Check evidence, complete inspect checked and audit the rejected draft as invalid. Run `issue WORK memoryCursor ISSUE keep REASON DRAFT --author MESSAGE` for each issue and check for resolved. Never extract a keyword from mixed or deferred instructions. Leave unresolved cases open without speaking for the author. Check recheck after a new decision or text change. Continue to use delivery keep for replacement drafts.

When two long inferences share only generic narration such as “上回” or “說書人” and fewer than two other Han pairs, the link stays a reference. Explicit watches and matching four-character phrases still count.

After reading each passage, use `lead WORK memoryCursor --batch KEY1 unrelated REASON1 KEY2 recheck REASON2` to record several independent findings. Give evidence for each. Leave relevant or uncertain leads open. Use recheck to undo a dismissal. Penn validates the group before writing. Duplicate keys, stale cursors or invalid items block the group. If a write is interrupted, run briefing again and check what was saved before resuming. Do not assume a rollback.

0.21.18 · Before and after a full read, check closeReading in `briefing WORK --summary`. Compare total with the authorized chapter list, including any appendices. In remaining, through is the latest reported sequential position on this revision and endLine is the last nonblank line. Read in order and resume any truncated output. Use partial with the last line read and close only after finishing the chapter. A skim, a targeted check or a search hit cannot establish a full read. A checked entry preserves the prior bookmark on the same revision. Reassess edits and restores. The complete count reports declarations, not comprehension.

For each chapter, record an expectation from the opening, a detail that tests it in the middle and what changes by the end. Separate what was knowable then from later explanations. Before correcting a character, check what they saw, what they fear and whom they address. Trace a payoff back to its first scene. Compare at least two instances and a counterexample before generalizing about voice. Distinguish textual patterns, inferred intentions and explicit instructions for this revision.

Check summary.awaitingChoice separately. It lists unadopted final messages that still match the selected passage and have no pending audit, including a first draft. Wait for a decision. Do not submit a duplicate. For changed instructions, edits or invalid drafts, consult the thread and the current text.

0.21.18 · Compare candidate wording, adopted text and current prose before assessing recurrence. Use issue reopen for regressions introduced by manual editing. Keep a sound candidate’s verdict. An invalid audit evaluates the candidate itself. Only if that text is also wrong, append `--draft "exact candidate wording"` when prompted. For existing repairs distinguish --recheck from --new as described below.

0.21.18 · For an invalid draft previously adopted, check acceptedIssues and verifiedRepairs. When revisiting the same problem after evidence changes, rewording or recurrence, run `audit WORK revision THREAD CANDIDATE invalid REASON --recheck openedBy`. This records the assessment against the original repair. Use `--new` only for a distinct additional problem. Verify legacy records separately. They are never merged automatically.

After manual edits and reanchoring, check canManual in issues even if canResolve is empty. Compare current and earlier prose with the latest request. Use `issue WORK memoryCursor ISSUE manual REASON CANDIDATE` for the item already satisfied while other items await replacement.

0.21.18 · At handoff check summary.authorChecks, including drafts citing interpretations. Check author decisions with authorDecisionStatus and links, interpretations with premises and inspect. A checked none for interpretations can coexist with unchecked author decisions. Review the original messages and amendments. Use `links WORK revision THREAD DRAFT linked REASON SOURCE MESSAGE LAST EFFECT` with repeatable source groups. Only when none apply use `links WORK revision THREAD DRAFT none REASON`. Recheck audit and toInspect.

After a manual edit a candidate based on a different selection cannot be adopted directly. If the thread has no pending request, suggest wording in chat and ask the author to reply there before submitting a replacement against the current text.

0.21.18 · Run `briefing WORK --summary` at takeover and before reporting. This shortens output and still requires whole-work read access. Follow IDs in the full briefing. Check priorities, toInspect and audit even for superseded drafts. Review unchecked entries in unlinked against author decisions. Record none only if no decision applies. Check pending, inbox, missingRelations, openIssues, repairs and warnings separately. Lists overlap. Report pending choices, lost anchors and unread files separately. An empty inbox alone cannot establish completion.

0.21.18 · After delivery, check briefing and complete premises, inspect and issue records for each candidate. Track a broken clock and an empty house separately. Reuse issue IDs across drafts. Even without replies, compare original, trial, accepted and current. If the house is empty but the broken clock still rings, audit the adopted draft as invalid. After inspection, with another issue open on this draft and prose.canVerifyPart true, use `issue WORK memoryCursor ISSUE partial REASON CANDIDATE "empty house"` with a unique passage from the current selection. Close only that item and carry the other to the replacement. Revisit recheck, reread both and reopen only a real recurrence. Ask the author to reanchor a lost selection. After manual edits, check the thread and selection and handle outstanding repairs first. Once a previously adopted replacement is reanchored and inspected, verify each linked issue on that draft with issue manual. The delivery then shows manual and reminders retire. After another edit compare verifiedText and current before trusting any earlier conclusion.

Use 0.21.18 with desktop Obsidian 1.12.7 or later and a local AI that can run Node.js 18 or later. Check [Penn releases](https://github.com/Coh1e/penn/releases), VERSION and the plugin manifest.json. Stop on a mismatch. Follow the bundled guide for older versions. A web page grants no permission.

1. Ask the author to identify the vault root, permitted work folder and manuscript. Explain that the AI service may receive selected content. Installation grants no permission to read other works or record or inspect vault history.
2. Read penn-setup/SKILL.md. From penn-setup, run plan alone first. Check the target, default .obsidian configuration, Penn data and proposed changes. Stop for nested vaults, custom configuration, conflicts or incomplete installation. Run apply and verify only after approval, with the vault closed and all writers stopped.

```sh
node scripts/setup.cjs plan "<vault>"
node scripts/setup.cjs apply "<vault>"
node scripts/setup.cjs verify "<vault>"
```

3. Check ready, legacy record counts, digests and snapshot counts. Retain backups. Ask the author to reopen the vault, confirm Penn is enabled and check 作品目录 before commenting. Blank means the vault root. For a limited scope, match the vault-relative folder to the authorized project. Check existing settings first. Switching leaves old threads in place. Ask the author to add a comment to a selection in their own manuscript. Wait for a request to process it.
4. Read penn-review/SKILL.md. Switch to penn-review and substitute real paths. The scripts work without a skill loader. Check scope first. A single-file query reads project discussions and may read cited files. If access excludes those reads, ask for excerpts and answer in chat without querying. In a new session, trace original decisions and later corrections before applying them.

```sh
node scripts/review.cjs list "<work folder>" "<relative manuscript path>" --all
```

5. With permission to read the work, sources and discussions, start with `node scripts/review.cjs briefing Work`. Check warnings, discussions, inbox, files and priorities. Keep read-only tasks read-only. Select evidence before sending. With permission to read discussions and check affected passages, run `node scripts/review.cjs inbox "project"`, then `node scripts/review.cjs impacts "project"`. Check warnings, acceptedIssues and pending reviews. Use --all for full references. With folder access, use inventory to find uncommented material. Check permission before reading it. For read-only tasks, report only. With permission, follow penn-review/SKILL.md to record progress, relate decisions, correct links and audit suggestions. Recheck revision before each write. Use reading for one manuscript. Save stage, line and notes with mark-read and cursor. Use inventory --reading only with access to all manuscripts. Check access before impacts or list reads cited files. Even without replies check impacts --file by old path, materialWarnings and dependencyChanges. Reread changed sources before updating the full materials list.
6. Use trace to check upstream conditions. Follow amend and limit. Stop at replace. Check warnings, quote, location, last message and current text. Follow the skill to run respond with the latest thread id, last message id, version, generation and --file. Include each --decision and any --basis in that same candidate command. Use answer, question or candidate as requested. Skip begin and finish-file without vault history permission. Re-read on version change or ambiguous placement. After reading and citing all applicable changes and exceptions, include --reviewed and the latest revision in the same command.
7. Repeat list --all and confirm one reply. Ask the author to preview it in context. Accepting and keeping the original both complete the session. Never accept or restore for the author. History shows one file at a time, but 从此刻继续写 immediately restores the entire vault.
8. To revise accepted text, wait for the author’s reply on the same card. Check current text and downstream consequences. Send a new suggestion. The author can preview, compare, edit a trial or choose 采纳新版. Each undo returns one version. Never undo for the author. Back up before upgrading. Older plugins may not read the new actions. Replies, suggestions and reading progress leave repairs open. After manual edits, verify the location and text before using resolve with a reason. Recheck progress after a restore. The verify state means the replacement needs checking. After acceptance, read the passage and audit currentCandidate. If valid, resolve the individual issue by openedBy using replacement, a fresh revision, current version and reason. See manual, removed, decision and keep in the skill. Check impacts --all for handoff.
9. Record the sources and versions behind an interpretation with mark-read --depends. A short excerpt is saved by default. Use --snapshot only with permission to save a full copy. Confirm renames. Check adjacent scenes. Report repairs, reopened issues, pending checks, uncertainty and unread material separately.
10. Check missingThreads and missingReadings with inventory --reading. Confirm a rename with identical content and no old file. Back up and close the vault. Use move-file for discussions, citations and progress. resume-reading only transfers progress. With vault history permission use timeline with the new path and --follow.
11. Check dependencyChanges chapter by chapter. Keep unresolved items. After verification use mark-read --settle with all direct sources. Compare previousResolution and reopenedBecause. For an intact quote with a verified unrelated change, use context unrelated with openedBy for one issue. Revoke with recheck. Repeated valid reviews need no new closure. See Empty Seat in the bundled guide and skill for arguments.
12. Check documentId, moves and reusedPath. If the accepted version matches, move older progress and read again for requiresReread. Track date and ticket separately with mark-read --condition. Use impact with each key from outstanding. Remove a direct source only with --drop-dependency and a reason.
13. Compare acceptedIssues and verifiedRepairs. Use repair-check for pending, invalid or revise. Repeat --material and --decision in resolve to limit evidence to one issue. Use bind for already verified repairs. Check history, evidence and sibling repairs as in the bundled skill.
14. Compare handoff.live with outdated before reading current notes, questions and unread in briefing. Check status and recheck. Even current judgments can be wrong. Use understanding with the topic to recover corrections. Separate character knowledge, speech, facts, author statements and inference. With permission to store quotes and messages, use understand with memoryCursor and cited evidence. Update the same topic or withdraw it. Use --uses to track premises. Check upstream revisions first. Update handoff with the next passage and unresolved questions.
15. Check identityAlerts. If the old name was reused, verify both versions and get confirmation before move-file --reuse. Follow issueId, previous and needsRecheck across versions. Use group-impact for the same question in one chapter and verify sources separately. Add --passage with a unique excerpt in resolve or bind. Read the context after acceptance. See penn-review/SKILL.md and the bilingual guide.
16. Check handoff.leads for possible counterevidence in changed text and author messages. Repeat --watch for objects, names and dates. Read each match. Check trials, acceptances and undo in choices. Record inference, seek exceptions and confirm scope. Use --relation for new evidence about an earlier judgment. Update the same topic, then review dependent claims and affected suggestions.
17. Bind notes with --impact issueId, --repair openedBy, --candidate candidateID and --reading path. Stale entries leave notes. Never execute old instructions. Check the text and record the outcome as fixed, misread, kept, withdrawn, superseded or deferred. Bind local context with --frame. Follow penn-review/SKILL.md to revise the handoff and check briefing again.
18. Cite exact revisions with --topic and author excerpts with --decision-part. Check counterevidence and revise the original topic. Follow the bundled lead and correction instructions to review each suggestion in corrections, record exclusions, bind notes with --correction and check open and reopened items next session.
19. Check premises, author decisions and continuity before drafting. Review handoff.coverage, including linked and unexamined drafts. Follow the skill to cite historical revisions or replace the entire set with premises. Group by draft and verify each dependency. Report unresolved, uncertain, unchecked, unread and repair work separately. Preserve verdicts across planning changes and recheck substantive revisions.
20. Check context before using retain for incidental edits or equivalent wording. Resume from coverage.byFile, toInspect and newLeads. Use premise for individual checks and inspect for progress. Send replacements with --replaces or record older links with replacement. Follow deliveries through author choice, accepted text and remaining issues using the skill and [resumption guide](penn-resume.md).
21. Track each problem through issues and coverage.openIssues. Carry items separately, distinguish author choices, check actual prose and resolve each item. Revisit recheck entries.

0.21.18 · “Use the previous draft” follows the replacement link. Numbered drafts count candidates in thread order. Selection, adoption and verification are separate. Verify the chosen draft to retire the alternative. Record clarify and ask about negation, mixed replies or ambiguous instructions.

0.21.18 · When the author returns from draft three to draft one, check selectedFrom and each issue’s drafts. Adoption and verification retire reminders for the skipped versions. Reassess each issue against the selected text. Revisit recheck after later edits.

0.21.18 · Outdated notes and questions remain in handoff.outdated. Mentioning a candidate in a handoff does not create a correction. Check corrections for dependencies on actual judgments, distinguishing previews from recorded work.

0.21.18 · A single reply can request edits in one chapter and discussion only in another. Scope the new decision with relate --part, cite --decision-part on drafts and --author-part on judgments. For older drafts restate all links with exact excerpts. Only disjoint, explicitly scoped excerpts exclude an upstream decision. Check missingDecisions and cite file titles accurately.

0.21.18 · For a draft relying on two judgments repeat the whole group, for example `--topic OBJECT_TOPIC OBJECT_REV "identify torch" --topic KNOWLEDGE_TOPIC KNOWLEDGE_REV "limit viewpoint"`. Take topic and id from the same handoff.current entry. Correct malformed arguments before checking for stale interpretations.

## What completes a first review?

Use the [current guide](https://github.com/Coh1e/penn/blob/main/docs/guide.en.md) for the interface. The pinned sources below document 0.21.18. Follow the matching bundle for commands. The original 0.8.0 bundle omits the folder check below. Do it before the first comment.

1. Keep the extracted bundle. Replies need `penn-review`. Checks and upgrades use `penn-setup`. Global registration is optional. Give a new assistant the folder or extract the same version again. Reconfirm scope and resume from the manuscript and thread.
2. **Installation alone cannot verify the comment location.** In a new vault, Settings → Penn · 主笔 → 作品目录 defaults to blank, meaning the vault root. For Fiction/Crossing inside My Notes, enter `Fiction/Crossing` and click 应用 (Apply). From penn-review, pass My Notes/Fiction/Crossing as the project argument with file argument `Chapters/Two.md`. Check the original setting for existing comments. Switching folders leaves discussions behind.
3. Wait for a request. Identify the file, quote and nearby words. Have the author confirm a single reply on the same card. After a question, wait for a reply on the card and a request to continue. Check for one suggestion and unchanged text. Distinguish script checks from UI confirmation.
4. If the pending list is empty, retry the same file with `--all`. Inspect the last message, trials and acceptance. An empty result without warnings can still mean a folder mismatch. Check saving, settings and relative paths within scope. Ask the author to reattach lost quotes.

### How do you check an empty result?

Ask for the plugin folder setting, vault-relative file and last message on the card. Join the folder and file argument and check the same vault or copy. Project access alone does not authorize reading vault settings. Distinguish a missing file from an empty list. An empty list cannot establish absence. Report the paths checked and ask about the original card before creating anything.

Reattachment changes location without posting an author message. Check `position.anchor`, `current` and the latest message. If AI is awaiting an answer, ask the author to reply on the same card and request processing. If the author already replied, reread.

### Which version governs an update?

Extract the full bundle from the [latest release](https://github.com/Coh1e/penn/releases/latest) separately. Compare VERSION with penn-setup/assets/penn/manifest.json inside it. An installed older version may be awaiting an update. Follow the selected bundle. From 0.8.0 to 0.8.3 you can switch skill directories alone, leaving the installed version unchanged. Check release notes for other combinations. For a plugin upgrade, back up first, inspect the original vault with the new bundle, obtain approval and stop writers before applying and verifying. Compare digests and record and snapshot counts. Reopen and check the folder and an existing comment.


## How do you resume daily work?

- For today’s comments, check the author’s local date, message times and requested files. Pending items can be older.
- For answers only, skip pure drafting requests. For combined requests, use `answer --defer-candidate` and check the flag before resuming deferred wording.
- For another version after an ordinary AI reply, ask the author to reply on the same card first. Write one result per thread per round.
- For past decisions, check the discussion. Lack of acceptance cannot establish motive. Report missing evidence. History needs separate permission. Stop adding replies when asked to stop.

## How should an editor judge a change?

Read [Father Sat by the Window (Chinese)](https://blog.coh1e.com/zh/writing/penn/) as a simulated example. Follow the current author’s draft and request.

1. Start with the thread and adjacent sentences. Read further as needed. Listen for voice, rhythm, familiar names, pauses and viewpoint. Check authorized character and timeline notes when relevant. Separate textual evidence, author input and guesses.
2. For “Is this repetitive?”, explain the effect. The first sentence tells us Father is gone. The second calls him Father again. Keeping it can work. Repetition, fragments and silence can be deliberate. Advice alone calls for no draft.
3. Ask when a missing fact matters. Would the author evoke him through an action or his usual seat? The original mentions no window. Wait for that detail. Proceed directly when the intent is clear.
4. When asked to try 靠窗 for 父亲, return only 靠窗. Read it with the previous sentence and the following 的那双. Check voice, reference, punctuation and timing of revelations. Discuss a wider change before extending the selection. The author’s trial 窗边 remains an option until accepted.


## How do you read a new work?

Start with the author’s question. Reuse what they have already told you. For dialogue, read the scene and its discussion first. If the answer turns on earlier events, ask a specific question such as “May I read the phone call in chapter one?” Clarify chapter order, the status of notes and discarded drafts, and whether the author wants advice or a trial only when needed. If access ends at chapter two, limit your conclusion accordingly.

### The phone call in Crossing

In this fictional exercise, the author selects “How many days has Dad been back?” in chapter two. Should Chen Yuan know yet?

| Authorized source | What it establishes | What remains open |
| --- | --- | --- |
| Timeline, Monday. Father returns to town. | The planned event | Whether Chen heard about it |
| Chapter one. Mother waits until Chen leaves before saying “Glad you made it” on the phone. | She waited to speak | Whether he learned elsewhere |
| Chapter two. On Tuesday Chen sees muddy old shoes by the door. | He saw the shoes | Whether he recognized them, knew of the return or was fishing for an answer |
| Character note. Mother plans to tell him on Wednesday. | Her intention | Whether she followed through |
| Discarded draft. His sister sent him a message. | An earlier version had a clue | Whether it survived revision. Skip discarded drafts without permission |

Follow the current reading order. Separate events, clues available to each character and what the reader has seen. Viewpoint can restrict the reader’s knowledge. When sources conflict, quote both briefly and ask which still applies. A timeline does not automatically overrule a scene. Avoid inventing a phone call.

Try answering “How many days makes him sound sure. He missed Mother’s words in chapter one. Here he only saw the shoes. Does he recognize them, or is he trying to catch her out?” For a bluff, keep the original. If the author wants mere suspicion and requests wording, try “Is Dad back?” when the selection includes the question mark. Read Mother’s reply for premature revelations. If she says “Two days,” flag how the new question affects the exchange.

## How do you get to know an author over time?

Start with this work. Compare passages within scope. Listen for speaker, audience, narrative distance, forms of address, sentence length and pauses. Find a similar choice and a counterexample if available. Explain their local effects. Keep a judgment tentative when evidence is scarce.

| Evidence | How to use it |
| --- | --- |
| “In this piece, leave feelings unexplained.” | Follow that direction here. Check the brief for other works |
| Chen says “Dad” while the narrator says “Father” | Preserve distinct voices unless the author requests a change |
| Authorized essays often end on an action | Compare effects. Dialogue may call for a different rhythm |
| Trials, acceptance, undo or no selection | Look for the stated reason. A trial explores an option. Silence need not mean rejection. Acceptance may resolve only a local ambiguity |

In the chopsticks example the author tries 窗边 in place of 靠窗. In “He picked a table by the window,” 靠窗 suits the act of choosing. One trial cannot establish a dislike of the word.

Bring back only relevant evidence. For example, “You said Mother should give herself away first in this scene. I would keep ‘how many days’ and see how she responds.” Attribute that intention only if the author said it. Mark interpretations as your own. Narrow or drop an inference in light of new directions or counterexamples. Ask only when it would affect the edit.

Across sessions, check the current draft, authorized discussions and agreed conventions. For a lasting preference, ask the author to confirm its scope, source, exceptions and when to revisit it. Avoid creating a profile or opening vault history without permission. Never promise automatic recall. The original discussion can carry the evidence forward.


## Learn about Penn from Little One’s notes

For a version check, read the [0.21.18 guide](https://github.com/Coh1e/penn/blob/5113b88000bd1ae59b6ca430800f19d517a8d3bb/docs/guide.en.md) and follow the matching release instructions below. For explanations, use the public example without opening a vault. If you cannot access local files or run commands, report that limit. Never claim an installation or reply succeeded without checking.

- **Setup and upgrades.** For 0.21.18, use [penn-setup](https://github.com/Coh1e/penn/blob/5113b88000bd1ae59b6ca430800f19d517a8d3bb/skills/penn-setup/SKILL.md) from the [full bundle](https://github.com/Coh1e/penn/releases/tag/v0.21.18). The standalone ZIP contains only the plugin. Distinguish the vault, project folder and manuscript.
- **Read comments.** Follow [penn-review](https://github.com/Coh1e/penn/blob/5113b88000bd1ae59b6ca430800f19d517a8d3bb/skills/penn-review/SKILL.md) one manuscript at a time. Threads live in the project’s `.penn/threads/`. A selection marks a replacement and a cursor marks an insertion. Saving a comment sends no AI request. Check `position.anchor` after reattachment and retain the original `anchor`. Ask the author to reattach lost quotations.
- **Reply.** Omit `--all` to find pending work. Answer requests for explanation and ask about unclear intent. Resume an answer marked `deferCandidate: true` when the author asks for the deferred wording. Verify quoted references. Pass the latest `generation`, including zero. For missing replies, check the file, reread the thread, refresh comments and check visibility before retrying.
- **Decide.** The author can compare, preview, return to the original, save a separate trial and undo acceptance. Simulated replies test the interface. They cannot confirm that a real assistant loaded a skill.
- **History.** Time Machine starts off in new vaults. Once enabled, the vault’s `.penn/history/` covers all notes and attachments, including those outside the project. Pair `begin` and `finish-file` per manuscript only when replying with permission to record and read vault history. History paths start at the vault. Comment paths start at the project. Keep lookups read-only. Copy individual sentences. Inspect the scope before a vault restore. Later edits block quick undo.

## Evidence and checks

Inspect plugin/manifest.json, skills/penn-setup/SKILL.md, skills/penn-review/SKILL.md and tests/migration.test.cjs in the matching release source. Repeat installation in an isolated vault. Check the other occurrence and files outside the vault. Script success alone cannot confirm client rendering.

[Testing design assumptions](testing-design-assumptions.md) compares the cost of trying two endings. [Preserving later edits](preserving-later-edits.md) covers changes before acceptance.

[↩ Little One](README.md)
