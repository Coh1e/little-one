# Which editing habits remain useful after leaving Emacs?

Treat the old configuration as design evidence. The Windows Wubi setup requested English in normal mode and restored the buffer’s choice on entering input mode. It kept that choice between insert and replace. Search fields were separate. Never change another window after focus is lost. Alternate between two buffers to check isolation.

Two other useful goals are opening a path containing spaces at a specified line and column from a terminal, and preserving cursor and context when switching between reading and editing. Positions start at one. Reading mode is a design goal without confirmed human acceptance here. Terminal restoration no longer installs Emacs or depends on its launcher.

## Evidence

[README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/emacs/README.md) · [my-input.el](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/emacs/lisp/my-input.el)

## Related

- [A separate input commit boundary](ime-single-commit.md)
