# UI Muse

[简体中文](./README.md) · **English**

A **visual reference for component naming and design style**, built for front-end developers and designers: one shared naming across Web / App components, side-by-side comparison of design styles and shape variants, dissected interaction parameters, plus state matrices, page patterns and pitfall guidelines that reflect real implementation decisions.

Core flow: **component → variants / interactions / states → page patterns → prompt recipe / code export**.

Full content inventory: [CONTENT.md](./CONTENT.md). Handover and maintenance notes: [HANDOFF.md](./HANDOFF.md) (Chinese).

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript only
npm test           # content integrity, references and preview coverage
npm run build      # typecheck + production build
npm run check      # typecheck + content validation + build
```

Requires Node 18+.

## Content scale

| Dimension | Content |
| --- | --- |
| Components | 85, across 8 categories and Web / iOS / Android |
| Shape variants | 55, across 5 families: shape, container, density, motion, context |
| Options | 42 overlay capabilities, grouped by input, density, data, motion, content, state, size and accessibility |
| Interaction patterns | 21, each with trigger, feedback, parameters, cancellation, keyboard alternative and reduced-motion behaviour |
| Design styles | 17, covering design systems, visual aesthetics and brand temperament |
| Component states | 9 standard states with feedback requirements |
| Page patterns | 9 composable page skeletons |
| Guidelines | 15 accessibility, misuse and platform-boundary notes |

Style previews are generated as `component × style` combinations — do not count that product as independent design content.

## Features

| Module | Capability |
| --- | --- |
| Explore | Global search, platform split, style overview, variant and interaction samples |
| Component library | Filter by category, platform and complexity; URL state restore; preview style switch; load more |
| Component detail | Multi-style / multi-shape previews, naming cross-reference, anatomy, related interactions |
| Variant library | Filter by 6 families and component, side-by-side comparison, deep links, related interactions |
| Interaction library | Category and platform filters, play / pause / replay, off-screen pause, a11y notes |
| State matrix | Default, hover, focus, pressed, disabled, loading, error, empty, selected |
| Page patterns | Login, list, detail, settings, approval, search, notification, onboarding, permission error |
| Guidelines | Accessibility, common mistakes, platform boundaries |
| Style library | Style metadata, full token set, CSS / Tailwind / JSON / HTML / React export |
| Naming matrix | 85 components × 6 systems, distinguishing verified, no-equivalent and unverified |
| Style wizard | Platform → pages → style → components → prompt. Platform is required (Web / mobile), pages can be skipped, **exactly one style** is chosen and its colour sets live inside the selected card, interactions stack, and the full spec opens in a right-hand drawer without losing your selection |
| My recipe | Multi-select content, notes, Markdown / JSON export |
| Favorites | Local favourites, Markdown / JSON export, random inspiration |
| Global | Light/dark theme, responsive nav, ⌘K search, keyboard result navigation, per-page metadata |

## Terminology

- **Component** — a reusable interface unit; canonical name in PascalCase.
- **Variant** — a different way to build the same component; colour and radius are style, not a shape variant.
- **Interaction** — a behaviour reusable across components; must define trigger, feedback, parameters and cancellation.
- **State** — how a component expresses itself right now: loading, error, empty …
- **Style** — a token set: colour, radius, border, shadow, type and motion.
- **Page pattern** — a complete page skeleton composed of components, states and layout.
- **Recipe** — an exportable prompt built from styles, components, variants and interactions.

Variants and interactions may reference each other — "hide the tab bar on scroll" is a component variant that points at the generic "scroll-away navigation" interaction; both share one definition instead of duplicating parameters.

## Style tokens

`src/data/styles.ts` is the single source of truth for style tokens. `PreviewFrame` maps tokens to `.pv` CSS variables, and the style pages, prompts and code exports all read the same data.

Tokens cover radius, border width, surfaces, text, primary colour, shadows, blur and typography. Special material and texture selectors stay in `src/index.css`.

Available exports: CSS variables, Tailwind config, JSON, Button HTML, Button React.

The exported Button only demonstrates the tokens — it is not a production component.

## Colour sets

Recolouring a style by hand means keeping dozens of tokens in sync, so palettes are a separate layer: a `StylePalette` only overrides four accent tokens — `primary / primarySoft / onPrimary / buttonBg` — while radius, borders, shadows and type scale still come from the style.

- `src/data/stylePalettes.ts` defines 2–4 colour sets per style and exposes `palettesOf(styleId)`. `getStyle(id, paletteId?)` merges the palette into the tokens and recomputes derived colours; `getPalette(styleId, paletteId)` returns its metadata.
- Previews receive the selection through `PaletteProvider` / `usePaletteId`; `PreviewThumb` and `InteractionDemo` read it from context, so wizard steps, the detail drawer and the focus panel follow it without prop drilling.
- Wizard step 3 selects **one style**, and the colour row unfolds inside the bottom of that card. The prompt gets an accent block: palette name, primary / soft background / on-primary text, and the explicit recolour scope.
- The recipe persists `RecipeState.paletteId`; `styleIds` stays an array only for backwards compatibility with older `localStorage` payloads and holds a single id.


## Preview and thumbnails

Previews are fixed-size DOM mockups (196–256px wide), so they need different scaling strategies per container:

- `PreviewFrame`'s `scale` is for known fixed sizes; `fit` measures the available space and scales to contain it (`0.2–1`), while `padding="tight"` tightens the canvas padding.
- `PreviewThumb` adds viewport-based lazy mounting: only a placeholder is rendered until the card scrolls into view.
- Interaction thumbnails default to `data-paused` (frozen first frame); only the focused item plays, so at most one looping animation runs on screen.

The wizard, page patterns, variants and interactions all reuse this layer — do not hand-roll `scale` magic numbers in new cards.

On ≥1024px the wizard's component step enlarges the hovered item in a right-hand panel; on narrow screens that panel is replaced by an inline preview inside the expanded row, so a variant change is visible immediately.

### Per-platform previews

`PreviewDevice = 'desktop' | 'mobile'` decides **which skeleton is rendered**, not which frame is drawn around it:

- Pages: `patternsMobile.tsx` re-lays out each page for a phone — settings loses its left rail and becomes grouped rows; lists become cards plus a bottom tab bar; detail actions sink to the bottom bar.
- Components: `componentsMobile.tsx` covers the shapes that genuinely differ — Select becomes a bottom sheet, Dropdown an action sheet, Modal a centred dialog, Steps vertical, DatePicker a wheel, Cascader two columns, Tree an indented list, Menu a side drawer.
- Components without a mobile entry fall back to the desktop skeleton — these are shape-neutral primitives (Button, Tag, Badge, Avatar, Progress, Skeleton, Switch, Input …) where only size and touch target change.

Adding a mobile preview is just adding an entry to the matching `*Mobile.tsx` registry: `RegistryPreview` prefers the mobile entry for `device === 'mobile'` and falls back otherwise. These registries load on demand, so a Web-only session never downloads them.

Below 1024px there is no focus panel, so page cards expose an ⓘ button that opens the full spec drawer.

### Full-page style preview

`StylePagePreview` (292×168 desktop / 200×356 mobile) is a miniature "workspace" page: top bar, side rail or bottom tab bar, stat cards, a status-tagged list and a progress bar. It is redrawn under each style's tokens so palette, radius, type scale, shadow and density can be compared — far more telling than a single Button. Deliberately one page only: switching styles shows the same picture, so differences are attributable to tokens.

Page selection can be skipped entirely: with no pages the wizard treats the build as one "current page" (`CUSTOM_PAGE_ID = 'custom'`). Step 4 no longer shows an empty state — it lists every component for that platform by category (with a search box, pick any of the 85), and step 5 writes prompt section 3 as `### 3.1 当前页面（自定义配置）`: components, variants and interactions only, explicitly leaving the layout to your own requirements.

