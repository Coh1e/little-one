# How can a new Penn session recover writing decisions that still apply?

Locate the original discussion. Check the current draft and later author replies. A handoff helps locate evidence. A decision depends on what the author said, where it applies and what changed later.

## Establish reading scope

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

[First review and folder settings](penn.md) explains how to locate the same manuscript. Confirm access for this session. Ask what the author needs from the novel. Check draft version, reading order and which files are outlines. Track relevant character goals, relationships, clues, open questions and deliberate ambiguity. Report the chapters read and those still unseen.

In Penn 0.21.18 a file argument filters results. The script reads project discussions first. It can also read files cited by candidates. If access to one chapter does not cover those reads, work from excerpts the author supplies. Do not expand to the project or vault history on your own.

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

Use the matching 0.21.18 plugin and skill. Version 0.8.3 has no decision links. Search earlier discussions manually for older candidates.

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

Use the matching 0.21.18 plugin and skills. Keep read-only tasks read-only. With access to discussions across the work, run `node scripts/review.cjs impacts "project" --all`. Check warnings. Read authors after the last verified message, including answered cards. If the boundary is uncertain, check all messages. Search aliases, scenes, places and references like “as before”. The editor must identify unrecorded changes across cards. Ask the author to put chat-only decisions in a comment.

Chapter 2 says both the light and horn work. Chapter 35 says only the light failed that night. With permission to keep records, use relate in the bundled skill to connect the earlier author message to the later one. Use replace for a reversal, amend for a partial change, limit for an exception and retract for a mistaken link. Specify the scene and what remains true. Connect a third decision to the second. Query impacts with the new thread and message IDs. Read change.edges and subsequent replies in changes. For unregistered changes, query the original thread. Keep questions, preferences and local experiments distinct from established facts.

Use --all to read each suggestion’s full evidence, trial, acceptedText and current manuscript. Casting off at the light fails. Gripping a ticket at the horn still works. A question about dropping a verbal habit remains open. Use audit to record invalid, valid or pending with reasons. Settled results leave the queue until evidence changes. Pending items remain. Check acceptedIssues for invalid edits still accepted. Inspect unlinkedCandidates. Use links to correct the full set of references. Distinguish none, missing and unchecked. Read a fresh revision before each write and check for changes. Original citations and judgments remain in the thread history.

When asked to revise, use the current accepted passage on the original card. Check whether she has left shore, who saw her, when she arrives and who waits in the next chapter. “She tied the line again” can still assume a discarded action. Preserve the pause and find an action that fits. Cite the new decision and remaining constraints in the same respond command. Verify basis and references. The author can preview, compare, accept a new version and undo one version at a time. If the passage changed, verify its location and draft again.

## Recheck earlier suggestions

After revisions, use `--all` for relevant chapters. Match reference paths in `basis`. Look for discussions without explicit references too. Check `basisWarnings` and `current`. Replacing “Only then did Atang know” with “Atang already knew” can flag a missing quote. Adding “Xiaoman imagined the conversation” before an intact quote requires checking materialWarnings for context changes. Reread the passage and check who speaks.

For accepted edits, check the current draft. For open suggestions, identify changed premises. For undone edits, check for remaining effects. Lack of acceptance does not establish rejection. Report what still holds, what changed and what remains uncertain. Only edit on request.

## What remains unread or unrepaired?

Use the matching 0.21.18 bundle. Confirm scope first. Keep read-only tasks read-only. Run these commands in penn-review. Use supplied excerpts if access is limited.

```text
node scripts/review.cjs inbox "project"
node scripts/review.cjs inventory "project"
node scripts/review.cjs impacts "project"
```

Check warnings. The inbox tracks author message IDs, including answered threads. The default shows unfinished work. Use --unread for unread messages and checks after a restore. Use --all to include completed items. After a restore, verify previous and reason against the restored timeline. With write permission, use progress per message. Distinguish read, understood, recorded, pending and done. Classify decisions, revisions, exceptions, preferences, proposals, unrelated remarks and unclear references. Skipped chapters stay unread. Editors share progress in this work. Do not assume older messages were read before the upgrade.

Use inventory only with permission to list the work folder. It lists ordinary Markdown files, excluding hidden paths and links. If hasThread is false, read relevant material separately within scope. State what you read and what is missing. Only the scene list may show that the outbound journey took place the day before the holiday.

