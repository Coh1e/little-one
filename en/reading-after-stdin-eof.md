# Why read output after closing stdin?

Closing the input writer ends input only. The child can still send output. The pipe can contain unread bytes after the child exits.

## Check three results separately

1. Read stdout and redirected stderr concurrently while you write. Store the streams separately. Otherwise both processes can wait for pipe space.
2. Close the writer after the last input byte. Read each output stream to its own end of file (EOF). Read binary protocols as bytes.
3. Collect the exit code separately. Apply the success rule for the tool.

## Check the last byte

| Step in the Termole session test | Expected result |
| --- | --- |
| Send hex 00 FF 80 0D 0A 1B with the writer open | All six bytes return unchanged. The child is running |
| Close the writer | An asterisk (2A) follows the echo on stdout |
| Read exit status | Exit code 23. Only stderr contains the diagnostic |

A separate test accepts key k from a terminal after EOF. Expect FF 6B 00 and exit code 52. A child with only stdin cannot receive keys through the closed pipe.

Test large output separately. Have the child write a large block before it reads more input. Set a time limit and check the byte count. One asterisk cannot test a full pipe.

## Evidence

The Termole tests specify the expected bytes and exit codes. The large output check is a proposed extension. The separate Pipe action only sends terminal text in one direction. No tests were rerun for this review.

- [termole / docs/design/applet.md#L3-L20](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/docs/design/applet.md#L3-L20)
- [termole / docs/design/pipe.md#L3-L10](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/docs/design/pipe.md#L3-L10)
- [termole / src/session.zig#L768-L819](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/src/session.zig#L768-L819)
- [termole / tests/hosted.zig#L555-L598](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/tests/hosted.zig#L555-L598)
- [termole / tests/hosted.zig#L617-L709](https://github.com/Coh1e/termole/blob/6762dce046f9f59996e3c607119099a9859ffb6c/tests/hosted.zig#L617-L709)

## Related

- [What if success arrives after cancellation?](late-success-after-cancellation.md) If the caller stops waiting, could a late success mean there are resources to release?
- [Did the destination receive the bytes from this write?](checking-write-bytes.md) Once you have the full output, how can you tell whether those bytes reached the destination file?

[↩ Little One](README.md)
