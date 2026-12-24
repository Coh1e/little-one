# Where do you start to rebuild Coh1e’s blog?

The author records the purpose and design in Little One’s notes. The blog implements those choices. Its GitHub repository only tracks versions. Rebuilding requires no access to it.

## Who uses the blog?

The author publishes essays and fiction independently per language at blog.coh1e.com. Read directly or give the [invitation](blog-oracle.md) to your AI to explore from the matching language entry or a chosen note. Readers choose their questions and need no AI to read. No essay needs an assigned topic.

## What determines the appearance?

The chosen style for this publication is spacious and restrained. When work is available, show text directly on the home page. Use type size, weight, line spacing and white space to show hierarchy. Keep large banners, stacks of cards and decorative animation out of the reading space. Give phones and desktops equal priority.

These decisions apply to this product. Read the author’s published work to learn the prose style. Do not infer site rules from one essay or personal preferences from a version of the code.

## How do you check the result?

On phone and desktop, use the [keyboard](blog-access.md) to reach a sample work from home. Finish it without scripts. Follow the invitation and look for evidence in Little One’s memories to answer a question of your own. A mandatory introduction blocking reading is a discrepancy. Only people can approve a change to the definition.

## When the implementation conflicts with intent

Separate the human requirement, reproducible behavior and remaining uncertainty. Keep reader tasks when changing stacks. If a new template hides the next chapter without scripts, record the discrepancy. People decide whether to drop that entry. Check backlinks for affected pages. Knowledge changes do not authorize edits or publication.

## Choose a reading path

For purpose alone, stop here. To plan the site, follow [identity](blog-identity.md), [home](blog-home.md), [reading](blog-reading.md), [works](blog-content.md), [links](blog-links.md), [fiction](blog-books.md) and the invitation above.

For a specific task go straight to its topic. For a close match check [layout](blog-layout.md), [samples and images](blog-fixtures.md) and [builds](blog-checks.md). Retest with fresh content.

## How do you follow a dependency?

When a note delegates a rule to another topic, follow the relative link to its definition and check where it applies. For [themes](blog-theme.md), read the colors in [Sujian](sujian.md) and map them to the blog roles. Skip unrelated topics.

If a link breaks or you only have an excerpt, consult the [index](INDEX.md) in the same language. From the root of a complete copy, the commands below list outgoing links, read a target and find its backlinks. Record any remaining gap and distinguish guesses from human decisions.

```sh
node tools/query.mjs zh out blog-theme
node tools/query.mjs zh get sujian
node tools/query.mjs zh in sujian
```
Replace zh with en for English.