Check acceptedIssues and open reviews in impacts. Use --all for full evidence. Restoring the Willow Bay stop makes departure possible. If Jiu must stay aboard, “Jiu jumped off at Willow Bay” still fails. Check whether he cannot go home or chooses to stay. Who waits outside? Who knows in the next scene? Verify every necessary condition. Correct verdicts that contradict their reasons.

Before sending, read all applicable revisions and exceptions. Cite each with --decision. Once verified, add --reviewed with the latest revision to the same respond command. This distinguishes known links from later changes. Leave unverified evidence open. Distinguish original, trial and accepted wording. Accepting identical text or undoing that acceptance alone does not invalidate a verdict. Check evidenceChanged, wording and previousAudit. The last field is historical.

Track repairs independently. The states are open, proposed and check-location. A reply, pending verdict, new suggestion or completed reading cannot fix a passage. Check the text after acceptance and check the earlier issue after undo. After a manual edit, reattach the passage and read it in context. Use resolve with the current version and reason. If the original works again, explicitly record valid. Hand off the current problem, proposed text, unread material, open decisions and next step. See the bundled penn-review/SKILL.md for commands.

## How can an editor verify reading, inherited conditions and repairs?

Use 0.21.18. Check permissions first. Leave records unchanged for read-only work. Run the commands from penn-review with the prefix `node scripts/review.cjs`. Reading, decisions and verification require separate evidence.

**Manuscripts.** Use inbox for author messages. Plain inventory lists paths and discussion coverage. Use reading with a relative path to read one file. Add --text for text and progress history. Use inventory --reading only with permission to read all manuscripts. Follow the bundled skill. Pass the latest cursor, stage, line and notes to mark-read. Specify skipped sections, evidence and open questions. Check changed after edits and recheck after a restore. Notes in .penn/reading follow relative paths and do not roll back with vault history. Check renames separately. A record cannot prove comprehension.

**Decisions.** Use trace with the thread and author message IDs for “Only on the solstice.” Follow upstream to “Cancel the first sailing” and “Both winter ferries run.” Check quotes, exceptions, replies and the timeline. Follow required conditions through amend and limit. Stop inheritance at replace. Use impacts to find indirect dependents. Correct missing citations with links. Cite all required conditions with --decision before confirming --reviewed with the latest revision. Use scope only if a later message in the same thread, such as the captain’s surname, is irrelevant to every use of that decision. Undo the exclusion with recheck. Read inbox for unregistered changes on other cards.

**Repairs.** Review queries can read passages with invalid verdicts. Check access and warnings. Compare original and actual text and both candidate IDs in acceptedIssues. The verify state means a replacement awaits verification. If the ferry was cancelled, changing “She caught the morning ferry” to “The morning ferry sailed” leaves the conflict. If she folds her ticket, check when she bought it, the evening service and later scenes. Read the actual insertion.

After acceptance, audit currentCandidate again. Once valid, use resolve with the issue identifier (openedBy in 0.21.18, candidate in 0.12.0), fresh revision, current version and reason. The replacement must change the passage. Use manual after reattaching a hand edit, removed after verifying an empty position, decision after citing and checking a changed decision, and keep for an explicit author exception. The last two require a later author statement and its thread ID. Earlier closures without evidence may reopen. Leave uncertainty open. Never accept, undo or restore for the author.

**Handoff.** Compare checks in impacts --all with reading claims, missing relations, affected candidates, reviews and repairs. Check unread files, pending requests, lost positions and unlinked suggestions separately. Report actual coverage, verified repairs, replacements awaiting checks, author exceptions and next steps. Recheck after undo or a location change. An empty list cannot certify the work.

## What if the work changes without a new comment?

From 0.13.0, check access to discussions, manuscripts and sources. Leave read-only tasks unchanged. Run these commands from penn-review. The impacts and list commands check recorded sources and passages with open issues. Use inventory --reading only with access to the whole work.

```text
node scripts/review.cjs inventory "project" --reading
node scripts/review.cjs reading "project" "18.md" --text
node scripts/review.cjs impacts "project" --file "Timeline.md"
node scripts/review.cjs impacts "project" --all
```

