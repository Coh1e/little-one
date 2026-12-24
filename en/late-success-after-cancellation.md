# What if success arrives after cancellation?

Check for an external change first. Discard an expired read-only result. If the request acquired a resource, use the current user choice to decide what to keep.

## Delay a display request

Unsleep requests system sleep prevention and display power separately. Start with sleep prevention active. Delay the display result. Inject the same success result in each state.

| State at callback | Expected action | State to keep |
| --- | --- | --- |
| Running, unlocked, display still wanted | Confirm display power | Both requests active |
| Screen locked | Release only the display request | Sleep prevention, deadline and display preference |
| User cleared the display option | Release only the display request | Keep sleep prevention and deadline. Clear the preference |
| User stopped the session | Release both requests again | Session stays stopped |

## Check again before execution

The display-only release also requests sleep prevention again. If the session stopped after queuing, release both requests instead. Simulate a failed release. Expect an unconfirmed status.

For a read-only check, close the backup list in www-kdbx. This changes the view ID. An old query must not update the new view.

For concurrent sessions, start another session before the old callback arrives. Check that cleanup keeps the new resources. A single request test does not cover this case.

## Who can still clean up?

Distinguish stopping, confirming release of this holder’s share and releasing every holder’s share. [Request counts](unsleep-requests.md) can survive a single decrement. If the process disappears before cleanup, the normal exit path proves nothing about the remaining effect. Check what the platform reclaims and whether another holder remains. Compare [independent holders](windows-download-awake.md) before attributing the result.

## Evidence

The Unsleep model tests inject late results. The cited Windows code reports results synchronously. Actual power behavior still needs a device test. The www-kdbx example covers only a view update. No tests were rerun for this review.

- [unsleep / docs/design/behavior.md#L24-L64](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md#L24-L64)
- [unsleep / src/core/model.c#L450-L521](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/src/core/model.c#L450-L521)
- [unsleep / src/win32/app.c#L312-L360](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/src/win32/app.c#L312-L360)
- [unsleep / tests/test_c4_lock_sleep.c#L107-L128](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/tests/test_c4_lock_sleep.c#L107-L128)
- [unsleep / tests/test_c5_failure.c#L249-L269](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/tests/test_c5_failure.c#L249-L269)
- [unsleep / docs/plan/README.md#L5-L14](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/plan/README.md#L5-L14)
- [www-kdbx / c/web/vault_io.c#L86-L112](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L86-L112)

## Related

- [How can automation preserve a manual action?](automation-feedback-loops.md) If cleanup triggers a notification, how can you recognize your own action without suppressing a new user request?
- [Why read output after closing stdin?](reading-after-stdin-eof.md) Stopping a wait does not guarantee the work has stopped. What can a child still send after its input closes?
- [Which index results can you reuse for unchanged notes?](refreshing-backlinks.md) Why can you discard a partial scan after cancellation but still have to deal with a request that keeps the screen on?

[↩ Little One](README.md)
