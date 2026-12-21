# How can you identify manual edits after deployment?

Compare current settings with the result immediately after deployment. The original backup supplies the old values. Deployment itself can change settings.

## Test both reference versions

1. Back up a temporary configuration. Deploy new settings. Save the deployment result separately.
2. Add a shortcut by hand. Compare current settings with the deployment result before recovery. Expect the shortcut in the difference list.
3. Restore the original settings. Check both the original value and the new shortcut.
4. In a separate test, manually reset one setting to its original value. It matches the backup but differs from the deployment result.

If the deployment result is missing, review each difference. Stop automatic replacement if the source of a change is unclear.

## Evidence

The project guides specify the procedure and expected results. No tests were rerun for this review.

- [workstation / docs/agents/restore.md](https://github.com/Coh1e/workstation/blob/6e959618284093f560f1ee27127286282512e67e/docs/agents/restore.md)

## Related

- [How can a write preserve later edits?](preserving-later-edits.md) The deployed configuration reveals later edits. Which version serves that purpose when two windows edit a file?
- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) Before restoring terminal settings, locate configuration separately from history and data accumulated since deployment.
- [How can CMD show only five system details at startup?](cmd-fastfetch.md) Try the fastfetch field list as a test case. Change one field after deployment and see whether recovery preserves that choice.

[↩ Temple](README.md)
