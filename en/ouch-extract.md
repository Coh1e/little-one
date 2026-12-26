# How can ouch avoid loose files and an extra directory level?

In the [custom lf setup](lf-workflow.md), press zp to compress the selection. Enter an output name with an extension. Use zx for smart extraction, zl for listing and zd to extract directly into a specified directory. The helper implements these rules. Direct ouch commands can behave differently.

Create a unique empty directory beside the archive. Extract into it with ouch. Check the top-level entries, including hidden entries. If there is only one ordinary directory, move that directory beside the archive. Otherwise use a directory named after the archive. This second rule also applies to one loose file.

If a destination directory exists, merge entries individually. Ask before replacing a file. Keep the original unless the user agrees. Stop on a file and directory type conflict. A merge is not atomic. Files already moved stay in place. A temporary directory does not isolate untrusted content.

## Verification

Tests on Windows with ouch 0.8.3 covered three ZIP layouts and declined replacement. The original content stayed intact. Tests did not cover all other formats, links or recovery after interruption.

[↩ Little One](README.md)
