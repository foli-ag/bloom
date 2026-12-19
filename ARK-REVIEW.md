# Bloom on Ark UI: component review

Baseline: Bloom `5d353fa`. Target: Solid and `@solidjs/web` 2.0.5, Ark Solid `44236422159448b25466be11758986eb8cc09570`, upstream Zag `2.0.0-next.7`.

**Migration verdict:** Bloom no longer needs `@foliag/seeds` or `@foliag/zag`. Application code that uses the documented compound parts and triggers should look familiar. This is **not** a drop-in update for every consumer: tree semantics, some forwarded props, low-level hooks and DOM selectors changed. The new implementation also costs more JavaScript for an interactive screen. Check those differences before publishing.

## What was reviewed

The table covers each component export in `src/`, its implementation and its Storybook suite. Counts include render-only stories as well as `play` interactions. Storybook runs in Chromium with accessibility failures set to `error`, including enhanced contrast. A passing story is not a manual screen-reader test, a real touch-device test, or evidence that every provider and controlled combination was exercised.

**Bloom** means Bloom renders the component without an Ark machine. **Ark** includes styled wrappers and the compatibility work noted below. The [design update](design-review/changes.html) shows the revised tokens, component comparisons and five workflows. The [first review](design-review/index.html) preserves the previous captures.

