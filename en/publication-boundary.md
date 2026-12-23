# Why can publication checks still fail after deleting a file?

The working tree, index, outgoing commits and annotated tags are separate scopes. Removing a private path in a later commit leaves earlier snapshots readable. Archiving does not remove history. Do not extend historical exceptions to new commits or other repositories.

Check the target repository, remote, outgoing range and history completeness. Include merged commits, metadata, snapshots and tags. Stop publication on incomplete evidence or failed checks. Report only categories. Keep private records and real backups local.

Distinguish expectations from results with sanitized fixtures. Add a synthetic private path and then remove it. History checks should still reject it. An old exception staged again should also fail. These are regression criteria, not a finding about this Wiki’s history.

The [minimal reader](../shared/read-tree.ps1) lists a specified commit tree with replacements disabled, NUL delimiters and error checks. It does not scan file contents or establish publication safety.

## Evidence

[privacy.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/docs/agents/privacy.md) · [Privacy.Tests.ps1](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/tools/Privacy.Tests.ps1)

The [minimal reader](../shared/read-tree.ps1) lists a specified commit tree with replacements disabled, NUL delimiters and error checks. It does not scan file contents or establish publication safety.

## Related

- [Inspect what actually ships](verifying-release-packages.md)
