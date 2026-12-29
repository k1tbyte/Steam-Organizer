---
paths:
  - 'packages/app/src/**/*.vue'
  - 'packages/app/src/styles/**'
---

# The kit, `@tweak/ui`

`@tweak/ui` is a public Git package shared between apps, its commit pinned by the lockfile (`pnpm update @tweak/ui` takes the latest): the theme and the `Tw*` components. What any app would use goes there; a part only this app has lives in the feature that owns it, or in `components/` when several do. Never a wrapper to change a kit component's look.

## Color and tokens

- The theme is the kit's CSS: every color, face and radius is a live formula over a few knobs, so `data-theme` on any element starts a theme of its own (`lookTheme` in the preset tiles). No JS color math: a color any app would use is added there, only the fills listed below are ours.
- Runtime knobs sit on `<html>` (the shadow host in the extension's injected UI, where `apps/extension/wxt.config.ts` turns `:root[x]` into `:host([x])` and lets the theme's `:where([data-x])` match the host: a shadow host never matches `:host[x]`), written by `core/appearance` (`appearance.md`): `--accent`, `--tint`, `--radius`, `--dim`, `data-mode`, `data-surface`, `data-stage`, `data-density`, `data-motion`. `tw-stage` paints the stage, `--stage-image` its picture.
- A component picks a face by role (`tw-panel`, `tw-pop`, `tw-bar`) and never branches on the knob.
- `packages/app/src/styles/`: `theme.css` sets fonts, text steps, weights, the scrim, a panel's hover and `list-card`'s veil. `motion.css` holds the app's easings, durations, level variants and shared keyframes, `base.css` element defaults; keyframes of one component stay with it.
- `panel-base` gives a root outside the app shell (the popup, the injected UI) the app's font, size scale, color and 10% phone growth; the host page's rem and body styles never reach it.
- Subtle and Glass are the kit's (`surface.css`): Glass's sheen and border are background layers on `tw-panel` and `tw-pop`, so a class that sets `background` drops them. `list-card` lays a veil in the sheen's place instead of blurring the list. A dark Subtle float is blur alone: a badge or a thumb in its color takes `bg-pop`, a ring around something on it is hollow.
- Glass never nests: a face inside another drops its backdrop filter, so an inner card is tint only (it cannot see the stage through the outer filter). The app root never creates a stacking context or a `backdrop-filter`: either breaks glass sampling over `tw-stage`.
- `data-theme-swap` disables transitions for the frame a mode or accent token changes; `core/appearance/themeReveal.ts` owns the theme change: a circular reveal on Gamify, a crossfade on Simple.

## Components