## Language

The UI ships in Chinese and English. The switcher sits in the header, the choice persists in `localStorage`, and `<html lang>` follows it.

Copy lives in `src/i18n/`: `messages.ts` for the application chrome and the wizard, `pages.ts` for every page and drawer, and `labels.ts` for bilingual enum labels (category, platform, complexity, style category, accessibility, motion, variant family, interaction category, guideline category, severity) plus `pickName`. Both trees share identical key paths (`en: typeof zh`), so a missing key is a type error; at runtime it falls back to Chinese, then to the key.

Coverage is the **whole UI**: navigation, home, component library, component detail, variants, interactions, style library and detail, state matrix, page patterns, guidelines, naming matrix, recipe, favourites, 404, the five wizard steps and the full-spec drawer. Data entries show `nameEn` as the English headline with the Chinese name kept as the subtitle, and enums go through `labels`.

Still untranslated: the **content library prose** (component / variant / style / page-pattern descriptions and summaries) and the generated prompt — those are content assets rather than interface copy, so the UI never pretends they are English.

New copy goes into `messages.ts` for chrome or `pages.ts` for pages (keeping `pagesEn: typeof pagesZh`); list copy (nav, step names, bullet points) uses arrays read via `list('a.b')`.

## Data model

```ts
interface UIComponent {
  id: string
  name: string
  nameCn: string
  aliases: string[]
  category: CategoryId
  subCategory?: string
  platforms: Platform[]
  complexity: 'basic' | 'composite' | 'business'
  variants: ComponentVariant[]
  description: string
  useCases: string[]
  relatedComponents: string[]
  naming?: Partial<Record<SystemId, string>> // missing = unverified, '—' = no equivalent
  anatomy?: string[]
}
```

