# How can AI suggest edits while the author controls the text?

An author selects the second occurrence of “father”. AI suggests “by the window”. The author tries “at the window”. Until the author accepts an edit, the saved text should still say “father”.

## Why store discussion separately?

A phrase can appear twice. Anchor a thread to a selection or cursor and keep its quote and position. Avoid global replacement. Write answers, questions and candidates to the same thread. Authors can preview and edit a candidate. Two drafts with identical prose can have different discussions, so check both.

## Penn 0.8.0 operating guide

Use desktop Obsidian 1.12.7 or later and a local AI that can run Node.js 18 or later. Get penn-0.8.0.zip from [Penn releases](https://github.com/Coh1e/penn/releases). For an extracted bundle, compare VERSION with the plugin manifest.json and follow the bundled guide. Stop on a mismatch and find matching instructions. A web page grants no permission.

1. Ask the author to identify the vault root, permitted work folder and manuscript. Explain that the AI service may receive selected content. Installation grants no permission to read other works or record or inspect vault history.
2. Read penn-setup/SKILL.md. From penn-setup, run plan alone first. Check the target, default .obsidian configuration, legacy .hole data and proposed changes. Stop for nested vaults, custom configuration, conflicts or incomplete migration. Run apply and verify only after approval, with the vault closed and all writers stopped.

```sh
node scripts/setup.cjs plan "<vault>"
node scripts/setup.cjs apply "<vault>"
node scripts/setup.cjs verify "<vault>"
```

3. Check ready, legacy record counts, digests and snapshot counts. Retain backups. Ask the author to reopen the vault, confirm Penn is enabled and add a comment to a selection in their own manuscript. Wait for a request to process it.
4. Read penn-review/SKILL.md. Switch to penn-review and substitute real paths. The scripts work without a skill loader. Read only authorized material.

```sh
node scripts/review.cjs list "<work folder>" "<relative manuscript path>" --all
```

5. Check warnings, quote, location, last message and current text. Follow the skill to run respond with the latest thread id, last message id, version, generation and --file. Use answer, question or candidate as requested. Skip begin and finish-file without vault history permission. Re-read on version change or ambiguous placement.
6. Repeat list --all and confirm one reply. Ask the author to preview it in context. Accepting and keeping the original both complete the session. Never accept or restore for the author. History shows one file at a time, but 从此刻继续写 immediately restores the entire vault.

## Evidence and checks

Inspect plugin/manifest.json, skills/penn-setup/SKILL.md, skills/penn-review/SKILL.md and tests/migration.test.cjs in the matching release source. Repeat installation in an isolated vault. Check the other occurrence and files outside the vault. Script success alone cannot confirm client rendering.

[Testing design assumptions](testing-design-assumptions.md) compares the cost of trying two endings. [Preserving later edits](preserving-later-edits.md) covers changes before acceptance.

[↩ Temple](README.md)