| Component | Owner | Stories | Review and evidence |
| --- | --- | ---: | --- |
| Accordion | Ark | 15 | Bloom handles arrows, Home and End within the current accordion, skipping disabled items and accounting for RTL. Stories check focus rings, single/multiple expansion and separated/flush layouts. |
| Alert | Bloom | 11 | Keeps the live region mounted through the closing animation, including a reopen mid-fold. Checks focus, dismissal and reduced motion. Urgent alerts use `alert`; ordinary messages use `status`. |
| AngleSlider | Ark | 7 | Updated dial and marker selectors. Keyboard values, pressing a point and crossing the angle boundary by the short path are covered. |
| Avatar | Ark | 13 | Checked image replacement, failed-image initials, square logos and list semantics for overlapping groups. |
| Badge | Bloom | 9 | Uses Bloom’s local polymorphic renderer. The words must still convey status without color; tone stories cover dark and high-contrast settings. |
| Breadcrumb | Bloom | 8 | Links use the local renderer. Checked accessible trail structure and expansion without unnecessarily collapsing a short phone trail. |
| Button | Bloom | 9 | Retains typed `as`, loading and saving behavior. The isolated production entry includes no Ark component modules. |
| Card | Bloom | 12 | Local polymorphic parts preserve an inert surface versus a single link/button target. Checked title naming, edge-to-edge media and narrow layouts. |
| Carousel | Ark | 13 | Adapts `slideCount`, `autoplay`, padding and autoplay notifications; retains `Trigger.Prev/Next/Autoplay`. Checked localized progress, controls, peek snapping and reduced motion. Autoplay timing is not covered by the swipe tests. |
| Checkbox | Ark | 23 | Retains native hidden input, row/tile targets, label, description and mixed state. Click and Space assertions pass, but Solid reports a checked-state diagnostic; see follow-up below. |
| Clipboard | Ark | 6 | Checked copying and the swap to copied feedback. Custom trigger rendering keeps the caller’s button and label. Browser permission-denial behavior is not covered. |
| Collapsible | Ark | 14 | Uses Ark disclosure state with Bloom’s folding styles. Opening, closing, reversal, card layout and reduced motion are covered. |
| Combobox | Ark | 19 | Separates popup content from the list. Checked typing, clearing, no results, loading announcements, chip deletion order and phone positioning. Recheck custom input behavior and outside interaction props. |
| Dialog | Ark Drawer | 19 | Retains down-swipe dismissal, alert-dialog outside-press feedback, forms, three sizes and phone full-screen mode. Both in-flight closure and reduced motion are covered. Focus/scroll policy now belongs to the drawer machine. |
| Drawer | Ark | 12 | Maps Escape and outside dismissal independently. Checked swiping, reopening during dismissal, right-edge presentation and snap points. Swipe tests synthesize touch and pointer input. |
| Editable | Ark | 17 | Adapts a keyed editor to one field. Draft text is separate from the hidden committed form value. Checked commit, cancel, keyboard, initial editing and mobile layout. Controlled parents that echo each draft into `value` merit separate testing. |
| HoverCard | Ark | 6 | Mouse tests use actual element coordinates; keyboard opening is covered separately. Check custom outside-event handlers when upgrading. |
| Input | Bloom | 18 | Local polymorphism preserves field composition. Checked typing, invalid-description association, unit clicks and a separately operable button in the field. |
| Menu | Ark | 8 | Wraps items in Ark’s list inside the panel. Checked selection, keyboard navigation, settings and the phone sheet. The sheet close button handles its own click so focus can return to the opener. |
| NavigationMenu | Ark | 19 | Updated panel direction, viewport sizing, transforms and narrow-screen width. Checked panel switching/reversal, stacked, viewport-free and bottom-bar layouts. The phone positioner takes its height from the viewport rather than feeding the measured height back to it. |
| NumberInput | Ark | 16 | Accepts string defaults and returns `value` plus `valueAsNumber`. Uses locale parsing, spinbutton semantics and a hidden form control. Checked French decimals, stepping, range correction, focus and form data. Steppers stay bounded even when typed overflow is allowed. Controlled updates keep the focused input mounted; the Slider exact-value story verifies typing multiple digits and then adjusting by keyboard. |
| Pagination | Ark | 16 | Retains numbered and compact layouts and trigger namespaces. Native disabling at boundaries allows focus transfer. Checked page callbacks, keyboard, last-page focus, rolling text and responsive layout. |
| PasswordInput | Ark | 8 | Retains `Trigger.Visibility`. Checked reveal/conceal, visibility payload and new-password use. |
| PinInput | Ark | 9 | Adapts `type`, `sanitizeValue` and placeholder to Ark. Checked localized digit names, OTP autocomplete, numeric keyboard, backspace, paste, completion and one submitted code. Focus flags changed. |
| Popover | Ark | 6 | Keeps content mounted for title/description association. Maps both legacy close switches to `dismissable`. Checked opening, closing and phone presentation. |
| Progress | Ark | 22 | Restores `defaultValue`, context setters and change callbacks around Ark’s read-only bar. Added an imperative update assertion. Also checked naming, unknown values, ring/spinner, tones, segment reversal and reduced motion. |
| RadioGroup | Ark | 25 | Checked controlled selection, arrows, compact descriptions, whole-tile taps, native form reset and submitted values alongside Checkbox. |
| RatingGroup | Ark | 8 | Maps `allowHalf` to a half step, with explicit `step` taking precedence. Checked tap, keyboard and one half-filled star using the new fill variable. |
| Select | Ark | 24 | Preserves chips and the hidden select; the list now sits inside the panel. Checked choosing/clearing, keyboard, multi-select, chip reversal, busy state, sheet dismissal and placement near the screen edge. |
| Separator | Bloom | 6 | No machine needed. Checked meaningful versus decorative semantics and labeled variants. |
| Skeleton | Bloom | 8 | Placeholder stays out of the accessibility tree. Checked composited sheen and no animation under reduced motion. |
| Slider | Ark | 11 | Guards thumb rendering against missing values. Checked keyboard and pointer values, glide versus direct dragging, painted fill for both single and double ranges, and two-way editing via NumberInput. |
| Splitter | Ark | 7 | The separator reports the direction of the dividing line, perpendicular to panel layout. Checked keyboard resizing, wide target and stacking at the optional `stackBelow` container width. |
| Steps | Ark | 8 | Translates numeric steps to string keys and the completion sentinel back to `count`. Checked completion callback and added invalid-Next coverage. Skippable steps use hidden items; test custom validation and nonconsecutive jumps in the app. |
| Swap | Ark | 8 | Retains the on/off parts and Bloom transitions. Checked both directions, mid-transition reversal and reduced motion. |
| Switch | Ark | 10 | Checked label/Space toggling, checked callback, thumb movement, keyboard ring and reduced motion. |
| Tabs | Ark | 14 | Restored the indicator’s CSS movement using the new measurements. Checked keyboard, vertical and phone layouts in standard and segmented variants. |
| Textarea | Bloom | 8 | Retains content sizing and script fallback. Growth with text is covered in Chromium; the fallback needs a browser without native field sizing. |
| Toggle | Ark | 8 | Converts the upstream detail object back to a boolean `onPressedChange`. Checked click/Space and the space reserved for an unpressed mark. |
| ToggleGroup | Ark | 20 | Single choice exposes a radiogroup and radios with `aria-checked`, without `aria-pressed`. Multiple choice uses toggle buttons. Checked both models, keyboard, empty selection, pill motion and reversal. |
| Tooltip | Ark | 9 | Checked keyboard and mouse disclosure, suppression on touch and movement between triggers. Some per-event closing flags no longer exist. |
| TreeView | Ark | 9 | Uses `treegrid` with rows and cells rather than `tree` with treeitems. Restored keyboard entry into expanded branches. Checked expansion, focus, selection, levels, asynchronous loading and checkboxes. Review assistive-technology output on target devices. |

## Validation and open issues