- A `TwButton` inside a desktop field takes `size="xs"`; keep `sm` in the taller phone field.
- `TwCard`: `title` and `description` over a padded body, or `flush` for rows with insets of their own (`class="divide-y"` draws their hairlines). A panel that is not a card takes `tw-panel`.
- `TwCallout` is a note in the page: `tone`, `icon`, `title`, `description`, `#actions` at its end, under the text where there is no room. One that appears with a problem takes `role="alert"`, with good news `role="status"`.
- `TwAsyncView` takes one `status`; the content mounts only when ready. Its `#empty` and `#error` are the caller's (`TwEmpty`; a Drive failure is `DriveProblemView` from `#features/drive`), its `#loading` gets `delayed`. A skeleton is plain markup that pulses under `motion-fade:`.
- `TwTabs` draws the strip and the panel, a slot per tab's `value`; a strip that overflows scrolls to the current tab.
- `TwProgress` takes `value` from 0 to 1, none while the end is not known, and its name in `aria-label`.
- Toasts: `useToast()` (from `@tweak/ui/toast` in code a unit test loads) and one `TwToaster` in `App.vue`. One icon per `tone` (`icon` replaces it), one inline action that closes the toast. A danger toast stays until dismissed; a function `description` gets the seconds left. The shell sets `--toast-offset-bottom` so phone toasts clear the dock.
- `TwPopover`: `side`, `align`, `flush` (its rows bring their inset), `sheet` (a bottom sheet under `sm`), a name in `aria-label`; its width and height cap are the `class` (`w-90! max-h-104`), which the sheet does not take. `anchor` floats it at an element instead of a trigger, one popover for many targets (a list's tag picker); closing gives the focus back to what held it before. A field marked `data-autofocus` takes the focus on open.
- `TwInput` emits `submit` on an Enter outside an IME composition: a text field that saves on Enter listens to it, never to `keydown.enter`. `reveal` is a password's eye, `valid` the edge of a value that checks out, `bare` a field in a surface that has a face already (a search row). Its text takes `[&>input]:` classes, the `class` dresses the frame.
- A caption, a line under it and an error come from `TwFormField` (over the control, `#trailing` at the caption's end) or `TwFormRow` (beside it; `stacked` under it, `inline` on phones too). They name the control and tie the error to it: no `aria-label` or error text beside them. Rows draw no hairline: their list is `divide-y`.
- `TwRadioCard` takes `icon` for a tile that follows the choice. Only custom artwork needs `#leading`.
- One of a few: `TwSegmented` for words side by side, `TwRadioGroup` with `TwRadioCard`s for choices with a description or a picture, `TwSelect` past five or so. All are one tab stop and the arrows pick at once, so a pick must be cheap to undo.
- Dialogs: `TwModal` (a bottom sheet under `sm`), `TwConfirm` for a question with one answer (`error`, `pending`; the caller closes it), `TwDrawer` for a sheet at any width. `class="max-w-120!"` sets a width, `#actions` holds the buttons (what stands apart takes `mr-auto`), `persistent` keeps it while work runs, `bare` leaves the whole face to the slot, its close too. One opened from another lies over it with a scrim of its own.
- Overlays and floats close when a `provideOverlayGate(shown)` ancestor hides: they portal out of the subtree, so hiding it alone would leave them on screen. Any gate hiding also closes the tooltip.
- Menus (`TwMenu` under a button, `TwContextMenu`) take `MenuEntries`: items, or groups split by separators; `tone: 'danger'` for what deletes. A pick runs in its click (a copy and a file picker need the gesture); one that opens a dialog or a field says `opens: true` and runs once the menu has closed and the focus is back: it acts on the id it was built for, as another menu may be up by then. A `choice` group is one radio pick named by `value` (the chosen item's `key`): `list` draws a trailing check, `segmented` a track (a sort direction). No checkbox items or shortcut hints.
- `TwContextMenu` is one menu for a whole region (a list), never one per item. The caller's `accept(event)` notes the target and refuses a press off one, which keeps the native menu; touch and pen keep their long-press. Non-modal: a press outside closes it and lands, a right-click elsewhere retargets. `openContextMenuFrom(el)` is a More button's right-click: the menu hangs below the button.
- Tooltips are one bubble per app root: `tip()` only returns its trigger's attributes, no component; `TwTipLayer` (in `App.vue`, `QuickAccessApp.vue`) shows it. `label` also names an icon-only control. Touch shows none.
- Hold gestures are one composable: `useHold` (hold-to-reveal without a duration, hold-to-confirm with one). A hold inside a scroller (the Steam Guard code on a list card) takes `pans` with `touch-pan-y`: a swipe from it scrolls, and a touch hold starts 100ms late so the swipe never flashes it. A hold blocks the context menu only while it runs: a right-click starts none and reaches the list's menu. `TwHoldButton` fills as the progress and drains on release.
- `TwPinInput masked` is one native field under drawn cells: a paste and an SMS code fill it.
- What the kit says itself (a dialog's Close and Cancel, a loader's name, a password's eye) comes from `setWords` in `createEntry`; all other copy is a prop or a slot, through `t()`.
- `TwIcon` draws every `icon-[set--name]` literal found in the kit and in the sources given to `tweakUi()` (`@tweak/ui/vite`, in each shell's Vite config with the app's `src`), from `@iconify-json/<set>`. An unknown name warns at build.

## The app's own

- `ViewStack` slides the settings sections along the nav: the page travels `--view-travel`, its own size on Gamify and `--shift-travel` on Simple. One read pins the leaving page's height, none per frame, and the box never tweens its own.
- `CountdownRing` (a pie, a ring with `thickness`) and `SegmentedMeter` in `components/` cover the Steam Guard and password strength looks the mockups share.
