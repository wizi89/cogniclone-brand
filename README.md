# CogniClone brand

One source for the look of every CogniClone surface: the website (Astro), the web app (sop-sorcery, Next) and the recorder (sop-recorder, Tauri). All three use Tailwind CSS 4, so the brand is one CSS file of tokens plus self-hosted fonts and the logo.

## Use

```bash
npm install github:wizi89/cogniclone-brand#v0.3.0
```

```css
@import "tailwindcss";
@import "@cogniclone/brand/tokens.css";
```

Light is the default. `data-theme="dark"` on `<html>` switches every role colour; class names stay the same.

## Light and dark

Every surface offers the same switch: it follows the system until the user picks light or dark, and remembers the pick (`localStorage` key `cc-theme`).

```js
import { themeInitScript, initTheme, toggleTheme, setThemePreference, getThemePreference } from "@cogniclone/brand/theme.js";
```

- Put `themeInitScript` in an inline `<script>` in `<head>` so the page never flashes the wrong mode; call `initTheme()` once the bundle loads, so "system" follows OS changes.
- A one-button toggle (sun/moon icon, `aria-label` "Hell/Dunkel umschalten") calls `toggleTheme()`.
- `dark:` in Tailwind follows `data-theme` (the variant ships in `tokens.css`); use it only for non-colour tweaks, colours switch by themselves.
- A settings picker offers "System", "Hell", "Dunkel" and calls `setThemePreference("system" | "light" | "dark")`.

## Tokens

| Utility | Role |
|---|---|
| `bg-ground` | the ground behind panes and under navigation |
| `bg-pane` | reading surface, dialogs, popovers |
| `bg-inset` | panels sunk into a pane |
| `bg-hover` | hover on anything on the ground |
| `text-ink`, `text-ink-secondary`, `text-ink-muted` | primary, secondary and muted text |
| `bg-accent-ink`, `text-accent-ink` (+ `-hover`), `text-on-accent` | teal that carries words or fills under them |
| `bg-accent-soft` (+ `-hover`) | the quiet teal ground |
| `accent` | Brand Teal `#2cb5c0`: marks only (focus ring, dots, grips) |
| `danger`, `warning-soft`, `warning-ink` | status |
| `shadow-pane`, `shadow-float` | the only two shadows |
| `rounded-chip/row/control/pane/composer/wash` | 6, 8, 10, 12, 14, 16 px |
| `text-headline`, `text-title` | 20 and 28 px (with Tailwind's 12, 14, 16 the five app sizes) |
| `font-sans`, `font-display` | Manrope; Orbitron for the wordmark and large display headings only |

## Rules

- **Two teals.** Brand Teal draws marks and never sits under text on white (it fails contrast). Ink Teal carries every word and every filled button.
- **Teal means act, here or passed.** Nothing decorative is teal.
- **Tone, not lines.** Surfaces separate by tone and space, not 1px borders.
- **One face.** Manrope everywhere; Orbitron only for the wordmark and display headings.

The full app design system stays in sop-sorcery `DESIGN.md`; this repo holds only what the surfaces share.

## Change it

Edit the token, bump `version` in `package.json`, tag `v<version>`, push. Each surface takes the new tag in its own PR, so no surface changes look by surprise.
