# How can we catch reconstruction errors without the original?

Find a decision or observation that predates this build. Keep the initial state, event order, expected difference, source and limits needed to separate two readings. The test harness can be rewritten.

## Two implementations that agree

Assume battery power, a 20% limit and an active sleep request. Charge is 80% at second 0, falls to 15% at second 1 and returns to 80% at second 10. Sample only at seconds 0, 5 and 10. Stop at second 5 and stay stopped at second 10.

Two implementations that inspect only the endpoint can both miss the stop. Keep sample times fixed. Advance once in one interval and once in segments. Compare runs and check the reason and release action at second 5. This example derives from the [battery rule](unsleep-battery.md). It can check an implementation but cannot independently establish human intent.

## Preserve observations when rules change

If equality becomes acceptable today, change the current rule and its tests. Keep the [old equality result](unsleep-observations.md) with its version. If a past observation was misread, record the original claim, correction evidence and impact. Check incoming references before changing dependent conclusions.

People decide current preferences. Old replays show what the core did. Platform effects need observations in the target environment. Another model repeating the same interpretation adds no new source. Without independent evidence, return the dispute to a person or a real-world check. See [how to determine scope](restoring-intent.md).

## What can agreement miss?

In one Unsleep simulation, both Haskell and C reduced an interval to its final sample. They agreed but could miss the transient dip above. A separate exercise deliberately changed admission, stop logic and expected results together to allow equality. Two independent sessions accepted the incorrect boundary. The [old core replay](unsleep-observations.md) supplied independent grounds for correction. Both sessions used the same model. This cannot predict other models.

Inputs can also hide a distinction. If an interface delivers one event per cycle, exit followed by sleep cannot check [same-cycle priority](unsleep-session.md). Name the two outcomes first. Check whether the difference can be triggered and seen. Mark it uncovered if it cannot be expressed.

[↩ The Temple](README.md)
