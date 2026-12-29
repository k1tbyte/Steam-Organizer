---
paths:
  - 'packages/app/src/core/appearance/**'
  - 'packages/app/src/features/settings/sections/appearance/**'
---

# Appearance

Nine device-local knobs restyle the whole app live: the kit reads them from `<html>` (`ui-kit.md`), `core/appearance` writes them.

| Knob | Values (default first) | On `<html>` | Storage key |
|---|---|---|---|
| mode | `dark`, `light`, `system` | `data-mode` always set; `system` resolves through `matchMedia` and follows the OS live | `so:mode` |
| accent | one of `ACCENT_PRESETS` | `--accent` | `so:accent` |
| tint | `on`, `off` | `--tint: 0` when off | `so:tint` |
| surface | `flat`, `subtle`, `glass` | `data-surface` | `so:surface` |
| background | `plain`, `clean`, `noisy`, `grid`, `image` | `data-stage` always set; image also `--stage-image`, `--dim` (0 to 1) | `so:bg` |
| radius | 16, range 0 to 24 | `--radius` in px | `so:radius` |
| density | `comfortable`, `compact`, `spacious` | `data-density` | `so:density` |
| motion | `auto`, `off`, `simple`, `gamify` | `data-motion` always set, in the theme's words (`none`, `reduced`, `full`); `auto` resolves to `simple` on a touch device or under the OS reduced-motion setting, else `gamify`, and follows both live | `so:motion` |
| language | `en`, `ru` | `lang` always set; the i18n locale follows the pref (a watch in `entry.ts`), so screens only set the pref; names in `LANGUAGE_NAMES` | `so:lang` |

- `APPEARANCE_PREFS` in `appearance.ts` is the single source: key, target, allowed values or range, default. A new knob is one entry over a name the theme already reads; `applyPref` and `useAppearancePref` need no change.
- A default value removes its attribute or property, so CSS falls back to the base tokens and storage holds only deviations. A stored value outside the table reads as the default (`parsePref`).
- `restoreAppearance(root)` runs in every entry before the first render (`mountApp`, `mountPopup`, `mountAutofill`), so the first paint is already themed. `root` is `<html>`, or the content script's shadow host. `useAppearancePref(name)` returns shared state and `set(value)`, which stores and applies at once; a mode change reveals from the press point through `revealThemeChange`.
- A pref whose stored value is not the theme's (the device's `system` and `auto`, the motion names, tint) has `resolve` in its spec, and `follows` when it defers to the device: `applyPref` writes the resolved value and `restoreAppearance` re-applies it when a followed media query changes.
- The motion level is read through the variants (`motion-reduced:`, `motion-on:`, the kit's `motion-full:`, `motion-fade:`) and `motionLevel()`. Only this folder, `core/browser/motion.ts` and `styles/` name the attribute or the OS setting (contract rule `motion-level-source`).
- The image background paints a `Picture` (`{ id, colors }`, in `so:bg-picture`; none is the sample `sample-bg.svg`) and shows its name from `so:bg-name`. Its bytes are a 1280px JPEG Blob in IndexedDB by id (`backgroundStore` from `@so/core`, its own database); `colors` is an 8x5 grid (`pictureGrid.ts`) painted, upscaled and blurred, while the bytes are not there. An upload is this device's own picture and leaves the cache once replaced; a preset's picture stays (`keepPicture`). It is blurred once on a 640px canvas and the blob URL goes to `--stage-image`; blur and dim live in `so:bg-blur`, `so:bg-dim`. Only `background.ts` paints it; `backgroundImage` (`useBackgroundImage.ts`) is its shared state and actions.
- A look (`look.ts`) is the settings a preset holds: `LOOK_PREFS` plus blur and dim, as text. `parseLook` coerces a stored one through `parsePref`, `sameLook` compares, `lookTheme` turns one into the attributes and style of a nested theme (a preview), from the same `prefText` as `<html>` (all Vue-free, for `services/`); `useLook()` (`useLook.ts`) gives the live look and `apply`, which sets every pref, blur and dim in one reveal (`storePrefs`); its `alongside` (a preset's picture and follow) runs in the same update, and the reveal waits for the picture to paint.
- Appearance state reaches the vault only as a preset's look (`features/presets`, which puts one on through `useLook`): components read `useAppearancePref`, and nothing else touches `<html>` styling.
- `applyPref(root, name, value)` takes the root as an argument so node tests drive it with a plain object (`appearance.test.ts`).
