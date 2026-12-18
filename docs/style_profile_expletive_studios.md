# Style profile: expletive-studios

Profile for `scss_style_guide.md` (§16). It holds every fact specific to expletive-studios (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-05. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`, `sass:color`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

## 0.18 Layout audit

Routes `layout_audit.py` opens, at 375px, 768px, 1024px, 1280px and at each `$…-screen` value and one pixel less. It also opens every route a link reaches. The not-found page (`404.html`) is not a route; its game and the newsletter modal are checked by eye (3.7.4).

| Route | Note |
|---|---|
| `/` | Home page |
| `/contact` | Questions and contact form |

## 0.18 Layout audit exceptions

Intended, approved differences from the original build. A row ending in `@LOW-HIGH` covers only those widths, inclusive.

| Item | Reason |
|---|---|
| `bar a "Newsletter" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar a "Team" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar a "Contact" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar a "Eidetus" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar li "Newsletter" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar li "Team" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar li "Contact" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar li "Eidetus" { * } @768-1366` | Header converged to the pack (owner, 2026-12-10, D10): the menu is the pack `Nav`; its links take 11px padding and a 24px line height, the primary link 1.2px letter-spacing, and each `li` is 62px to 64px tall at y 0. |
| `bar a "expletive\|studios" { * } @768-1366` | The logo is a `.button` link in the pack `Header`, not an h1 (owner, 2026-12-10, D10). /contact has no h1 (owner, 2026-12-11); the home page keeps the h1 in its hero. |
| `bar h1 "expletive\|studios" { * } @768-1366` | The logo is a `.button` link in the pack `Header`, not an h1 (owner, 2026-12-10, D10). /contact has no h1 (owner, 2026-12-11); the home page keeps the h1 in its hero. |
| `body h1 "expletive\|studios" { * } @375-767` | The logo is a `.button` link in the pack `Header`, not an h1 (owner, 2026-12-10, D10). /contact has no h1 (owner, 2026-12-11); the home page keeps the h1 in its hero. |
| `body a "expletive\|studios" { * } @375-767` | The logo is a `.button` link in the pack `Header`, not an h1 (owner, 2026-12-10, D10). /contact has no h1 (owner, 2026-12-11); the home page keeps the h1 in its hero. |
| `body a "Join our newsletter" { * } @375-1366` | The owner accepted the shared `.button` look for page buttons (2026-12-11): none-case 16px, 0.4px letter-spacing, 11px padding; it was uppercase 12px, 2px letter-spacing, 0 22px. |
| `body p "Use the below link to join our growing c" { box } @375-1366` | Shifts 11px to 14px with the newsletter button above it (2026-12-11). |
| `#doc { scrollHeight } @375-1366` | Measured (probe, 2026-12-11), at 375px and 1280px: the reserved footer space fell by 31px and 34px; content below the newsletter button moved down 14px and 11px, so `/` is 17px and 23px shorter; on `/contact` at 375px the Send button's 22px top margin from the shared `.button` makes the form 22px taller, so the page is 9px shorter (-31px + 22px). Other widths were not probed. |
| `#doc { bottomSpace } @375-1366` | Measured (probe, 2026-12-11): the original's last audited text was the footer link; the pack footer has none, its signature being a span. On `/` the last audited text ends 126px (375px) and 128px (1280px) above the end of `.content`, and the footer (55px, 56px from 768px) follows. On `/contact` at 375px it ends 463px above, because the form controls are not audited elements: 55px + 463px = 518px. The reserved footer space fell from 86px to 55px at 375px and from 90px to 56px at 1280px. |
| `#fixed-top { bottom } @375-1366` | The header is fixed at every width (owner, 2026-12-10, D10): 0 -> 63 below 768px, 54 -> 65 from 768px up. |
| `#header { rows } @375-767` | The header is fixed at every width (owner, 2026-12-10, D10); it was absent below 768px. |
| `body a "Expletive Studios" { * } @375-1366` | The footer link is a static config line in the pack footer (owner, 2026-12-10, D10). |

## 1.1 Layout

```
src/styles/
├── main.scss                 entry: the only file that loads base/ and components/ partials
├── utilities/
│   ├── _index.scss           forwards functions, mixins, variables
│   ├── _variables.scss       every token
│   ├── _functions.scss       color(), theme()
│   ├── _mixins.scss          breakpoint(), lift-on-hover
│   ├── _themes.scss          emits the theme custom properties
│   └── _helpers.scss         single-purpose utility classes
├── base/
│   ├── _app-root.scss        React mount point height
│   ├── _base.scss            element defaults, page shell, focus, reduced motion
│   └── _grid.scss            12-column flex grid
└── components/
    ├── _reset.scss  _typography.scss  _buttons.scss  _buttons-tokens.scss  _button-variants.scss
    ├── _forms.scss  _header.scss  _header-tokens.scss  _nav.scss  _nav-tokens.scss
    ├── _theme-toggle.scss  _theme-toggle-tokens.scss  _footer.scss  _footer-tokens.scss
    ├── _hero.scss  _bands.scss  _content.scss
    └── _cards.scss  _columns.scss  _social.scss  _spacing.scss  _modal.scss
```

## 1.4 Reference site

The reference site is the base site. The `utilities/` and `base/` partials, except those marked below, are copies of its files. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins` | identical |
| `utilities/_variables` | differs: palette groups `primary` (tones `light`, `mild`), `brand`, `neutral`; shade and translucent tokens; content, header-bar and z-index tokens; no `$prose-*` tokens |
| `utilities/_themes` | identical |
| `base/_base` | identical |
| `base/_app-root` | identical |
| `base/_grid` | identical; unused here, the pages use `_columns` (7.1) |
| `components/*` | this repository's own partials |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`light`, `mild`, `light-hover`, `light-darker`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Site roles | `$site-roles-light`, `$site-roles-dark` (both empty) |
| Translucent tones | `$shadow`, `$overlay`, `$nav-hover`, `$page-edge`, `$page-center` |
| Breakpoints | `$type-screen` 480px, `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px, `$nav-screen` 900px |
| Font | `$font-family` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-height-mobile` 65px, `$footer-height` 55px |
| Controls | `$nav-toggle-size` 28px, `$button-height` 44px |
| Content | `$content-width` 1280px, `$content-width-narrow` 1000px |
| Motion | `$transition` (`all 0.3s ease-in-out`) |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$button-return-top`, `$z-banner`, `$z-banner-icon`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-height-mobile` equals the logo button (16px line + 2 × `$space-sm` padding + 2 × 2px border = 42px) + 2 × `$space-sm` margins + the 1px border = 65px, at every width; the slim state (past 100px of scroll, `Header.tsx`) cuts the margins to 6px from `$small-screen` up, a 55px bar.

`$header-height` is 0 because the bar is fixed over the page: `.banner` pads its top by `$header-height-mobile`, `scroll-margin-top` on `.content__container` and `.content__anchor` keeps the bar clear of an in-page link target, and `.content--below-header` starts the contact page 100px down.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); `$footer-height` is the shared shell's fallback before the first measurement.

`$type-screen` is the original's 480px (`$screen-xs`): the heading and paragraph steps and the `col-sm-*` columns start there. The original's 1920px `xl` tier was never used by the markup and is not carried over.

## 3.1 Brand elements

`color()` applies to `.header-container`, `.footer-container`, `.banner`, `.banner__full-width--alt`, `.tingle-modal-box`, anything inside them, and the brand fills `.button`, `.button__icon` and the pulse rings. The site shows only in its dark theme (3.4), so those elements read the dark roles through the page and no element uses `@include theme-dark`.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f0f2f3` | gray-jet `#21262b` |
| `text` | Body text | gray-jet `#21262b` | gray-light `#f0f2f3` |
| `text-muted` | Secondary text | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `link` | Link text | primary-mild `#8a2727` | primary-light `#c63838` |
| `focus` | Focus outline | primary-mild `#8a2727` | primary-light `#c63838` |
| `border` | Structural lines | gray-mid `#5a6877` | gray-mid `#5a6877` |
| `border-subtle` | Dividers, band borders | gray-mild `#a9b2bc` | gray-dark `#434c56` |
| `border-strong` | Borders that signal state | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `fill-strong` | Solid fills | gray-jet `#21262b` | gray-mid `#5a6877` |

## 3.4 Theme mechanics

The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.config.ts` (and `TOGGLE` in the `index.html` script) is `false`, so the site shows only in `DEFAULT_THEME` (`dark`, its original theme) and `Header.tsx` does not render `ThemeToggle.tsx`. An inline script in `index.html`'s `<head>` sets `data-theme` before first paint; with the flag `true` it follows the saved choice or the operating system. `index.html` hard-codes the flag and default that `utils/theme.config.ts` holds, and the `localStorage` key (`theme`) that `utils/theme.ts` holds. The commit before the migration is `c0ac25b` (gulp, nunjucks and jQuery, with the built site committed at the root); the original rendered dark.

The original had no `color-scheme`, so its form fields, scrollbars and the canvas behind the page rendered light. `_typography.scss` sets `color-scheme: light` on `:root[data-theme='dark']` and gives `html` a transparent background so the body's gradient fills the canvas as it did; `_content.scss` makes `.main-container` transparent for the same reason.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 13.58, 5.08, 7.79 | 13.58, 7.10, **2.92** |
| `focus`, `border-strong`, `fill-strong` | 3 | 7.79, 5.08, 13.58 | **2.92**, 7.10, **2.67** |
| `border`, `border-subtle` | none (structural) | 5.08, 1.91 | 2.67, 1.75 |

The site's colors are its original colors (3.6) except the gray tones, which are the gray palette the sites share (owner, 2026-12-14); these ratios are measured, not fitted. The original red `#c63838` is the dark `link` and `focus`, so dark `link` and dark `focus` are 2.92:1 against `surface` and are exempt (§15.9); the FAQ questions (`.color__primary-light--text`) are the same red on the same page. Off-white (`#f0f2f3`) on the button red is 4.65:1 and on its hover `#cc4b4b` 4.00:1; on the header and footer gradient 13.58:1 at `#21262b` and 7.77:1 at `#434c56`, on the modal box `#434c56` 7.77:1 and on the alt band (`#c63838`) 4.65:1. The card text `#434c56` on `#f0f2f3` is 7.77:1 and the form text `#434c56` on the browser's white field 8.73:1. Text over the banner art is read against the art and `$page-edge`; the checker reads roles only, so that contrast is a visual review.

Exempt roles: dark `link` and dark `focus` (2.92:1 against `surface`, the original red) and dark `fill-strong` (2.67:1), listed in §15.9. No rule uses `fill-strong`.

## 3.6 Color audit exceptions

Each row is a selector the original wrote that the new stylesheet no longer has, or names differently; the colors are unchanged or the rule was unused. A row that names an owner decision records an approved color change. The original stylesheet is the committed `app/css/main.css` (the audit script reads it directly, without its `.owl-*` rules and the owl carousel's `fadeOut` keyframes: the carousel is not used and its stylesheet is not carried over).

| Selector and property | Reason |
|---|---|
| `input[type=button].button--alternate { * }` | Unused modifier (no markup used it); removed with its rule. |
| `input[type=button].button--alternate:hover { * }` | As above, for the hover. |
| `input[type=submit].button--alternate { * }` | Unused modifier (no markup used it); removed with its rule. |
| `input[type=submit].button--alternate:hover { * }` | As above, for the hover. |
| `input[type=reset].button--alternate { * }` | Unused modifier (no markup used it); removed with its rule. |
| `input[type=reset].button--alternate:hover { * }` | As above, for the hover. |
| `.button.button--alternate { * }` | Unused modifier (no markup used it); removed with its rule. |
| `.button.button--alternate:hover { * }` | As above, for the hover. |
| `input[type=button].button__nav--primary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `input[type=button].button__nav--primary:hover { * }` | As above, for the hover. |
| `input[type=submit].button__nav--primary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `input[type=submit].button__nav--primary:hover { * }` | As above, for the hover. |
| `input[type=reset].button__nav--primary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `input[type=reset].button__nav--primary:hover { * }` | As above, for the hover. |
| `.button.button__nav--primary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `.button.button__nav--primary:hover { * }` | As above, for the hover. |
| `input[type=button].button__nav--secondary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `input[type=button].button__nav--secondary:hover { * }` | As above, for the hover. |
| `input[type=submit].button__nav--secondary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `input[type=submit].button__nav--secondary:hover { * }` | As above, for the hover. |
| `input[type=reset].button__nav--secondary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `input[type=reset].button__nav--secondary:hover { * }` | As above, for the hover. |
| `.button.button__nav--secondary { * }` | Unused modifier (no markup used it); `.button` holds the same colors. |
| `.button.button__nav--secondary:hover { * }` | As above, for the hover. |
| `.link__alt { * }` | Unused class; removed with its rule. |
| `.link__alt:hover { * }` | As above, for the hover. |
| `.card--team .card__inner--image { border }` | Unused class (no markup used it); removed with its rule. |
| `.banner__content { background-color }` | Unused class (no markup used it); removed with its rule. |
| `.banner__content .banner__inner { background }` | As above. |
| `.banner__content .banner__inner { text-shadow }` | As above. |
| `blockquote { border-left }` | No markup renders a blockquote; removed with its rule. |
| `.banner__full-width { border-bottom }` | The original named `color(gray, lightest)`, which is not in the palette, so the border compiled with no color and took the text color; it is `currentColor` now. |
| `.banner .banner__overlay { background }` | The original wrote `transparent`; the build writes the same color as `#0000`. |
| `.button { color }` | `.button` takes `color(gray, light)` (`#f0f2f3`) where the original had `#ffffff` (owner, 2026-12-14: off-white in place of pure white). |
| `.button:hover { color }` | As above, for the hover. |
| `.button.button--image { background }` | `.button--image` holds `background-color` `#0000`; the original wrote `transparent`. |
| `.button:hover { border-color }` | `.button:hover` holds `#cc4b4b` in its `border` shorthand. |
| `.footer { background }` | The footer is `.footer-container`; it holds the same gradient as `background-image`. |
| `.footer { border-top }` | The footer is `.footer-container`; it holds the same border. |
| `.header { background }` | The header is `.header-container`; it holds the same gradient as `background-image`. |
| `.header { border-bottom }` | The header is `.header-container`; it holds the same border. |
| `.header { color }` | The header is `.header-container`, which declares no color; its links are `.button` (`#f0f2f3`). |
| `.header .header__logo a:not(span) { color }` | The logo is a `.button` link; its color is `.button { color }`, `#f0f2f3` where the original had `#ffffff` (owner, 2026-12-14: off-white in place of pure white). |
| `.header .nav__menu li a { border }` | The menu entries are `.button`; a non-primary entry takes `$nav-hover` (`#a9b2bc` at 0.5, the remap of `#c1c0c1`) as its border color where the original was `transparent`. |
| `.header .nav__menu li a:not(.button):hover { background }` | Now `.nav__menu .button:not(.button--primary):hover`, `$nav-hover` (`#a9b2bc` at 0.5, the remap of `#c1c0c1`). |
| `.header .nav__toggle-switch:checked+.nav__toggle-icon { background-color }` | The checked hamburger is `.nav__toggle input[type=checkbox]:checked+.nav__toggle-icon`, `#0000`; the original wrote `transparent`. |
| `.tingle-modal__close { background-color }` | The rule is unchanged: the original wrote `transparent` and the build writes `#0000`; in the `max-width: 540px` rule `#2c3e50` is unchanged and the build writes the query as `width<=540px`. |
| `.tingle-modal__close { color }` | The `max-width: 540px` rule is unchanged (`#ffffff`); the build writes the query as `width<=540px`. |
| `input[type="button"] { background }` | The site's buttons are `.button`; it holds `#c63838` as `background-color`. |
| `input[type="button"] { border }` | `.button` holds `#c63838` in its `border` shorthand. |
| `input[type="button"] { box-shadow }` | `.button` holds the shadow as `#21262b` at 0.2, the remap of `#000000`. |
| `input[type="button"] { color }` | `.button` takes `color(gray, light)` (`#f0f2f3`) where the original had `#ffffff` (owner, 2026-12-14: off-white in place of pure white). |
| `input[type="button"].button--image { background }` | `.button--image` holds `background-color` `#0000`; the original wrote `transparent`. |
| `input[type="button"]:hover { background }` | `.button:hover` holds `#cc4b4b` as `background-color`. |
| `input[type="button"]:hover { border-color }` | `.button:hover` holds `#cc4b4b` in its `border` shorthand. |
| `input[type="button"]:hover { color }` | As above, for the hover. |
| `input[type="submit"] { background }` | The site's buttons are `.button`; it holds `#c63838` as `background-color`. |
| `input[type="submit"] { border }` | `.button` holds `#c63838` in its `border` shorthand. |
| `input[type="submit"] { box-shadow }` | `.button` holds the shadow as `#21262b` at 0.2, the remap of `#000000`. |
| `input[type="submit"] { color }` | `.button` takes `color(gray, light)` (`#f0f2f3`) where the original had `#ffffff` (owner, 2026-12-14: off-white in place of pure white). |
| `input[type="submit"].button--image { background }` | `.button--image` holds `background-color` `#0000`; the original wrote `transparent`. |
| `input[type="submit"]:hover { background }` | `.button:hover` holds `#cc4b4b` as `background-color`. |
| `input[type="submit"]:hover { border-color }` | `.button:hover` holds `#cc4b4b` in its `border` shorthand. |
| `input[type="submit"]:hover { color }` | As above, for the hover. |
| `.tingle-btn { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal-box { background }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal-box { background-color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |
| `.tingle-modal__close:hover { color }` | The vendored stylesheet keeps its own color; the original is read through the color remap (owner, 2026-12-15: vendored styles are removed later). |

## 3.6 Color remap

Each row is an original color the new stylesheet holds as another value; the audit reads the original as the new value.

| Original | New | Reason |
|---|---|---|
| `#f3f6fa` | `#f0f2f3` | `gray` `light` of the gray palette the sites share (owner, 2026-12-14). |
| `#dad9db` | `#a9b2bc` | `gray` `mild` of the gray palette the sites share (owner, 2026-12-14). |
| `#6a7071` | `#5a6877` | `gray` `mid` of the gray palette the sites share (owner, 2026-12-14). |
| `#393939` | `#434c56` | `gray` `dark` of the gray palette the sites share (owner, 2026-12-14). |
| `#1c2021` | `#21262b` | `gray` `jet` of the gray palette the sites share (owner, 2026-12-14). |
| `#e8eef4` | `#f0f2f3` | `neutral` `light` is `gray` `light` (owner, 2026-12-14). |
| `#7c8081` | `#5a6877` | `neutral` `dark` is `gray` `mid` (owner, 2026-12-14). |
| `#c1c0c1` | `#a9b2bc` | `neutral` `straight` is `gray` `mild` (owner, 2026-12-14). |
| `#535353` | `#434c56` | `neutral` `jet-lighter` is `gray` `dark` (owner, 2026-12-14). |
| `#202020` | `#21262b` | `neutral` `jet-darker` is `gray` `jet` (owner, 2026-12-14). |
| `#050505` | `#21262b` | `neutral` `night-darker` is `gray` `jet` (owner, 2026-12-14). |
| `#000000` | `#21262b` | `mono` `ink` is `gray` `jet` (owner, 2026-12-14). |
| `#ffffff` | `#f0f2f3` | `mono` `paper` is `gray` `light` (owner, 2026-12-14: off-white in place of pure white). |

## 4.3 Image mixins

None.

## 5.4 Cascade order

The tingle stylesheet is imported in `main.tsx` before `main.scss`. Three rules have the same specificity as a rule in that package and win by load order: `.tingle-modal`, `.tingle-modal-box` and `.tingle-modal__close` (`_modal.scss`). Each carries a comment saying so.

## 7.1 Rows outside the grid

The pages use the original's `.flex-row` and `.col-*` classes (`_columns.scss`), not the shared `base/_grid.scss`. The shared grid's items grow (`flex: 1 1 …`) to fill a short last row; the original's columns keep their share (`flex: 0 1 …`) with 10px at each side, and its tiers start at `$type-screen`, `$small-screen` and `$medium-screen` rather than at 0, `$small-screen` and `$medium-screen`.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

`_social` holds `.discord__logo` (the Discord logo link). `_typography` holds `.text-upper`, `.text-center`, `.bold`, `.semi-bold` and `.color__primary-light--text` beside the element rules. `_hero` holds the three keyframes the banner uses.

## 8.2 Hover and transitions

A menu entry changes `background-color` on hover. Links transition over 0.1s, the original's, shorter than `$transition`. The banner keeps its three load animations (`reveal-banner`, `lower-on-load`, `pulse-ring`); the shared base shortens them for visitors who ask for reduced motion.

## 9.1 Heading exceptions

`h1`, `h2` and `h3` set their own sizes in `_typography.scss`, at `$type-screen`. `.banner__inner h1` sets its own weight, spacing and color.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

`input` and the `.button__icon` circle are 44px (`$button-height`); `.button` is 42px (16px line + 2 × `$space-sm` padding + 2 × 2px border), and an `input` that carries it is 44px; return-to-top is 44px. The hamburger checkbox is 28px (`$nav-toggle-size`), the size of the icon it overlays. A menu entry is a `.button`, 42px tall; below `$small-screen` the open menu stacks the entries.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

The nav list expands below `$small-screen` from the hamburger checkbox (`.is-open`, set by `Nav.tsx`); the checkbox sets `aria-label` and `aria-expanded` from the same state.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). There is no page-section component: each page renders a `.content` block, and the home page renders bands (`.banner__full-width > .content__container`) in it. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height; it is not an inline style. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss` |
| `.fixed` | markup (hard-coded) | `.header-container` | `_header.scss` |
| `.header-container--slim` | `Header.tsx` (`useScrolledPast`, 100px) | `.header-container` | `_header.scss`, `_theme-toggle.scss` |
| `.is-open` | `Nav.tsx` | `.nav__menu` | `_nav.scss` |
| `.is-visible` | `ScrollToTop.tsx` (`useScrolledPast`, 100px) | `.button__return-top` | `_buttons.scss` |
| `.tingle-enabled` | tingle package, opened from utils/modal.ts | `<body>` | `_modal.scss` |
| `.tingle-modal` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal-box` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__close` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__closeIcon` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__closeLabel` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.button--secondary` | none; the buttons pack ships it | none | `_buttons.scss` |
| `.button--gray` | none; the buttons pack ships it | none | `_buttons.scss` |

Exempt from the `is-` prefix (4.1.2): `.fixed`, `.header-container--slim`, `.tingle-enabled`, `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal__close`, `.tingle-modal__closeIcon`, `.tingle-modal__closeLabel`, whose names the tingle package sets, `.button--secondary`, `.button--gray`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_reset` | element rules | None |
| `_typography` | element rules, `.text-upper`, `.text-center`, `.bold`, `.semi-bold`, `.color__primary-light--text` | Themed |
| `_buttons` | `.button`, `.button--primary`, `.button--secondary`, `.button--gray`, `.button__return-top` | Brand fills |
| `_button-variants` | `.button--control`, `.button--image`, `.button--full-width`, `.link__brand` | Brand fills |
| `_forms` | element rules, `.newsletter__honeypot` | None |
| `_header` | `.header-container`, `.header-controls`, `.header-logo` | Brand bar |
| `_nav` | `.nav__container`, `.nav__toggle`, `.nav__toggle-icon`, `.nav__menu`, `.is-open` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `--moon`, `--sun` | Brand bar |
| `_footer` | `.footer-container`, `.footer-controls`, `.footer-signature`, `.social-icon__container`, `.social-icon` | Brand bar |
| `_hero` | `.banner`, `.banner__hero--image`, `.banner__overlay`, `.banner__inner`, `.banner__overlay--button-container`, `.button__icon--container`, `.button__icon`, `.button__icon--animation`, `.button__icon--down-caret` | Brand art |
| `_bands` | `.banner__full-width`, `.banner__full-width--alt` | Themed; `--alt` brand |
| `_content` | `.main-container`, `.content`, `.content__container`, `.content__container--narrow`, `.content__brand`, `.content__anchor`, `.content__game`, `.content--below-header` | Themed |
| `_cards` | `.cards`, `.card`, `.card__inner`, `.card__inner--image`, `.card__inner--text` | Brand fills |
| `_columns` | `.flex-row`, `.col-xs-12`, `.col-sm-4`, `.col-sm-6`, `.col-md-3`, `.col-md-9`, `.col-lg-3` | Layout only |
| `_social` | `.discord__logo` | None |
| `_spacing` | `.marg-bottom-1`, `.marg-bottom-2`, `.marg-bottom-4` | None |
| `_modal` | `.tingle-modal`, `.tingle-enabled`, `.tingle-modal-box`, `.tingle-modal__close`, `.tingle-modal__closeIcon`, `.tingle-modal__closeLabel` | Brand box |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0` | None |

Markup hooks with no rule: `.nav__toggle-switch`.

`.nav__toggle-switch` is the hamburger checkbox in `Nav.tsx`; `_nav.scss` styles it by its `input[type='checkbox']` selector.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`open ? 'nav__menu is-open' : 'nav__menu'`).

The tingle package sets `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal__close`, `.tingle-modal__closeIcon`, `.tingle-modal__closeLabel` at runtime, and `.tingle-enabled` on `<body>` while a modal is open; section 12.2 lists them, so no markup names them.

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:link`, `dark:focus`, `dark:fill-strong` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss`, `components/_modal.scss`, `components/_spacing.scss` |

`theme key files`: the first file reads the key with `getItem('<key>')`; the second declares `STORAGE_KEY = '<key>'`. Paths are relative to `src/`. Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.

---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>
