# How do I return from fzf search results to the broot tree?

Historical setup. The tested search reopened the tree. After switching to [same-session selection in lf](lf-workflow.md), do not restore broot by default.

In Windows CMD, keep each rg match in fzf when a file has multiple matches. Use bat to preview the matching line. Pass only the selected file path to broot. One tree node cannot represent multiple matching lines. Use the built-in broot search for a hierarchical filter.

## Local conventions

These commands require custom configuration. Installing broot alone does not add them. When you restore the setup, check the CMD entry point, helper, verbs and [external preview command](clink-search.md) together. Keep the built-in preview in broot. Press Alt+V for the external preview.

- In CMD, use `br fd` to find files and `br rg` to search contents. In the tree, use Alt+F and Alt+R for the same searches. Search recursively from the selected directory or the parent of the selected file.
- Treat search results as paths. Use `:show` to locate the file. Set BROOT_CMD_SEPARATOR to a vertical bar. Windows file names cannot contain it. This prevents semicolons in names from splitting commands.
- Return the directory path to CMD only on Alt+Enter. Use `cd /d` in the calling batch file. An ordinary exit must keep the original directory. Do not execute the returned text as a command.

## Verification limits

Tests with broot 1.63.0 covered paths with Chinese characters, spaces and an ampersand. Retest previews with two matches in one file. Check selection, cancellation and drive changes separately. Reopening the tree can lose expanded nodes and staged items. Do not rely on search to preserve staged items.

After selecting an archive, see [how the ouch helper handles conflicts](ouch-extract.md).

See [native preview](native-preview.md) to rebuild and test the external viewer.

[↩ Little One](README.md)
