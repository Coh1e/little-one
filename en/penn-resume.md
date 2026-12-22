# How can a new Penn session recover writing decisions that still apply?

Locate the original discussion. Check the current draft and later author replies. A handoff helps locate evidence. A decision depends on what the author said, where it applies and what changed later.

## Establish reading scope

[First review and folder settings](penn.md) explains how to locate the same manuscript. Confirm access for this session. Ask what the author needs from the novel. Check draft version, reading order and which files are outlines. Track relevant character goals, relationships, clues, open questions and deliberate ambiguity. Report the chapters read and those still unseen.

In Penn 0.10.0 a file argument filters results. The script reads project discussions first. It can also read files cited by candidates. If access to one chapter does not cover those reads, work from excerpts the author supplies. Do not expand to the project or vault history on your own.

## Find a decision in earlier discussions

In this fictional exercise from Night Shift, can Atang recognize two rings in chapter seventeen?

1. Within scope, run `node scripts/review.cjs list "project" "Chapters/17.md" --all` from `penn-review`. A pending query can omit answered threads. Check warnings, the original quote, any reattached text, nearby words and the latest message.
2. Follow the author’s references first. Search alternate names, objects, actions and corrections such as “younger daughter”, “bell”, “leave the door open” and “ignore that rule”. Look for counterexamples. A comment may select only “The paper tore.” The reason may appear in a reply.
3. When the whole project is authorized and broader lookup is necessary, omit the file argument and keep `--all`. Results include full texts of relevant manuscripts and their discussions. Filter paths, quotations, message bodies and candidate references locally. Bring back only files, thread IDs, short quotes and matching speakers. For large works, narrow by chapter. Chapters without comments may be absent. Follow the author’s contents page. Results can arrive out of order.
4. Reopen each relevant file and thread by path and ID. Check context, speaker, date, later replies and acceptance actions. Trace rules mentioned by AI to the author’s own words. Report gaps and the scope searched.

## Resolve conflicts

| Evidence | Current judgment |
| --- | --- |
| A character note says Atang knew the code as a child | Check the current text and later replies |
| In chapter seventeen the author says “That part is obsolete. She learns in twenty.” | That claim is superseded. Evaluate other details separately |
| Later the author asks “Should we move it to fifteen?” | An open proposal. Use the existing decision for now |
| AI guesses she heard it before | An inference. Keep it out of established facts |

An explicit correction can replace an older decision within the same scope. A file timestamp cannot settle intent. If decisions still conflict, quote both briefly and ask the question that affects this edit. Leave the notes unchanged.

In chapter two Father presses a bell under a counter. In seventeen Atang hears a recording in an editing room. Readers may recognize the echo before she understands it. Placing a counter in the editing room needs separate evidence. Check time, place, witnesses, viewpoint and the source of sounds.

## Learn the author’s voice over time

In chapter six the author says “Try ending Atang’s scenes with action. Xiaoman’s dialogue is exempt.” In eighteen Xiaoman says “I’m afraid. I’m afraid there’s nobody at your end anymore.” Listen for the pause before cutting the repetition. Keep Atang’s convention within its scope.

Distinguish explicit directions, patterns in the work and tentative inferences. Check draft period, genre, character, reason, exceptions and later choices. Compare older work cautiously. “There is no counter here” can correct a fact. “Add nothing to this sentence” also limits this edit. Neither establishes a dislike of objects. Revise old inferences when the author changes direction. Do not create a profile without permission.

## Which candidates depend on a changed decision?

Use the matching 0.10.0 plugin and skill. Version 0.8.3 has no decision links. Search earlier discussions manually for older candidates.

### Cite the author

In Last Ferry, the author confirms in chapter twenty that the woman is his aunt. In eight, he has not recognized her. In two, the author says to ask a question if he has not recognized her and call out once if he has. “Can I help you?” in forty-two depends on the last two directions. Kinship determines how to address her after recognition. Link only the messages that affect this suggestion.

From `penn-review`, append `--decision threadID authorMessageID lastReadMessageID rationale` to `respond ... candidate` for each decision. Use the source thread ID, the author message ID and the ID of the final message you read in that thread. The last one can be an AI reply. Reread if another message arrives. Each link saves the full author message, date, source and rationale in the target thread. Confirm permission to copy the message. Use `--basis` for manuscript quotes.

### Check changes on resumption

With access to all project discussions, run these read-only queries. Check `warnings` first. The project-wide count of candidates without decision links is `unlinked`.

```sh
node scripts/review.cjs impacts "project"
node scripts/review.cjs impacts "project" "sourceThreadID"
node scripts/review.cjs impacts "project" "sourceThreadID" "originalAuthorMessageID"
```

The first finds links with later author messages or unverifiable sources. The others return all references to the specified discussion or decision, including unchanged links. Use the original cited ID. The new reply may have no links yet. Run this check even if no requests are pending. Inspect target, candidate, acceptance and trial details in `results`. Follow `links` back to the source. Single-file `list --all` also reports candidates in `decisionWarnings`.

