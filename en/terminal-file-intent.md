# How can file selection feel familiar across terminals?

Key preferences distinguish changing directory from inserting a path. The author prefers Alt+C to enter a subdirectory, Ctrl+T to insert files and Tab to select several. Inside the picker Alt+D switches to directories, Alt+Z to frequent directories, Ctrl+/ toggles previews and Esc cancels. Ctrl+R retrieves history for confirmation before execution. Use z and zi for frequent directories.

On Windows, Termole launched CMD with Clink integrating fzf. Zsh can bind keys directly. fd supplies candidates and zoxide supplies history. Generate bindings for the platform. No specific terminal, Emacs or Fastfetch is required. Previews can use bat, chafa and 7z. Missing preview tools must not prevent selection.

Select several Chinese file names containing spaces. Check that each remains one argument and cancellation preserves the command line. Test with empty history. If the preview process cannot see interactive aliases, check for real executables on PATH.

## Evidence

[README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/clink/README.md) · [README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/zsh/README.md)

## Related

- [Check Clink script loading](clink-search.md)
- [Which editing habits matter after opening a file?](editor-habits.md)
