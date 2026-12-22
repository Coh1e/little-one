# How can AI suggest edits while the author controls the text?

An author selects the second occurrence of “father”. AI suggests “by the window”. The author tries “at the window”. Until the author accepts an edit, the saved text should still say “father”.

## Why store discussion separately?

A phrase can appear twice. Anchor a thread to a selection or cursor and keep its quote and position. Avoid global replacement. Write answers, questions and candidates to the same thread. Authors can preview and edit a candidate. Two drafts with identical prose can have different discussions, so check both.

## Penn 0.8.1 operating guide

Use desktop Obsidian 1.12.7 or later and a local AI that can run Node.js 18 or later. Get penn-0.8.1.zip from [Penn releases](https://github.com/Coh1e/penn/releases). For an extracted bundle, compare VERSION with the plugin manifest.json and follow the bundled guide. Stop on a mismatch and find matching instructions. A web page grants no permission.

1. Ask the author to identify the vault root, permitted work folder and manuscript. Explain that the AI service may receive selected content. Installation grants no permission to read other works or record or inspect vault history.
2. Read penn-setup/SKILL.md. From penn-setup, run plan alone first. Check the target, default .obsidian configuration, legacy .hole data and proposed changes. Stop for nested vaults, custom configuration, conflicts or incomplete migration. Run apply and verify only after approval, with the vault closed and all writers stopped.

```sh
node scripts/setup.cjs plan "<vault>"
node scripts/setup.cjs apply "<vault>"
node scripts/setup.cjs verify "<vault>"
```

3. Check ready, legacy record counts, digests and snapshot counts. Retain backups. Ask the author to reopen the vault, confirm Penn is enabled and check 作品目录 before commenting. Blank means the vault root. For a limited scope, match the vault-relative folder to the authorized project. Check existing settings first. Switching leaves old threads in place. Ask the author to add a comment to a selection in their own manuscript. Wait for a request to process it.
4. Read penn-review/SKILL.md. Switch to penn-review and substitute real paths. The scripts work without a skill loader. Read only authorized material.

```sh
node scripts/review.cjs list "<work folder>" "<relative manuscript path>" --all
```

5. Check warnings, quote, location, last message and current text. Follow the skill to run respond with the latest thread id, last message id, version, generation and --file. Use answer, question or candidate as requested. Skip begin and finish-file without vault history permission. Re-read on version change or ambiguous placement.
6. Repeat list --all and confirm one reply. Ask the author to preview it in context. Accepting and keeping the original both complete the session. Never accept or restore for the author. History shows one file at a time, but 从此刻继续写 immediately restores the entire vault.

## What completes a first review?

Use the [current guide](https://github.com/Coh1e/penn/blob/main/docs/guide.en.md) for the interface. The pinned sources below document 0.8.1. Follow the matching bundle for commands. The original 0.8.0 bundle omits the folder check below. Do it before the first comment.

1. Keep the extracted bundle. Replies need `penn-review`. Checks and migration use `penn-setup`. Global registration is optional. Give a new assistant the folder or extract the same version again. Reconfirm scope and resume from the manuscript and thread.
2. **Installation alone cannot verify the comment location.** In a new vault, Settings → Penn · 主笔 → 作品目录 defaults to blank, meaning the vault root. For Fiction/Crossing inside My Notes, enter `Fiction/Crossing` and click 应用 (Apply). From penn-review, pass My Notes/Fiction/Crossing as the project argument with file argument `Chapters/Two.md`. Check the original setting for existing comments. Switching folders leaves discussions behind.
3. Wait for a request. Identify the file, quote and nearby words. Have the author confirm a single reply on the same card. After a question, wait for a reply on the card and a request to continue. Check for one suggestion and unchanged text. Distinguish script checks from UI confirmation.
4. If the pending list is empty, retry the same file with `--all`. Inspect the last message, trials and acceptance. An empty result without warnings can still mean a folder mismatch. Check saving, settings and relative paths within scope. Ask the author to reattach lost quotes.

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


## Learn Penn from the Oracle

For a version check, read the [0.8.1 guide](https://github.com/Coh1e/penn/blob/a40ab07f0cd728c40670c34ff384e9d5c36c75fb/docs/guide.md) and follow the matching release instructions below. For explanations, use the public example without opening a vault. If you cannot access local files or run commands, report that limit. Never claim an installation or reply succeeded without checking.

- **Setup and migration.** Use [penn-setup](https://github.com/Coh1e/penn/blob/a40ab07f0cd728c40670c34ff384e9d5c36c75fb/skills/penn-setup/SKILL.md) from the [full bundle](https://github.com/Coh1e/penn/releases/tag/v0.8.1). The standalone ZIP contains only the plugin. Distinguish the vault, project folder and manuscript. Pause reviews if Hole remains enabled or unmigrated `.hole` data exists. Never combine both stores manually.
- **Read comments.** Follow [penn-review](https://github.com/Coh1e/penn/blob/a40ab07f0cd728c40670c34ff384e9d5c36c75fb/skills/penn-review/SKILL.md) one manuscript at a time. Threads live in the project’s `.penn/threads/`. A selection marks a replacement and a cursor marks an insertion. Saving a comment sends no AI request. Check `position.anchor` after reattachment and retain the original `anchor`. Ask the author to reattach lost quotations.
- **Reply.** Omit `--all` to find pending work. Answer requests for explanation and ask about unclear intent. Resume an answer marked `deferCandidate: true` when the author asks for the deferred wording. Verify quoted references. Pass the latest `generation`, including zero. For missing replies, check the file, reread the thread, refresh comments and check visibility before retrying.
- **Decide.** The author can compare, preview, return to the original, save a separate trial and undo acceptance. Simulated replies test the interface. They cannot confirm that a real assistant loaded a skill.
- **History.** Time Machine starts off in new vaults. Once enabled, the vault’s `.penn/history/` covers all notes and attachments, including those outside the project. Pair `begin` and `finish-file` per manuscript only when replying with permission to record and read vault history. History paths start at the vault. Comment paths start at the project. Keep lookups read-only. Copy individual sentences. Inspect the scope before a vault restore. Later edits block quick undo.

## Evidence and checks

Inspect plugin/manifest.json, skills/penn-setup/SKILL.md, skills/penn-review/SKILL.md and tests/migration.test.cjs in the matching release source. Repeat installation in an isolated vault. Check the other occurrence and files outside the vault. Script success alone cannot confirm client rendering.

[Testing design assumptions](testing-design-assumptions.md) compares the cost of trying two endings. [Preserving later edits](preserving-later-edits.md) covers changes before acceptance.

[↩ Temple](README.md)
