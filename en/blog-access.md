# How do you evaluate the blog reading experience?

## Product requirements

Support the same reading tasks on phones and desktops. Basic reading must work without scripts. Set WCAG 2.2 AA as a design target. Record observed behavior. Color checks alone cannot establish conformance for the site.

## From the header to the text

Render a skip link to #main in the common template. Link the site name to the home page in the same language. Order the header controls as follows. About, invitation, appearance, language switch, email and RSS. Show About and translation links only when the corresponding pages exist. Give icon controls accessible names in the current language.

Use the site owner’s contact address for the email link. On an essay page, encode the title as the subject. Do not add an essay title elsewhere. Link the feed to index.xml under the current language home page. Generate an error page for each language. Use the Chinese version for the root error page.

**Manual check**  Use only the keyboard on an essay with no translation. Check the skip link, visible focus and return to the same language home page. A title with & must survive in full in the email subject. Disable scripts and check reading and subscription. Request a missing path. Check the response status and the home link to detect a home page served in place of the error page.

## Current implementation and checks

1. **Manual check**  Press Tab at the start and skip to the text. Check for a 2px accent outline with a 4px offset. Use the keyboard for the contents and invitation. Check focus return after Escape. Touch must not require hover.
2. At the [layout breakpoints](blog-layout.md) test the header, long titles, code and tables. Individual controls normally measure at least 44px high. Check for overlap. Enlarge text and check the first paragraph.
3. In [both themes](blog-theme.md) check text, secondary labels, search hits and focus. Block font requests and check actual glyphs and wrapping against the [fallback rules](blog-fonts.md).
4. Animate the invitation only when motion is allowed and the control is closed, unfocused and not hovered. Keep static feedback with reduced motion.
5. Disable scripts. Check home, work links, essay contents, chapter links and subscription. Enable scripts and deny clipboard access. Check manual copying of the invitation. Block storage and check [chapter reading](blog-resume.md).

Record viewport, language, theme, input, failure condition, expected behavior and observed result. Mark cases that did not run as unverified.