1. Check warnings, changed and missingReadings. Treat possibleLine as a clue. Reread ambiguous or missing lines and older records without anchors. By default mark-read saves a short excerpt. Add --snapshot only with permission to keep a full copy. Later reading --text can show changedSpan between the common prefix and suffix. Reading notes are independent of vault history. Confirm a missing original and an identical, unambiguous destination before resume-reading. Check copies, splits, merges and rewrites separately. Review old paths in citations and comments.
2. Record every source for your interpretation with mark-read --depends, including its current version. Retain all dependencies still in use. Even a checked chapter can show reading.understanding as recheck. Follow dependencyChanges through reading notes and accepted suggestions. Separate author decisions, manuscript facts, reference notes and inferences. Investigate changes in intent, partial revisions, obsolete notes and deliberate misdirection. Ask if uncertain.
3. Query impacts --file with the earlier path. Compare materials, materialWarnings, decisions and actual text. Check speaker, negation and scope even when the quote remains. With permission, submit the full corrected materials list and a reason. Give path, current version and quote for each. A reason alone retires all material citations. Keep historical evidence. Never clear references merely to pass a check.
4. Closed repairs can reopen. Handle each openedBy in acceptedIssues separately. Recheck sources for the current suggestion and earlier issue. Audit the actual insertion. Resolve and verify each issue. Record distinct issues with separate audit invalid actions. Avoid duplicates.
5. In Backlight the evening bell is silent on the 15th and rings on the 16th. A date change requires another look at “the bell finally rang.” If Qiu brought no bag, check both her grip in chapter 18 and the bag in the drawer in chapter 19. Search for unrecorded causes and consequences. Check what the characters and reader know. Report unread chapters, uncertain inferences, repairs and remaining issues.

0.21.18 · “Use the previous draft” follows the replacement link. Numbered drafts count candidates in thread order. Selection, adoption and verification are separate. Verify the chosen draft to retire the alternative. Record clarify and ask about negation, mixed replies or ambiguous instructions.

0.21.18 · When the author returns from draft three to draft one, check selectedFrom and each issue’s drafts. Adoption and verification retire reminders for the skipped versions. Reassess each issue against the selected text. Revisit recheck after later edits.

0.21.18 · The default impacts list filters for drafts needing review. An audit can still require a separate correction disposition. Check next, fresh and previous in corrections.

0.21.18 · Outdated notes and questions remain in handoff.outdated. Mentioning a candidate in a handoff does not create a correction. Check corrections for dependencies on actual judgments, distinguishing previews from recorded work.

0.21.18 · A single reply can request edits in one chapter and discussion only in another. Scope the new decision with relate --part, cite --decision-part on drafts and --author-part on judgments. For older drafts restate all links with exact excerpts. Only disjoint, explicitly scoped excerpts exclude an upstream decision. Check missingDecisions and cite file titles accurately.

0.21.18 · Check materialWarnings and missing under impacts --all before auditing. Update citations with materials, confirm incidental changes with context and complete applicable upstream decisions using links. Refresh revision. Both valid and invalid require current evidence. Use pending while unresolved.

0.21.18 · For a draft relying on two judgments repeat the whole group, for example `--topic OBJECT_TOPIC OBJECT_REV "identify torch" --topic KNOWLEDGE_TOPIC KNOWLEDGE_REV "limit viewpoint"`. Take topic and id from the same handoff.current entry. Correct malformed arguments before checking for stale interpretations.

## Where did the original problem go after three drafts? (0.21.18)

The first draft wrongly says Xu Ning missed a shift change. The next removes the explanation. The author moves a cup to the edge of the desk. A later edit changes enamel to glass. The third draft restores enamel. Whether the gesture should be gentler remains a separate question.

**Track each concern separately.** Start an issue for each problem, naming the first draft and its evidence. Use --replaces in the same thread. Carry each issue forward by ID and consult issues for its history. originalRemaining records the delivery note. Read openIssues and outstanding for current work. Reconstruct older issues by reading the thread.

**Record what the author chose.** Distinguish deferral, rejection, keeping both alternatives, choosing a specific earlier draft and explicitly retaining the original. Cite the reply and ask when ambiguous. Leave adoption to the author.

**Check the text on the page.** Compare original, trial, accepted and current wording under prose. Ask for relocation if the anchor is lost. Verify the replacement and resolve each problem separately. Verified successors retire old delivery reminders while unresolved work stays visible. Recheck changed passages and evidence before declaring a recurrence. For a small gesture edit, reassess each premise and carry over only those still supported.

