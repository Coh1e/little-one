# When should a native preview.exe replace preview.cmd?

When fzf and lf both select a viewer by file type and matching line, share one entry point. Maintain the [preview source](../shared/preview.c) in one place. Change the tool or preview policy there. For a fixed target, use the [generic shim](command-shim.md).

## Calling convention

`preview.exe <path> [line]` takes a path and an optional positive line number. It finds tools beside its own executable and calls CreateProcessW directly. It inherits standard streams and returns the child exit code. The dispatcher avoids another CMD parsing pass. Callers must still pass arguments correctly.

- For directories, fd lists direct children, including hidden entries but excluding .git.
- For listed image extensions, chafa uses FZF_PREVIEW_COLUMNS and FZF_PREVIEW_LINES. The default size is 60 × 30.
- For listed archive extensions, 7z lists entries without extracting them.
- For other files, bat highlights the specified line with up to 12 lines on either side.

Dispatch uses extensions. A missing path returns 1. A tool launch failure returns 126. Missing tools do not trigger automatic fallback.

## Migration and checks

Follow the [rebuild steps](command-shim.md). Preserve the relative tool layout. Compare the two commands in isolation. Test a Chinese file name with spaces and an ampersand, a matching line, a directory, an image and a ZIP file. Then switch the [Clink fzf command](clink-search.md) and [lf preview adapter](lf-workflow.md). Update the restore manifest. Back up the old script outside the command search path. Check command resolution in a new terminal.

In the Windows isolation test, the rebuilt and installed versions produced identical output for all four sample types. The test did not cover every extension. Entry points still require the underlying tools.

[↩ Little One](README.md)