## Adding content

1. Add data in the matching `src/data/*.ts`.
2. Add a same-keyed render function to the registry in `src/components/preview/`, reusing `.pv-*` classes and tokens.
3. Run `npm test` to check IDs, references, style coverage and preview coverage.
4. Update the inventory in [CONTENT.md](./CONTENT.md).
5. Run `npm run check`.

Adding a style only needs its full data and token set — no per-component records.

## Project layout

```text
src/
├─ data/                components, variants, interactions, styles, states, patterns, guidelines
├─ pages/               route pages
├─ components/
│  ├─ layout/           header, footer, search, app layout
│  ├─ preview/          lazy preview registries and interaction playback
│  └─ ui/               cards, filters, recipe and copy controls
├─ i18n/                zh / en dictionaries and provider
├─ lib/                 prompt, code export, utilities
├─ store/               theme, favourites and recipe persistence
└─ types/               content types and categories
scripts/
└─ validate-content.mjs content integrity checks
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Explore |
| `/components`, `/component/:id` | Component library, component detail |
| `/variants` | Variant library |
| `/interactions` | Interaction library |
| `/states` | State matrix |
| `/patterns` | Page patterns |
| `/guidelines` | Guidelines |
| `/styles`, `/styles/:id` | Style library, style detail with code exports |
| `/naming` | Naming matrix |
| `/wizard` | Style wizard |
| `/recipe` | My recipe |
| `/favorites` | Favourites and random inspiration |

## Notes

- Previews are visual mockups, not drop-in production components.
- Naming content references public documentation of mainstream design systems; unverified entries are labelled as such.
- Favourites, recipes and theme live in the browser's local storage only.
- Generated prompts and code are design-constraint addenda; shipping still needs business, framework and accessibility testing.

## License

Released under the [MIT License](./LICENSE). You may use, copy, modify, merge, publish, distribute, sublicense and sell copies of this project, provided the copyright notice and permission notice are included. The software is provided "as is", without warranty of any kind.

Third-party names referenced for naming comparison — Ant Design, TDesign, Element Plus, Arco Design, Material Design, Apple HIG — remain the property of their respective owners and are used descriptively only.
