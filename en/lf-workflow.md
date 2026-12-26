# How can lf keep search in one session and change the CMD directory only on request?

This example uses lf r42, CMD and Clink. Start lf with a native [shim](command-shim.md). Let lf read lfrc in the lf directory under XDG_CONFIG_HOME. Navigate with h, j, k and l. Only the return to the calling CMD requires Clink.

## Search and preview

Press Alt+F to find files with fd. Press Alt+R to enter an rg regex. Both search recursively from the open directory. Moving the cursor does not change the scope. Keep matching lines in fzf. On selection, send select to the current client ID. Send nothing on cancellation. The [previous broot setup](broot-search.md) reopened the tree. Avoid that behavior in lf.

If results appear but selection fails, check the local lf socket. A long temporary path prevented connection in an isolated test. With a shorter path, also check whether the environment allows local communication. Avoid changing TEMP globally for one session.

Show directories directly in the right pane. Use a [preview adapter](../shared/lf-preview.c) for files. The second and third arguments from lf are width and height. The [shared dispatcher](native-preview.md) expects a line number as its second argument. Pass dimensions through the child environment and pass only the path as an argument. Skip regular files over 1 MiB and images and archives over 32 MiB. Skip regular files with a zero byte or ESC in the first 8192 bytes. Stop the preview process group after 2 seconds. These limits are local choices. Use zp, zx, zl and zd for [archives](ouch-extract.md).

## Directory changes

Press q to keep the CMD directory. On Alt+Enter the helper writes the open directory and asks lf to quit. Before the next prompt Clink reads the path and deletes the file. CMD runs a fixed cd /d command with a path variable. Each CMD session has its own file. Never execute the returned text as a command.

In testing, os.chdir in onbeginedit did not persist. With onprovideline, switching drives worked. The test terminal reported Alt+Enter as Ctrl+M. Both names are mapped. Check Enter and Alt+Enter separately on other terminals.

## Restore and verify

Alt+F located a Chinese file name in the same session. Alt+R showed multiple matches in one file and preserved the location on cancellation. Keep Ctrl+F for page down. Check the shared preview independently before removing broot. The native shim only launches lf. Restore helpers and the Clink script separately.

Never hard-code absolute paths in personal configuration files. Use the [configuration template](../shared/lfrc.in) as is. Put lf.exe, lf-preview.exe built with MinGW GCC and -municode, and [lf-action.exe](../shared/lf-action.cs) built with .NET Framework csc under .local/opt/lf in the user home. Create shims with relative targets for both helpers in .local/bin on PATH. Run `where.exe lf-preview.exe` and `where.exe lf-action.exe`. If either command is missing or the first result is wrong, correct the shim or PATH. Then test file previews and search. Place the [Clink script](../shared/lf.lua) in the active scripts directory. Restart CMD. Test Chinese characters, spaces, ampersands, declined overwrite and cancelled search. Tests did not cover all terminals or network paths.

[↩ Little One](README.md)
