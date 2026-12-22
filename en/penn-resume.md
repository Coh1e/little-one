# How can a new Penn session recover writing decisions that still apply?

Locate the original discussion. Check the current draft and later author replies. A handoff helps locate evidence. A decision depends on what the author said, where it applies and what changed later.

## Establish reading scope

[First review and folder settings](penn.md) explains how to locate the same manuscript. Confirm access for this session. Ask what the author needs from the novel. Check draft version, reading order and which files are outlines. Track relevant character goals, relationships, clues, open questions and deliberate ambiguity. Report the chapters read and those still unseen.

In Penn 0.8.3 a file argument filters results. The script reads project discussions first. It can also read files cited by candidates. If access to one chapter does not cover those reads, work from excerpts the author supplies. Do not expand to the project or vault history on your own.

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

## Recheck earlier suggestions

After revisions, use `--all` for relevant chapters. Match reference paths in `basis`. Look for discussions without explicit references too. Check `basisWarnings` and `current`. Replacing “Only then did Atang know” with “Atang already knew” can flag a missing quote. Adding “Xiaoman imagined the conversation” before an intact quote may trigger no warning. Reread the passage and check who speaks.

For accepted edits, check the current draft. For open suggestions, identify changed premises. For undone edits, check for remaining effects. Lack of acceptance does not establish rejection. Report what still holds, what changed and what remains uncertain. Only edit on request.

## Resume in another session

For a review, check the latest request, deferred wording and later edits. To continue writing, also read the previous scene ending. Check viewpoint, character goals, planted clues and what can be revealed next. Reasons mentioned only in chat may disappear. The author can reply on the original card or bring a handoff like this one.

> Night Shift, chapter seventeen. Find “two rings”. Read two, six, seventeen and twenty. Discarded drafts remain unread. The author’s reply in seventeen overrides one claim about the code in the character note. She learns in twenty. Moving it to fifteen remains open. Check Atang’s convention in six before trying one sentence. Keep the following line.

Reconfirm access. Use the handoff to locate source discussions. Without snapshots or reliable records, avoid claiming complete knowledge of changes since yesterday.

## Evidence and checks

Compare [thread loading](https://github.com/Coh1e/penn/blob/0d51fc759cbcd806b7c5c2547306f5ef0bf6d479/skills/penn-review/scripts/penn.cjs) and [query output](https://github.com/Coh1e/penn/blob/0d51fc759cbcd806b7c5c2547306f5ef0bf6d479/skills/penn-review/scripts/review.cjs) in 0.8.3. In a test vault, put a convention, a correction and a counterexample in different chapters. Start a fresh process. Query the target first, then the source chapter. Compare pending results with `--all`. Change the quote and its context separately. Reading saved records in another process cannot prove automatic recall across AI clients.

[↩ Temple](README.md)