“Make it gentler” could mean pushing the cup with two fingers. Adding “without a sound” may imply a wish to avoid alerting someone. Check viewpoint, listeners and intent before adding that implication.

## Does a scenery edit reopen every review? (0.21.18)

Changing two trees to three leaves “Qing had already read the letter” intact. Reread the scene and timeline. If the trees have no bearing on the reading, record why with `retain refresh`. A new sentence saying she forged the letter changes the interpretation even if the quotation survives. Investigate missing or repeated quotations and other counterevidence. Use `retain reword` only for equivalent wording. Preserve who, when, scope, negation and certainty.

**Check each dependency.** “She sat beside the old piano, wondering what the pages said.” The piano is established. Is she wondering or pretending? Use `premise` to confirm the setting and mark the timing uncertain. Keep both citations and any open edits. Save your place and remaining questions with `inspect partial`. Mark checked only after examining viewpoint, movement, causality, knowledge and author decisions. A rejected premise can finish inspection while the draft still needs work.

**Resume by chapter.** Check permissions, warnings, messages and current text. Under briefing → handoff.coverage, byFile and toInspect show unexamined, partial and changed drafts. Read findings and inspection.previous. Check unfinished, deliveries, downstream effects and repairs separately. Search affected chapters for unrecorded assumptions and paraphrases whenever a new fact emerges.

**Follow the author’s choice.** The author says she read it before entering. Try “She sat beside the piano and looked up at him. ‘Let me guess?’” Cite the old draft, intended fix and remaining work with --replaces. Wait for the author. Read any reply and cite an explicit choice to keep the original. After adoption, reread the actual wording in context, resolve outstanding issues and verify the passage. Recheck after undo or loss of location.

## Can an empty queue hide an old mistake? (0.21.18)

A broken radio led the editor to assume the brother had missed the ferry cancellation. “She believed him. He was in the dark too.” A signed receipt overturns the assumption. If the draft lacked a citation, the queue could be empty while that line survived.

**Check scope first.** With permission to read the whole work, threads and sources, inspect briefing warnings, identity alerts, inbox, unread chapters and handoff.coverage. Run `coverage WORK`. Compare original drafts, current wording and accepted text. linked records citations, none records an explicit finding of no interpretation dependency, unchecked means unexamined and uncertain needs evidence. possible contains word matches. Paraphrases may have none. Check even linked drafts for missing premises.

**Recover the original interpretation.** Use `understanding WORK TOPIC` to locate the historical revision. With permission to write, use premises to cite the earlier assumption. To correct a link, restate the complete intended set and explain why. Use none for punctuation alone and uncertain when evidence is missing. Check `coverage WORK CANDIDATE` for original links, current links and history. This preserves the author’s words and manuscript.

**Read once and decide each dependency.** “He sincerely hoped she would catch the ferry” depends on both knowledge and motive. The receipt changes what he knew. His motive remains open. Reading plans, notes and watch terms alone leave verdicts intact. Recheck substantive changes to claims, scope or evidence. Check viewpoint, timing, positions and possession before drafting. If she has pocketed the ticket, he cannot hand it back without an intervening action.

**Report separate counts.** For example, six drafts include three linked, one explicitly independent and two awaiting inspection. One draft still has two unresolved premises. Chapter three remains unread and one accepted passage awaits verification. Check downstream effects, repairs and messages separately. Report gaps without writing in read-only mode.

## What happens to drafts after a misreading? (0.21.18)

I gave Cen Qing a light tone when she said the ferry would run. I thought her phone was off before the cancellation notice arrived. A signed receipt places it earlier. That rules out ignorance. It leaves her motive open. The tone may still work for a different reason.

