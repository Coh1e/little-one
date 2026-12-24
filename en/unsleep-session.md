# When does an Unsleep session begin and end?

Under the [old lifecycle](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/lifecycle.md), try to start at launch. The session becomes active on passing the [power check](unsleep-battery.md). The [system request](unsleep-requests.md) may still be pending. Each new session starts without a deadline and allows display sleep.

On stop, clear the deadline and display choice. Keep the battery limit. Cancel queued applications and try to release both requests. Do not initiate sleep. Repeating the same stop leaves the reason unchanged and adds no release or notification. Sleep or resume sets the sleep reason even if already stopped. Plugging in, recovering charge, unlocking and waking never restart the session. Restart manually. On exit, clean up remaining resources and ignore subsequent events.

## Optional timer

Choose duration and display only while active. The [timing rules](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md) allow 30, 60 or 120 minutes. Start from the current monotonic time when changing to a finite duration. Selecting it again does not extend it. Unlimited clears the deadline. Locking preserves it. Stop on the first processing cycle at or after expiry. Aim for at most 1 second of delay under normal dispatch. A click in that cycle cannot extend or restart the session.

## Which cause wins within a cycle?

Exit → sleep or resume → low or unknown power → request failure → expiry → ordinary operation.

Take the first observed match in that cycle. Removing the timer drops timing and expiry only. The [old low-power and expiry collision](unsleep-observations.md) checks this ordering. The final stopped state alone cannot distinguish the two orders.

[↩ Little One](README.md)
