# Sanity design study

What sanity.io does visually, read from its live homepage HTML, CSS and scripts (2026-12-17). Design reference only: the build practices come from Junca and our own judgement.

## Colour tokens and themes

Two token sets on `:root[data-theme=dark|light]`. Components only use the semantic names, so the theme switch is just the attribute.

| Token | Dark | Light |
|---|---|---|
| bg-base | #0b0b0b | #fff |
| bg-dim | #212121 | #ededed |
| bg-inverse-base | #fff | #0b0b0b |
| fg-base | #fff | #0b0b0b |
| fg-dim | #b9b9b9 | #4a4a4a |
| fg-faint | #797979 | #797979 |
| border-base | #fff | #0b0b0b |
| border-dim (grid lines, cell borders) | #353535 | #d6d6d6 |
| border-faint | #212121 | #ededed |
| focus-ring | #fff | #0b0b0b |
| brand | #f50 (orange) | #f50 |

Ours: same structure, brand #ED3327 in place of their orange.

## Theme switching

- An inline script in `<head>` runs before paint: it reads `localStorage.theme` ("light", "dark" or "system"), falls back to `prefers-color-scheme`, and sets `data-theme` on `<html>`. No flash of the wrong theme.
- Sets `color-scheme: light|dark` per theme, so native scrollbars and form controls follow.
- Footer switcher: a pill-shaped radiogroup (hidden legend "Change Site Theme") of three round icon buttons in the order sun (Light), desktop (System), moon (Dark). Real radio inputs, visually hidden, with labels as the buttons. 1px inset ring around the group; hover fills a button with bg-dim; the checked one gets a 1px border in border-base. Focus shows a 2px dotted ring around the whole group.
- Footer bottom row: copyright, office time zones, a system-status pill, then the switcher.

## Background grid

- Classes `bg-cells-sm/md/lg`: cells 24×12, 48×24 or 96×48 (always 2:1).
- Drawn by a `::before` layer filled with border-dim and masked with a tiny SVG tile: 0.5px lines, dashed 2-on 2-off, top and left edge of each cell only. Centred horizontally on the page.
- **Cursor effect** (canvas per grid section, only on devices with hover):
  - the cell under the cursor fills with bg-dim at 70%;
  - cell edges within 1.5 cells of the cursor light up as dashed segments in fg-base (up to 45%), fading with distance;
  - fast in (about 35ms), slow out (about 340ms);
  - click and drag "paints" cells that stay 3s, then fade over 0.8s;
  - redraws only while something changes; reads colours again when the theme changes;
  - off for `prefers-reduced-motion` (snaps instead of easing).

## Buttons and hover

- Standard buttons: pill-shaped, monospace, uppercase, 13px. Hover inverts colours instantly (outline → filled, filled → outlined). No movement, no shadows.
- Hero buttons: large, square, with notched corners (12px cut, 24px on hover) and a dotted pixel texture in the corners.
- Hero button cursor trail: moving the mouse over the button leaves 24×12 dotted cells (same size as the grid) that fade out in 4 steps over 0.6s. Mouse only, off for reduced motion.
- Small square utility buttons: 0.5px dim border; hover inverts to the opposite colours.

## Motion

- **Section headings:** words appear one after another with a 30ms beat, each word briefly preceded by a dot cursor. Text stays in the HTML; only the colour animates. Off for reduced motion.
- **Heading lines:** dashed rules drawn under each line of a big heading, on the same grid.
- **Rotating tabs** (their "pillar" cards, our projects section): each tab has a progress bar that fills over 5s, then moves to the next tab with a 300ms crossfade. Starts when half the block is in view; pauses on hover and resumes 5s after the pointer leaves; stops for good once the user clicks or focuses a tab. Off for reduced motion.
- **Logo strip:** each logo cell swaps to another logo with a stepped blur and pixel patches covering parts of it; a thin countdown bar shows the next swap. On mobile the row becomes a 40s marquee. Off for reduced motion (scrollable instead).
- **Stats bar:** 60s marquee, pauses on hover.
- **Small loops:** blinking caret (1s), stepped progress, text shimmer (2s), connector lines flowing (dash offset, 1.2s), stepped spinner.
- **Scroll reveals:** start hidden only when JavaScript is running (`data-motion` set by the inline script); if scripts fail, content is shown after 1.5s. Never leaves the page blank.
- **Navbar:** gets a `data-scrolled` state after 60px of scrolling (transparent → solid).
- Transitions are short: 100–300ms, mostly colour and opacity.

## Other details

- Cell borders everywhere are 0.5px dashed border-dim.
- `prefers-reduced-motion` and `(hover: hover)` are checked for every effect.
- Layout breakpoints in the responsive section of design.md.
