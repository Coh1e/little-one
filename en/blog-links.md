# How do wiki links avoid a wrong target after a collision or missing translation?

## Product requirements

Resolve wiki links by published essay title in the same language. Match a section by its heading text on that page. If the target is missing or ambiguous, keep readable text and issue a build warning. Never guess a destination. List each source essay once under Mentioned in.

```text
[[Target]]
[[Target|Path]]
[[Target#Gate|Open]]
```

## Current implementation

Build maps from fresh HTML. Keep title and URL maps per language and a heading map per essay. Collapse and trim whitespace, normalize to NFKC, convert curly quotes to straight quotes and lowercase the result. Mark duplicate keys as ambiguous. The [editor’s same-directory rule](ambiguous-wiki-links.md) is separate.

Process only markup inside one text node in the essay. Skip existing links, code, pre, kbd, samp, script, style and textarea. Split at the first #. Use the alias as the label or the original reference if the alias is empty. Encode the actual heading ID. Insert labels as text so an alias cannot become HTML. Keep just the label on failure.

Then scan body links, including regular Markdown links. Resolve relative paths against the source canonical URL. Use only same-origin paths. Remove a trailing index.html and supply a final slash. Look up the path in the current language essay map. Ignore self-links, code and navigation. Add each source once. Render sources in [index order](blog-search.md). Remove the slot when there are none.

## Verification

Add an essay with the same title or a duplicate heading. A rebuild must leave plain text. Remove the duplicate and regenerate from the source before resolving links. Old HTML that has lost the brackets cannot restore the markup. See [refreshing backlinks](refreshing-backlinks.md).