1. Attach the exact judgment revision with `--topic`, connect inferences to premises with `--uses`, and cite the text and author separately. “Leave her motive implicit here” applies to this scene. It says nothing about the attendant. Ask before inventing a missed shift. Distinguish polish, narrative changes and proposed facts.
2. With permission to read the work, check `briefing`, warnings, unread passages and handoff.leads. Track names, aliases, events, times and objects. An eight o’clock check-in can coexist with a nine o’clock sailing. Dismiss only the specific match after checking context. Weak matches are references. Review dismissed entries if the evidence changes.
3. Revise or withdraw the original topic and revisit dependent inferences. Inspect handoff.corrections.open. A preview precedes correction. After correction each item persists until addressed. Follow routes through direct citations, premises, author messages and overlapping passages. Legacy reconstructions can be incomplete. Even with an empty affected list, check `impacts --all`, unlinked drafts, discussions and accepted text for undocumented connections.
4. Leave a concrete handoff. “Keep the tone, withdraw the rationale. Ask about the attendant in chapter three. Verify the accepted line in chapter six.” Keep unresolved work open. Reread actual prose and check each repair before closing. Inspect closed, history and reopened items. Bind the next note to its tasks and run briefing again. In read-only mode report findings. Obtain permission before storing quotations, judgments or dispositions.

## How to keep a misreading out of the next session (0.21.18)

In Empty Seat the inspector circles the 15th in a column. A reviewer assumes the column is on the ticket and asks the next session to change the 15th to the 16th. The author later specifies that the ticket shows the 16th. The circle is on the interview record. Following the old instruction would erase the intended discrepancy.

### Start with live work

With permission to read the entire work and discussions, run `node scripts/review.cjs briefing Work` from penn-review. Check warnings and identity alerts. Read handoff.live for downstream checks and repairs. Compare outstanding and acceptedIssues. Only current notes and questions appear in their active lists. See outdated for reasons and before-and-after changes. Never act on stale instructions in recheck. If there is no current note, rebuild the handoff from the text, author messages, verification reasons and unread material.

As the author you can ask “Which line made you think the date needs editing? Show me the ticket, the interview record and the last review reason.” Point out the passage and exceptions. The reviewer should correct the same topic and identify advice to revisit.

### What would disprove my reading?

A dead phone does not prove he missed the notice. Check matching lines, messages, related claims and links in handoff.leads. Read adjacent sentences. Search aliases, synonyms and the opposite sequence of events. If he read the notice before the battery died, record that knowledge first. Then correct the inference and review dependent advice. Knowledge alone does not prove a lie.

Get permission to save records. Refresh briefing after each write. Use current memoryCursor, cursor and key values. Substitute actual paths, IDs, excerpts and versions.

```sh
node scripts/review.cjs understand Work memoryCursor new inference Platform "He may have missed the notice" "Check messages" "Dead phone" --quote 17.md version "battery died" --watch delay --watch read
node scripts/review.cjs understand Work memoryCursor new knowledge "Before shutdown" "He read the notice" "Check dialogue" "Missed the sequence" --quote Messages.md version "read the delay notice" --relation refutes oldTopic
```

Link new evidence to a specific previous revision with supports, refutes, limits, except, replaces or questions. All except supports request a review. Correct the same topic with all relevant evidence. Text matches can miss paraphrases or find namesakes. Repeat --watch for extra terms. Search existing material before recording a first interpretation. The reviewer must judge meaning.

### How much does one author edit tell you?

Compare proposals, trials, acceptances, undo and actual text in handoff.choices. Record an observation with inference and --choice candidateID. The author may have cut “He was nervous” because his hands already shook. Find a scene where the author kept a thought. Ask “Should this action convey his nerves on its own, or should we avoid his thoughts throughout this chapter?” If the author says “Only on the platform,” cite the message and scope in preference. Link it to the old preference with limits. Check handoff.affected for advice sharing the source message or quote. One acceptance, undo or silence cannot establish a lasting preference. Withdrawing a judgment preserves history and backups. There is no command to erase these records permanently.

### Bind a handoff to the work it requests

```sh
node scripts/review.cjs understand Work memoryCursor new handoff "Chapter 19" "Distinguish ticket and interview record" "Check the circle" "Ambiguous column" --impact issueId --reading 19.md
node scripts/review.cjs impact Work 19.md cursor key misread "The interview says 15. The ticket says 16."
```

Use --impact issueId, --repair openedBy, --candidate candidateID and --reading path as applicable. Changed dependencies remove old instructions from notes. Without direct task links, progress changes across the work trigger conservative review. Update the same topic and refresh briefing. Use understanding for previous evidence and judgments. The system does not write a new literary judgment for you.

For downstream impacts use fixed, misread, kept, withdrawn, superseded or deferred. Give the evidence, successor or missing information. Deferred remains open. For a misread accepted passage, first audit valid again. Use resolve misread with --passage and a cited source or decision. Repeat --frame for context inside the selection, for example `--frame ActualDate "Ticket shows 16"`. Changes to cues such as dreams block automatic carryover. Read across paragraphs for viewpoint shifts, irony and implication.