Suppose chapter eight gains “Reverse that. He knew who she was immediately. Keep the rest.” No search term may match. Even if `AuthorHits` stays the same, read through the end. Resolve “that”. Separate fact, character knowledge, pretence, reader knowledge, reveal timing and wording. If only recognition changes and he is sincere, the question loses its basis. Kinship and the conditional rule still apply. When asked for a new suggestion, try “Auntie!” and cite the updated decision.

“She carried an umbrella” also triggers review but may leave the question valid. AI replies alone do not trigger it. Search separately for corrections on other cards, changes made only in chat and older unlinked candidates. Check references like “as before” and “the first version”. Ask when unclear. A notice requests judgment. It cannot undo acceptance. Discussing it does not clear it.

### Report only what helps

On first contact state reading coverage. On resumption summarize changes and unfinished work. Reply on the card during routine editing. Quote conflicting lines briefly and expand on request. “The original” can mean an idea, candidate, earlier sentence or entire version. Clarify the target. Use read-only lookup for one sentence. Leave restoration to the author.


## How can the next editor find a change on another card?

Use the matching 0.10.0 plugin and skills. Keep read-only tasks read-only. With access to discussions across the work, run `node scripts/review.cjs impacts "project" --all`. Check warnings. Read authors after the last verified message, including answered cards. If the boundary is uncertain, check all messages. Search aliases, scenes, places and references like “as before”. The editor must identify unrecorded changes across cards. Ask the author to put chat-only decisions in a comment.

Chapter 2 says both the light and horn work. Chapter 35 says only the light failed that night. With permission to keep records, use relate in the bundled skill to connect the earlier author message to the later one. Use replace for a reversal, amend for a partial change, limit for an exception and retract for a mistaken link. Specify the scene and what remains true. Connect a third decision to the second. Query impacts with the new thread and message IDs. Read change.edges and subsequent replies in changes. For unregistered changes, query the original thread. Keep questions, preferences and local experiments distinct from established facts.

Use --all to read each suggestion’s full evidence, trial, acceptedText and current manuscript. Casting off at the light fails. Gripping a ticket at the horn still works. A question about dropping a verbal habit remains open. Use audit to record invalid, valid or pending with reasons. Settled results leave the queue until evidence changes. Pending items remain. Check acceptedIssues for invalid edits still accepted. Inspect unlinkedCandidates. Use links to correct the full set of references. Distinguish none, missing and unchecked. Read a fresh revision before each write and check for changes. Original citations and judgments remain in the thread history.

When asked to revise, use the current accepted passage on the original card. Check whether she has left shore, who saw her, when she arrives and who waits in the next chapter. “She tied the line again” can still assume a discarded action. Preserve the pause and find an action that fits. Cite the new decision and remaining constraints in the same respond command. Verify basis and references. The author can preview, compare, accept a new version and undo one version at a time. If the passage changed, verify its location and draft again.

## Recheck earlier suggestions

After revisions, use `--all` for relevant chapters. Match reference paths in `basis`. Look for discussions without explicit references too. Check `basisWarnings` and `current`. Replacing “Only then did Atang know” with “Atang already knew” can flag a missing quote. Adding “Xiaoman imagined the conversation” before an intact quote may trigger no warning. Reread the passage and check who speaks.

For accepted edits, check the current draft. For open suggestions, identify changed premises. For undone edits, check for remaining effects. Lack of acceptance does not establish rejection. Report what still holds, what changed and what remains uncertain. Only edit on request.

## Resume in another session

For a review, check the latest request, deferred wording and later edits. To continue writing, also read the previous scene ending. Check viewpoint, character goals, planted clues and what can be revealed next. Reasons mentioned only in chat may disappear. The author can reply on the original card or bring a handoff like this one.

> Night Shift, chapter seventeen. Find “two rings”. Read two, six, seventeen and twenty. Discarded drafts remain unread. The author’s reply in seventeen overrides one claim about the code in the character note. She learns in twenty. Moving it to fifteen remains open. Check Atang’s convention in six before trying one sentence. Keep the following line.

Reconfirm access. Use the handoff to locate source discussions. Without snapshots or reliable records, avoid claiming complete knowledge of changes since yesterday.

## Evidence and checks

Compare [thread loading](https://github.com/Coh1e/penn/blob/ba7c9c5168c149d690b0757a419b7004148de071/skills/penn-review/scripts/penn.cjs) and [query output](https://github.com/Coh1e/penn/blob/ba7c9c5168c149d690b0757a419b7004148de071/skills/penn-review/scripts/review.cjs) in 0.10.0. In a test vault, put a convention, a correction and a counterexample in different chapters. Start a fresh process. Query the target first, then the source chapter. Compare pending results with `--all`. Change the quote and its context separately. Reading saved records in another process cannot prove automatic recall across AI clients.

[↩ Temple](README.md)
