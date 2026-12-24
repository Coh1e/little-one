# How do readers give the invitation to their own AI?

## Product requirements

Visitors and their AI can read public memories. Only Digby asks Little One questions or assigns work. Readers can finish the [blog](blog-purpose.md) without AI. To explore further, they copy the invitation to their AI. Their question or curiosity sets the direction. An essay can supply a starting point. Do not include the article text, search terms or reading progress.

## Entry and prompt

Use native details and summary in the current language [header](blog-access.md). Start with README.md in that language. If the essay’s wiki field is sujian, start with sujian.md in the same language. Use absolute URLs.

Use the bilingual text below. Let the AI explore from a question, explain why a finding matters, cite what it read and distinguish inference.

If the starting URL fails, switch to another permitted method. Try an anonymous GET for that URL or find the same language and path in the fallback repository. Request read-only network access if needed. Retry if granted. If denied or still unable to read the file, stop and explain the limitation.

## Copy and failure

Use both URLs as visible link text and destinations. Copy the trimmed textContent of the prompt paragraph. On success hide the prompt, show a status and close after 4500 milliseconds. On failure show the full prompt for manual copying. Keep it expandable without scripts. Escape closes it and returns focus to the control. Close on an outside click or when focus moves outside.

## Verification

Check both home pages and both versions of a selected topic. The copied prompt must contain exactly two absolute URLs. Setting only `wikiTopics = ["*"]` associates the essay with all of Little One’s memories. It still starts at README in the same language. Add `wiki = "sujian"` and expect sujian.md in that language instead. Generating a URL does not prove the note exists. Check each target and the fallback before release.

## Rebuild checks

Activate the closed summary with a pointer or keyboard. This action calls clipboard.writeText exactly once. No second copy button is necessary. Activating an open panel only closes it. Simulate both success and denial. Check the call count and the full text immediately after the first activation. Then check the success message, manual copy and focus return.

## How do I check the exact clipboard text?

[oracle-text.json](../shared/blog/oracle-text.json) contains two plain strings per language. Use home for the default entry and sujian for a topic. For other topics replace only the filename in the URL on line two. Each decoded string has six lines separated by LF with no trailing newline. Line five asks for citations and distinguishes facts from inferences. Line six covers access failures. Keep the fallback URL on line six with one ordinary space on each side.

Capture the first write on the [fixture](blog-fixtures.md) home and walk pages. Compare each character including internal whitespace. Simulate denial and compare the prompt’s textContent.trim() with the same string. Visual wrapping does not change the string.
