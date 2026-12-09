# Style profile: expletive-studios

Profile for `scss_style_guide.md` (§16). It holds every fact specific to expletive-studios (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-05. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`, `sass:color`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

## 0.18 Layout audit

Routes `layout_audit.py` opens, at 375px, 768px, 1024px, 1280px and at each `$…-screen` value and one pixel less. It also opens every route a link reaches. The not-found page (`404.html`) is not a route; its game, the scroll-reveal header and the newsletter modal are checked by eye (3.7.4).

| Route | Note |
|---|---|
| `/` | Home page |
| `/contact` | Questions and contact form |

## 0.18 Layout audit exceptions

Intended, approved differences from the original build. A row ending in `@LOW-HIGH` covers only those widths, inclusive.

| Item | Reason |
|---|---|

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
    ├── _reset.scss  _typography.scss  _buttons.scss  _forms.scss
    ├── _header.scss  _footer.scss  _hero.scss  _bands.scss  _content.scss
    └── _cards.scss  _columns.scss  _social.scss  _spacing.scss  _modal.scss
```

## 1.4 Reference site

The reference site is the base site (`patrick-petrushonis`, profile `style_profile_base_site.md`). The `utilities/` and `base/` partials, except those marked below, are copies of its files. Each copy changes only where this repository needs it.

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
| Palette | `$color-map`: `primary` (`light`, `mild`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`), `brand` (`light-hover`, `light-darker`), `neutral` (`pale`, `light`, `dark`, `straight`, `jet`, `jet-lighter`, `jet-darker`, `night`, `night-darker`), `mono` (`ink`, `paper`) |
| Site roles | `$site-roles-light`, `$site-roles-dark` (both empty) |
| Translucent tones | `$shadow`, `$overlay`, `$nav-hover`, `$page-edge`, `$page-center` |
| Breakpoints | `$type-screen` 480px, `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px |
| Font | `$font-family` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-bar-height` 54px, `$footer-height` 87px |
| Controls | `$nav-toggle-size` 28px, `$button-height` 44px |
| Content | `$content-width` 1280px, `$content-width-narrow` 1000px |
| Motion | `$transition` (`all 0.3s ease-in-out`) |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$z-banner`, `$z-banner-icon`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-bar-height` equals the bar's content (30px logo line + 2 × `$space-sm` padding) + the 1px border = 54px, from `$small-screen` up. Below it the bar is as tall as its content: the logo line and the hamburger inside `$space-md` padding.

`$header-height` is 0 because the bar is out of flow over the page: `.banner` pads its top (80px, 55px from `$small-screen` up) and `.content--below-header` starts the contact page 100px down.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1), less the footer's 1px border as the original did; `$footer-height` is the shared shell's fallback before the first measurement: two `$space-md` paddings, the 1px border and one 20px line plus its `$space-md` margin below.

`$type-screen` is the original's 480px (`$screen-xs`): the heading and paragraph steps and the `col-sm-*` columns start there. The original's 1920px `xl` tier was never used by the markup and is not carried over.

## 3.1 Brand elements

`color()` applies to `.header`, `.footer`, `.banner`, `.banner__full-width--alt`, `.tingle-modal-box`, anything inside them, and the brand fills `.button`, `.button__icon` and the pulse rings. The site shows only in its dark theme (3.4), so those elements read the dark roles through the page and no element uses `@include theme-dark`.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f3f6fa` | gray-jet `#1c2021` |
| `text` | Body text | gray-jet `#1c2021` | gray-light `#f3f6fa` |
| `text-muted` | Secondary text | gray-mid `#6a7071` | gray-mild `#dad9db` |
| `link` | Link text | primary-mild `#8a2727` | primary-light `#c63838` |
| `focus` | Focus outline | primary-mild `#8a2727` | primary-light `#c63838` |
| `border` | Structural lines | gray-mid `#6a7071` | gray-mid `#6a7071` |
| `border-subtle` | Dividers, band borders | gray-mild `#dad9db` | gray-dark `#393939` |
| `border-strong` | Borders that signal state | gray-mid `#6a7071` | gray-mild `#dad9db` |
| `fill-strong` | Solid fills | gray-jet `#1c2021` | gray-mid `#6a7071` |

## 3.4 Theme mechanics

The site has no theme toggle and presents only in its original dark theme: `<html data-theme="dark">` in `index.html` is fixed, with no script and no saved choice, so `theme key files` is `none` (§15.9). The commit before the migration is `c0ac25b` (gulp, nunjucks and jQuery, with the built site committed at the root); the original rendered dark.

The original had no `color-scheme`, so its form fields, scrollbars and the canvas behind the page rendered light. `_typography.scss` sets `color-scheme: light` on `:root[data-theme='dark']` and gives `html` a transparent background so the body's gradient fills the canvas as it did; `_content.scss` makes `.main-container` transparent for the same reason.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 15.16, 4.65, 8.07 | 15.16, 11.68, **3.15** |
| `focus`, `border-strong`, `fill-strong` | 3 | 8.07, 4.65, 15.16 | 3.15, 11.68, 3.26 |
| `border`, `border-subtle` | none (structural) | 4.65, 1.30 | 3.26, 1.42 |

The site's colors are its original colors, unchanged (3.6.1); these ratios are measured, not fitted. The original red `#c63838` is the dark `link`, so dark `link` is 3.15:1 against `surface` and is exempt (§15.9); the FAQ questions (`.color__primary-light--text`) are the same red on the same page. White (`#ffffff`) on the button red is 5.22:1 and on its hover `#cc4b4b` 4.49:1; on the header gradient 16.29:1 at `#202020` and 7.69:1 at `#535353`. Off-white (`#f3f6fa`) on the footer gradient is 15.03:1 at `#202020` and 7.10:1 at `#535353`, on the modal box `#393939` 10.65:1 and on the alt band (`#c63838`) 4.81:1. The card text `#393939` on `#e8eef4` is 9.88:1 and the form text `#393939` on the browser's white field 11.55:1. Text over the banner art is read against the art and `$page-edge`; the checker reads roles only, so that contrast is a visual review.

Exempt role: dark `link` (3.15:1 against `surface`), listed in §15.9.

## 3.6 Color audit exceptions

Each row is a selector the original wrote that the new stylesheet no longer has, or names differently; the colors are unchanged or the rule was unused. The original stylesheet is the committed `app/css/main.css` (the audit script reads it directly, without its `.owl-*` rules and the owl carousel's `fadeOut` keyframes: the carousel is not used and its stylesheet is not carried over).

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

## 4.3 Image mixins

None.

## 5.4 Cascade order

The tingle stylesheet is imported in `main.tsx` before `main.scss`. Three rules have the same specificity as a rule in that package and win by load order: `.tingle-modal`, `.tingle-modal-box` and `.tingle-modal__close` (`_modal.scss`). Each carries a comment saying so.

## 7.1 Rows outside the grid

The pages use the original's `.flex-row` and `.col-*` classes (`_columns.scss`), not the shared `base/_grid.scss`. The shared grid's items grow (`flex: 1 1 …`) to fill a short last row; the original's columns keep their share (`flex: 0 1 …`) with 10px at each side, and its tiers start at `$type-screen`, `$small-screen` and `$medium-screen` rather than at 0, `$small-screen` and `$medium-screen`. `.social__list` is inline items, not a flex row.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

`_social` holds `.discord__logo` (the Discord logo link) beside the social icon row. `_typography` holds `.text-upper`, `.text-center`, `.bold`, `.semi-bold` and `.color__primary-light--text` beside the element rules. `_hero` holds the three keyframes the banner uses.

## 8.2 Hover and transitions

`.header .nav__menu li a:not(.button):hover` changes `background` on hover. `.social__link` lifts 5px on hover, one more than `lift-on-hover`, as the original did. Links transition over 0.1s, the original's, shorter than `$transition`. The banner keeps its three load animations (`reveal-banner`, `lower-on-load`, `pulse-ring`); the shared base shortens them for visitors who ask for reduced motion.

## 9.1 Heading exceptions

`h1`, `h2` and `h3` set their own sizes in `_typography.scss`, at `$type-screen`. `.header__logo` is an `h1` that holds only the logo text. `.banner__inner h1` sets its own weight, spacing and color.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

`.button`, `input` and the `.button__icon` circle are 44px (`$button-height`). The hamburger checkbox is 28px (`$nav-toggle-size`), the size of the icon it overlays. `.nav__menu li` is 30px tall from `$small-screen` up, the bar's content height; below it the links are stacked rows 22px apart. `.social__link` is 33px.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

The nav list expands below `$small-screen` from the hamburger checkbox (`.is-open`, set by `Header.tsx`); the checkbox sets `aria-label` and `aria-expanded` from the same state.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). There is no page-section component: the pages render bands (`.banner__full-width > .content__container`) directly. Two generated rules: the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height, and the `<style id="header-placement-style">` element in `Header.tsx`, which holds a `@media (max-width: 767px)` rule giving `.header` its `position` and `top` while the scroll-reveal runs (`hooks/useHeaderReveal.ts`). Neither is an inline style. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `.is-open` | `Header.tsx` | `.nav__menu` | `_header.scss` |
| `.tingle-enabled` | tingle package, opened from utils/modal.ts | `<body>` | `_modal.scss` |
| `.tingle-modal` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal-box` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__close` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__closeIcon` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |
| `.tingle-modal__closeLabel` | tingle package, opened from utils/modal.ts | the modal element | `_modal.scss` |

Exempt from the `is-` prefix (4.1.2): `.tingle-enabled`, `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal__close`, `.tingle-modal__closeIcon`, `.tingle-modal__closeLabel`, whose names the tingle package sets.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_reset` | element rules | None |
| `_typography` | element rules, `.text-upper`, `.text-center`, `.bold`, `.semi-bold`, `.color__primary-light--text` | Themed |
| `_buttons` | `.button`, `.button--image`, `.button--full-width`, `.link__brand` | Brand fills |
| `_forms` | element rules, `.newsletter__honeypot` | None |
| `_header` | `.button`, `.header`, `.header__logo`, `.nav__container`, `.nav__toggle`, `.nav__toggle-switch`, `.nav__toggle-icon`, `.nav__menu`, `.is-open` | Brand bar |
| `_footer` | `.footer` | Brand bar |
| `_hero` | `.banner`, `.banner__hero--image`, `.banner__overlay`, `.banner__inner`, `.banner__overlay--button-container`, `.button__icon--container`, `.button__icon`, `.button__icon--animation`, `.button__icon--down-caret` | Brand art |
| `_bands` | `.banner__full-width`, `.banner__full-width--alt` | Themed; `--alt` brand |
| `_content` | `.main-container`, `.content`, `.content__container`, `.content__container--narrow`, `.content__brand`, `.content--below-header` | Themed |
| `_cards` | `.cards`, `.card`, `.card__inner`, `.card__inner--image`, `.card__inner--text` | Brand fills |
| `_columns` | `.flex-row`, `.col-xs-12`, `.col-sm-4`, `.col-sm-6`, `.col-md-3`, `.col-md-9`, `.col-lg-3` | Layout only |
| `_social` | `.social__list`, `.social__link`, `.discord__logo` | None |
| `_spacing` | `.marg-bottom-1`, `.marg-bottom-2`, `.marg-bottom-4` | None |
| `_modal` | `.tingle-modal`, `.tingle-enabled`, `.tingle-modal-box`, `.tingle-modal__close`, `.tingle-modal__closeIcon`, `.tingle-modal__closeLabel` | Brand box |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0` | None |

Markup hooks with no rule: none.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`open ? 'nav__menu is-open' : 'nav__menu'`).

The tingle package sets `.tingle-modal`, `.tingle-modal-box`, `.tingle-modal__close`, `.tingle-modal__closeIcon`, `.tingle-modal__closeLabel` at runtime, and `.tingle-enabled` on `<body>` while a modal is open; section 12.2 lists them, so no markup names them.

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | none |
| `exempt roles` | `dark:link` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss`, `components/_modal.scss`, `components/_spacing.scss` |

Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.

---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>