## How can a reviewer correct a misreading? (0.16.0)

In Empty Seat the timetable says the 16th. He says the 15th. At first the reviewer suspects a continuity error. Then a message shows that he read the new date. He may be lying. When the author says “Do not explain why he lies,” the reviewer has a reason to keep the line. The next session needs the evidence behind each step.

### Leave a judgment that someone can correct

With permission to read the entire work, sources and discussions, run `node scripts/review.cjs briefing Work` from penn-review. For a read-only task, report in chat. Get permission before using understand. Records in .penn/understanding include excerpts and author messages. Include hidden directories in backups. Keep preferences local to this work.

Start with handoff.notes, questions and unread. Then check current and recheck. Current means the cited evidence has not triggered a review. An interpretation can still be wrong. Check the status of notes and questions too. Use understanding with the topic ID to recover the original judgment, evidence, corrections and withdrawal reasons. Refresh briefing after each write. Use the latest memoryCursor and replace all example IDs and versions.

```sh
node scripts/review.cjs understand Work memoryCursor new fact "Timetable" "Departure on the 16th" "Check notice" "Explicit date" --quote Dates.md version "Evening of the 16th"
node scripts/review.cjs understand Work memoryCursor new inference "Platform" "He may remember the wrong date" "Check the message" "Dates differ" --uses factTopic --quote Seat.md version "The 15th."
node scripts/review.cjs understand Work memoryCursor inferenceTopic inference "Platform" "He knows and may conceal it" "Check inspector response" "Found the message" --uses factTopic --quote Seat.md version "The 15th." --quote Message.md version "He read the notice"
node scripts/review.cjs understand Work memoryCursor new preference "This scene only" "Leave motive implicit" "Check later exceptions" "Author request" --author thread authorMessage latest
node scripts/review.cjs understand Work memoryCursor new handoff "Through chapter 18" "Keep dialogue. Check ticket date." "Inspection in 19" "Does the inspector know?" --uses inferenceTopic --uses preferenceTopic
node scripts/review.cjs understanding Work inferenceTopic
node scripts/review.cjs understand Work memoryCursor oldTopic withdraw "The scene is now a dream"
```

Cite passages separately for facts (fact), character knowledge (knowledge) and statements (speech). Cite the author for intent and explicit preference. If the author repeatedly cuts explanations, record the observation and exceptions as inference. Ask about scope. Use question for open matters. Connect changed decisions across discussions with relate. Update the same topic with all remaining evidence. --uses binds a specific revision. When a premise changes, check the original passage or message before revising dependent interpretations and handoff notes.

### How to continue when reminders return

- **The timetable changed again.** An issueId in outstanding tracks one impact. The key applies to this check. Read previous, reason and needsRecheck. An explicit revise stays open until verification or removal of the dependency. Even if the date returns to its old value, confirm the reversal and read the edited downstream scenes.
- **Three reminders for one ticket check.** Compare direct links, indirect effects and adopted references. If they concern the same action, use `node scripts/review.cjs group-impact Work 19.md cursor TicketDate "Same inspection" key1 key2`. Check sources in impactGroups. Use - for the label to remove a grouping. Verify each source separately.
- **Only another sentence changed.** Append `--passage "He flattened the ticket."` to material or decision references in resolve or bind. Quote unique text inside the selection. Read the next accepted revision and audit valid. A matching local sentence and evidence can show carried. Recheck ambiguous quotes, context changes and negations. Check speakers, viewpoint and irony across sentences yourself.
- **The old name already belongs to a new chapter.** Check warnings and identityAlerts. Compare comments, anchors, target versions and permitted history. After confirmation, end writes, back up and close the vault. Run `node scripts/review.cjs move-file Work Prologue.md Snow.md snowVersion "Old name reused after move" --reuse newPrologueVersion`. Check both texts, identities, references and anchors. Stop for mismatched versions, mixed histories or ambiguous copies.

Tell the author how far you read, which line stays, why the judgment changed and what remains open. For example, “He read the message, so I kept ‘the 15th.’ I still need to check the date the inspector saw on the ticket in chapter 19.” Updating handoff cannot close a repair.

## Resume Empty Seat in another session (0.15.0)

