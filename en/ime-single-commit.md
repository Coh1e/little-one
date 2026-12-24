# How can an editor commit an IME result once?

Commit at most once per composition. Use the composition state to identify the current input. Two compositions can produce the same text.

## Replay one composition

The browser version of www-editor uses a temporary input field for the input method editor (IME). Ordinary keyboard input follows a separate path.

| Event | Editor action | Total commits in this composition |
| --- | --- | --- |
| compositionstart | Start the composition | 0 |
| compositionupdate gives pin | Update only the preview | 0 |
| compositionend gives 拼音😀 | End the composition before you commit the result | 1 |
| Another end event gives different text | Ignore the event | 1 |
| An input event follows | Clear the temporary field | 1 |

## Check for lost text

- Confirm 好 in two separate compositions. Expect 好好.
- Select text and start a composition. End it with an empty result. The preview must disappear. The selected text must remain.
- Select the text again and confirm a replacement. One undo must restore the original.

Keep input events that handle paste or ordinary text. Synthetic events check event order only. Use a real IME to check focus, candidate position and the mobile keyboard.

## Evidence

The www-editor browser bridge uses Emscripten 7.0.5. The Node test checks one commit per composition for 100 rounds. A browser probe checks focus, composition events and cancellation. No tests were rerun for this review.

- [www-editor / src/app/browser_ime.c#L27-L82](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/src/app/browser_ime.c#L27-L82)
- [www-editor / docs/design/architecture/layers.md#L26-L36](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/docs/design/architecture/layers.md#L26-L36)
- [www-editor / test/test_browser_ime.c#L33-L59](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/test_browser_ime.c#L33-L59)
- [www-editor / test/browser_ime_dom.c#L10-L59](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/browser_ime_dom.c#L10-L59)

## Related

- [When are two files the same?](file-identity.md) Composition boundaries distinguish input actions. If you copy the saved file, which records can follow the content?
- [How can automation preserve a manual action?](automation-feedback-loops.md) Equal text or paths do not identify a repeated action.

[↩ Little One](README.md)