- **552/552 Chromium stories passed in 48 files**. The component rows account for 518; the rest cover five workflows with five interaction tests, theme (5), colors (3), focus (2), motion (3) and typography (11). The extra module export is `theme`, not a 43rd component.
- Frozen Bun install, typecheck, declaration build, static Storybook build, `nix flake check -L` and `git diff --check` passed. No Darwin or ARM build was run. The local packed tarball was 337,123 bytes. A separate consumer with `skipLibCheck: false` imported all 43 module subpaths and compiled `Dialog.Trigger as={Button}` and a NumberInput callback. This is a package-resolution and typing check, not an end-to-end app test.
- **Motion:** The drawer swipe test measures the reversal at the actual click rather than including simulated pointer travel, with the original 20px jump limit intact. Under reduced motion the switch and checkmark strokes reach their final positions immediately.
- **NavigationMenu:** Verbose logging localized the earlier ResizeObserver warning to the phone test, not the vertical story. It was absent in three focused runs and the full local run after changing the mobile positioner. Eight 120ms rapid reversals in production Storybook returned to their starting width and met the existing jump threshold. This does not guarantee frame pacing on a busy phone.
- **Check form state:** Solid reported `UNCOMMITTED_INPUT_OVERWRITTEN` for native checkbox changes. The checked-state, callback and native form-reset assertions passed. Verify rapid controlled changes in a consuming form. Solid also logged `STRICT_READ_UNTRACKED` in `MenuRoot` and `PopupParentProvider`, `FLUSH_IN_EFFECT_CALLBACK` and `HUGE_FAN_OUT`. The run was not console-clean.
- **Tooling:** the cold Storybook test build warned about React entries in Vite’s dependency optimizer. Both the Chromium suite and the static Storybook build completed. The warnings were not suppressed and React was not added to Bloom’s runtime.

## Consumer changes to check

- **Parts and polymorphism.** Keep importing individual Bloom subpaths. `Dialog.Trigger as={Button}` and other explicit polymorphic parts translate `as` to Ark’s `render`. Not every styled Ark part exposes the former inherited `as` prop. Check custom elements and refs rather than assuming an arbitrary root can still change its tag.
- **Events and focus.** Several callbacks now include metadata such as `reason`. Read the fields you need instead of comparing entire objects. For overlays, use the `dismissable` policy instead of the former `onFocusOutside`, `onPointerDownOutside` and `onInteractOutside` props where available. It is not a one-for-one replacement for the old event handlers. Dialog, Drawer, Menu and Popover no longer expose the same `onEscapeKeyDown`/`onRequestDismiss` surface. Dialog and Drawer also lose separate `trapFocus`, `restoreFocus` and `preventScroll` flags; Popover loses `autoFocus`, `restoreFocus` and `portalled`.
- **Other forwarded props.** The declaration comparison found removed `composite` options on Combobox, Menu, Select and Tabs; `alwaysSubmitOnEnter`, `disableLayer` and `inputBehavior` on Combobox; `autoResize` and `selectOnFocus` on Editable; `blurOnComplete` and `selectOnFocus` on PinInput; `type` on NavigationMenu.Item; and `closeOnEscape`, `closeOnPointerDown` and `closeOnScroll` on Tooltip. Review any direct use of machine APIs and provider values. Comparing exported prop names does not guarantee compatible types or behavior.
- **DOM.** Prefer role/name queries. Zag parts generally use attributes such as `[data-accordion-item]` rather than a pair of `data-scope` and `data-part` selectors. Some Bloom-owned parts still use the old pair. Update TreeView role queries and Splitter orientation expectations explicitly.

## Distribution and cost

`scripts/ark.json` pins the upstream archive and checksum. `scripts/ark.ts` compiles the necessary subpaths and includes the MIT license. Nix supplies the fixed archive. The packed consumer does not fetch Ark, run that script or need a Git checkout. Replace this build step with the published Solid 2 package when a compatible version is verified.

Production Vite comparison against the baseline using each revision’s locked runtime/compiler, ES2022, Oxc minification, strict entry export preservation and gzip of all emitted JavaScript chunks. Includes Solid and transitive dependencies; excludes CSS, fonts and Storybook. These are export-preserving entry points, not measured page transfers.

| Entry | Before | Ark | Change (KiB gzip) |
| --- | ---: | ---: | ---: |
| Button | 32.9 | 32.3 | −0.6 |
| Dialog | 61.8 | 69.9 | +8.2 |
| Button, Checkbox, Switch, Tabs, Dialog, Select, Combobox | 106.0 | 130.0 | +24.1 |
| All 43 module subpaths, including theme | 214.0 | 270.3 | +56.3 |

The seven-component entry grew **22.7%**. The all-exports entry grew **26.3%**. Deltas use unrounded bytes. This includes the Solid upgrade, so the difference cannot be attributed solely to Ark. Button pulled in no Ark components and Dialog only Drawer and Presence. Keep subpath imports and defer infrequent panels. Before rollout on slow connections, measure the compressed first route and its first interactive overlay in a real app.