Authors can rename a file, even just after accepting a revision. Confirm its destination before the next review. Wait for migration before reusing the old name. Ask the author and read each text again if evidence is insufficient, the text changed during the move, chapters split or merged, copies exist, or the target has independent records. Never guess identity or restore a vault for the author.

### Report what you found

From penn-review run `node scripts/review.cjs briefing Work` with permission to read the entire work, sources and discussions. For read-only work, query and report only. For access to one chapter only, request excerpts. The writes below require separate permission. Replace placeholders with current values. Refresh revision, cursor, key and signature after each write.

1. Check warnings, missingThreads and missingReadings. continued identifies a successor. Check documentId, moves and reusedPath in files for multiple renames and reused names. End writes, back up the vault including hidden folders and close it. Use move-file below. With history permission use timeline --follow to check snapshots. If the last accepted position matches but the reading note is older, migrate and read again. For requiresReread, changed or recheck, verify the text before using old interpretations. Read unread chapters from the start.
2. Check pending in discussions, author messages in inbox and gaps in checks. Use trace for decision sources and exceptions. Follow priorities and read the context with reading --text. Check candidates and unlinked. impacts --file filters candidate sources. Check downstream chapters separately. briefing omits full manuscripts and vault snapshots.
3. Compare outstanding, acceptedIssues and verifiedRepairs. Report changed interpretations, retained lines, edits needed and missing evidence. Lists cover recorded links only. Search for names, objects, dates and consequences in chapters without comments. State what you did not read.

### Two checks in chapter 19

```sh
node scripts/review.cjs mark-read Work 19.md cursor checked 42 "Check ticket scene" --condition Dates.md version date --condition Dates.md version ticket
node scripts/review.cjs impact Work 19.md cursor key verified "The station name changed. The paper ticket still works."
```

Register each condition before the source changes. After a change, select its chapter and key in outstanding. Use pending for missing evidence, revise for a required edit and verified after checking the passage and consequences. See reading.verifiedChanges in files. If you find contrary evidence, use that key and the latest cursor to return the item to pending. This does not close a repair. Check new versions again. Ordinary reading, empty --settle and partial source lists retain other dependencies. After checking a whole chapter, list all direct sources and conditions with --settle. Check explicit open findings individually. Only when the link ends, use mark-read with `--drop-dependency Dates.md "Ticket scene removed"`. This removes all direct conditions for that path. Read reasons with reading --text.

### Why keep the paper ticket when the date changes?

Record separate invalid audits for date and ticket. After acceptance read the actual text and audit valid. Close each issue by openedBy. Use the first command for a new repair or the second to add evidence to an already verified repair.

```sh
node scripts/review.cjs resolve Work revision thread dateIssue textVersion "Departure checked" replacement --material candidate Dates.md "Evening of the 16th" --decision candidate sourceThread authorMessage
node scripts/review.cjs bind Work revision thread ticketIssue textVersion "Ticket type only" --material candidate Dates.md "paper ticket"
node scripts/review.cjs repair-check Work revision thread dateIssue signature revise "The narrator knows of the delay but checks tickets a day early"
```

Repeat --material and --decision for all cited passages and author decisions relevant to the issue. Use the original or current replacement candidate ID. Without explicit scope Penn checks the whole candidate. The selection and acceptance must still match. Read evidence, history, previousResolution, reopenedBecause and currentText. For intact quotes check negation, time and speaker. Limit context to openedBy as shown below. For changed quotes update the complete source list with materials, check decisions and actual text, and specify the issue evidence again at resolution. Keep contrary evidence.

In reviewStatus, pending needs investigation, invalid confirms a failed fix, and revise calls for an edit. Record these judgments and reasons with repair-check. Only a supported repair can be verified. Run briefing again and confirm sibling results. If a character lies about the date, establish what they knew, who heard them and how the next chapter exposes the lie. A useful handoff might read “Keep the ticket check. The timetable now says the 16th, but he says the 15th. I have not found when he learned of the delay. Keep his line for now and check the message in chapter 18.”

### How to resume after a rename in Empty Seat (0.14.0)

Confirm access to the work and its discussions. Run these commands from penn-review. Get separate permission to write. Skip writes in a read-only review. Replace placeholders with query results.

