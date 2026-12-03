# UI Muse visual reference map

Use `catalog.md` as the primary recommendation source. This file only documents route patterns and collection-level fallback URLs.

Site base: `https://theemou.github.io/UI-Muse/`

Append the paths below to the site base. Preserve the repository name's capitalization: `/UI-Muse/`.

## Main collections

| Need | URL path | Use it for |
| --- | --- | --- |
| Guided design brief | `/wizard` | Platform, page, style, components, variants, interactions, prompt |
| Components | `/components` | Search and filter by platform, category, complexity |
| Component detail | `/component/<component-id>` | Anatomy, naming, styles, variants, options, interactions |
| Styles | `/styles` | Compare visual languages |
| Style detail | `/styles/<style-id>` | Palette, tokens, use cases, code export |
| Variants | `/variants` | Compare structural variants of a component |
| Variant detail | `/variants?variant=<variant-id>&scope=<web\|app>` | Open a specific rendered variant |
| Interactions | `/interactions` | Compare motion and gesture patterns |
| Interaction detail | `/interactions?interaction=<interaction-id>&scope=<web\|app>` | Trigger, behavior, timing, cancellation, accessibility |
| States | `/states` | Default, hover, focus, loading, error, empty and other states |
| Page patterns | `/patterns` | Login, list, detail, settings, onboarding and more |
| Pattern detail | `/patterns?pattern=<pattern-id>&scope=<web\|app>` | Page skeleton, component checklist, states |
| Guidelines | `/guidelines` | Platform, keyboard, touch, motion and implementation boundaries |

Use `scope=web` or `scope=app` when a collection supports it. Component detail pages already contain their own platform information.

## Ready-to-use examples

### Mobile app

- Onboarding flow: `https://theemou.github.io/UI-Muse/patterns?pattern=onboarding&scope=app`
- Bottom tab bar component: `https://theemou.github.io/UI-Muse/component/bottomtabbar`
- Floating capsule tab bar: `https://theemou.github.io/UI-Muse/variants?variant=tabbar-capsule&scope=app`
- Action sheet: `https://theemou.github.io/UI-Muse/component/actionsheet`
- Multi-detent bottom sheet: `https://theemou.github.io/UI-Muse/variants?variant=sheet-detents&scope=app`
- Swipe actions: `https://theemou.github.io/UI-Muse/interactions?interaction=swipe-to-action&scope=app`
- Settings page: `https://theemou.github.io/UI-Muse/patterns?pattern=settings&scope=app`

### Web page or form

- Form component: `https://theemou.github.io/UI-Muse/component/form`
- Full form page: `https://theemou.github.io/UI-Muse/component/formpage`
- Input component: `https://theemou.github.io/UI-Muse/component/input`
- Floating-label input: `https://theemou.github.io/UI-Muse/variants?variant=input-floating-label&scope=web`
- Two-column form: `https://theemou.github.io/UI-Muse/variants?variant=form-two-column&scope=web`
- Async state transition: `https://theemou.github.io/UI-Muse/interactions?interaction=async-state-transition&scope=web`
- Focus trap and restore: `https://theemou.github.io/UI-Muse/interactions?interaction=focus-trap-restore&scope=web`
- State matrix: `https://theemou.github.io/UI-Muse/states`
- Login page pattern: `https://theemou.github.io/UI-Muse/patterns?pattern=login&scope=web`

### Style selection

- All styles: `https://theemou.github.io/UI-Muse/styles`
- Business: `https://theemou.github.io/UI-Muse/styles/business`
- Minimal: `https://theemou.github.io/UI-Muse/styles/minimal`
- Glassmorphism: `https://theemou.github.io/UI-Muse/styles/glass`
- Apple HIG: `https://theemou.github.io/UI-Muse/styles/apple`
- Playful Pop: `https://theemou.github.io/UI-Muse/styles/playful`
- High Contrast: `https://theemou.github.io/UI-Muse/styles/high-contrast`

### Component enrichment

- Card component: `https://theemou.github.io/UI-Muse/component/card`
- Bento card grid: `https://theemou.github.io/UI-Muse/variants?variant=card-bento&scope=web`
- Media overlay card: `https://theemou.github.io/UI-Muse/variants?variant=card-media-overlay&scope=web`
- Split button: `https://theemou.github.io/UI-Muse/variants?variant=button-split&scope=web`
- Confirmation dialog: `https://theemou.github.io/UI-Muse/variants?variant=modal-confirm&scope=web`
- Skeleton: `https://theemou.github.io/UI-Muse/component/skeleton`
- Empty-state recovery action: `https://theemou.github.io/UI-Muse/variants?variant=empty-recovery-action&scope=web`
- Undo snackbar: `https://theemou.github.io/UI-Muse/interactions?interaction=undo-snackbar&scope=web`

## Discovery fallback

When the exact ID is not in this map, search the relevant collection instead of guessing:

- Components: `https://theemou.github.io/UI-Muse/components?q=<encoded-term>`
- Variants: `https://theemou.github.io/UI-Muse/variants?component=<component-id>`
- Interactions: `https://theemou.github.io/UI-Muse/interactions?scope=<web\|app>`
- Patterns: `https://theemou.github.io/UI-Muse/patterns?scope=<web\|app>`

After finding the item in the UI, copy its direct URL before recommending it.