```sh
node scripts/review.cjs inventory Work --reading
node scripts/review.cjs move-file Work 18.md Seat.md newVersion "Author confirmed a rename"
node scripts/review.cjs list Work Seat.md --all
node scripts/review.cjs impacts Work --all
```

Check missingThreads, missingReadings, matches and the old excerpt with the author. The old path must be gone. Content must match. The target must have no independent history. Back up the vault including hidden folders. Finish active writes and close the vault. move-file leaves the manuscript in place. It continues reading progress and appends moves. Thread and message IDs, trials, acceptances, undo and review records stay connected. It updates citations, decision references and reading dependencies. Check threads and readings in the output. Verify current, author messages and citations at the new path. After interruption keep files unchanged and retry the same command. resume-reading transfers only progress. For duplicates, edits during a move, splits, merges or insufficient evidence, stop and ask. Read and locate each passage again.

With vault history permission run `node scripts/review.cjs timeline Vault newVaultPath --follow` or use points. Check segments against thread IDs and times in moves. Use at with the snapshot ID and the path at that time. Old snapshots keep their names. A reused path can contain unrelated entries. Without threads, follow origin in reading --text and query old paths separately. Check generation after restore.

### What remains in chapter 19 after you check chapter 18?

Chapter 17 moves departure to the 16th. A character in 18 may lie about the 15th. Compare the chronology, narrator observations and character knowledge with the action in 19. Record the old reading, new evidence, exceptions and next passage to check. Ask about conflicts with author decisions. Preserve deliberate lies.

Use --depends for direct sources in each chapter. New records retain indirect versions. Check dependencyChanges in inventory --reading. Ordinary mark-read keeps earlier impacts. After checking each chapter, list all remaining direct sources with --settle. With no sources 0.14.0 clears dependencies. Version 0.15.0 retains them. Check inventory and impacts --all again. Clearing 18 cannot clear 19. For missing legacy dependencies or unrecorded clues, search for names, dates, objects and consequences. Record each link.

```sh
node scripts/review.cjs mark-read Work 19.md cursor checked 42 "Ticket verified. Character still believes old date." --depends Seat.md version --settle
```

### How to check one of two repairs in a passage

Read openedBy, reason, previousResolution, reopenedBecause and currentText in acceptedIssues. A new negation can reverse an intact quote. Check context, speaker and time limits. Only after verifying no effect on this issue, use path, version, currentVersion and quote from materialWarnings. Refresh revision before each write.

```sh
node scripts/review.cjs context Work revision threadID candidateID Dates.md oldVersion currentVersion "Evening of the 15th" unrelated "New station name does not affect ticket date" openedBy
```

Omit openedBy only for the whole candidate. Use recheck with the same scope to revoke. A new version triggers a check. An issue exception leaves the candidate warning visible. For changed or missing quotes or new meanings, check materials and decisions again. Verify each accepted passage. Repeating audit valid on identical wording and evidence preserves the repair. impacts --file filters candidates and related repairs by source. Use the full query at handoff. Say which line stays, why, and which chapter still needs attention.

## Resume in another session

For a review, check the latest request, deferred wording and later edits. To continue writing, also read the previous scene ending. Check viewpoint, character goals, planted clues and what can be revealed next. Reasons mentioned only in chat may disappear. The author can reply on the original card or bring a handoff like this one.

> Night Shift, chapter seventeen. Find “two rings”. Read two, six, seventeen and twenty. Discarded drafts remain unread. The author’s reply in seventeen overrides one claim about the code in the character note. She learns in twenty. Moving it to fifteen remains open. Check Atang’s convention in six before trying one sentence. Keep the following line.

Reconfirm access. Use the handoff to locate source discussions. Without snapshots or reliable records, avoid claiming complete knowledge of changes since yesterday.

## Evidence and checks

Compare [thread loading](https://github.com/Coh1e/penn/blob/5113b88000bd1ae59b6ca430800f19d517a8d3bb/skills/penn-review/scripts/penn.cjs) and [query output](https://github.com/Coh1e/penn/blob/5113b88000bd1ae59b6ca430800f19d517a8d3bb/skills/penn-review/scripts/review.cjs) in 0.21.18. In a test vault, put a convention, a correction and a counterexample in different chapters. Start a fresh process. Query the target first, then the source chapter. Compare pending results with `--all`. Change the quote and its context separately. Reading saved records in another process cannot prove automatic recall across AI clients.

[↩ Little One](README.md)
