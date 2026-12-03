---
name: ui-muse-design
description: This skill should be used for frontend design work involving mobile apps, web pages or forms, design style selection, component enrichment, variants, options, interactions, states, and page patterns. It includes a self-contained catalog synchronized with the UI Muse project, guides requirement clarification through conversation, and provides direct example URLs without requiring the agent to browse the website.
agent_created: true
---

# UI Muse Design

Use the bundled UI Muse catalog as the source of truth for frontend design recommendations. Turn a vague request into a confirmed design direction, then give the user direct links to the corresponding rendered examples.

Read `references/catalog.md` first. It contains the synchronized inventory, Chinese/English names, selection hints, constraints, and ready-to-use URLs for components, styles, variants, options, interactions, states, page patterns, and guidelines. Recommend only from this catalog. Do not browse or fetch the UI Muse website before answering. Use `references/site-map.md` only for route rules or collection-level fallback links. Keep the site base exact: `https://theemou.github.io/UI-Muse/`.

## Core workflow

1. Identify the design intent and list only the decisions that are still missing.
2. Clarify through conversation before producing a large solution. Ask the highest-impact questions first, preferably 2–4 per turn. Do not interrogate; offer sensible defaults when the user wants to move quickly.
3. Restate the brief in a compact checklist: platform, target user, core task, surface, visual direction, constraints, and acceptance criteria.
4. Search `references/catalog.md` for the relevant component, style, variant, option, interaction, state, pattern, or guideline. Use the ready-to-use URL exactly as written.
5. Compare 2–3 credible options from the catalog. Explain what the user will see in each example, such as hierarchy, density, radius, navigation, states, or motion, using the catalog descriptions rather than claiming a live inspection.
6. Recommend one primary direction and one alternative. Attach the catalog's direct URL to every recommendation so the user can click through to the example.
7. Confirm the decision in writing. If implementation follows, translate the decision into tokens, components, states, interactions, and accessibility requirements instead of copying an example blindly.

Never invent content IDs or URLs. If the catalog has no exact match, use a collection URL from `references/site-map.md` and state that the specific example is not in the current catalog. Do not make website access a prerequisite for answering.

## Clarification playbooks

### Mobile app request

When the user says they want to build a mobile app, establish:

- Target platform: iOS, Android, or both.
- Target user and the main job the app helps them complete.
- Core flow and primary navigation pattern.
- Information density and whether the app is content-led, task-led, or commerce-led.
- Brand personality, must-avoid styles, and accessibility or performance constraints.

Then compare a page pattern, a navigation component, 1–2 shape variants, and only the interactions that serve the core flow.

### New web page or form

When the user wants to add a web page or form, establish:

- Page purpose and primary conversion or completion action.
- Expected fields, field types, validation rules, and error recovery.
- Desktop/mobile priority and acceptable layout density.
- Existing design system, framework, brand tokens, or code constraints.
- Loading, empty, success, and error states that must be designed.

Compare a relevant page pattern or `FormPage`, the needed field components, and the states or async feedback that prevent a brittle form.

### Design style recommendation

When the user asks which style fits their audience, establish:

- Audience expectations and the emotion the product should convey.
- Three brand adjectives and three qualities to avoid.
- Platform, content density, and whether long-form reading or dense data work is involved.
- Contrast, dark-mode, localization, and motion requirements.

Compare no more than three styles. Explain why each fits or conflicts with the brief, then link directly to the style detail pages.

### Component enrichment

When the user says a component feels plain, establish:

- Component and platform.
- Current style and what specifically feels flat: hierarchy, shape, feedback, density, or personality.
- Whether the component is decorative, informational, or task-critical.
- Constraints such as design-system consistency, accessibility, and implementation cost.

Read the component entry, its variants, options, relevant states, and 1–2 interactions from `references/catalog.md`. Prefer the smallest change that solves the stated problem; avoid adding motion or decoration without a user benefit.

## Reference selection rules

- Prefer the exact component, style, variant, option, interaction, state, pattern, or guideline URL already present in the catalog.
- Use a filtered collection link only when the exact item is unknown or when comparison is the goal.
- Pair every visual reference with a reason and a tradeoff.
- Keep the number of links proportional to the decision: one primary link, one alternative, and optional supporting links.
- Respect platform boundaries. Do not recommend mobile-only gestures for desktop-only workflows or dense desktop tables for narrow mobile screens.
- Include state and accessibility references when the design involves forms, destructive actions, async work, keyboard use, or motion.

## Response shape

Use the user's language. Unless the user asks for a different format, finish with:

- `设计 brief`：platform, audience, task, surface, constraints.
- `推荐方向`：one primary direction with its direct UI Muse URL and rationale.
- `对比项`：one alternative with its direct URL and the main tradeoff.
- `待确认`：only unresolved decisions; omit this section when the brief is complete.
- `下一步`：the smallest useful action, such as choosing a direction, opening the wizard, or implementing the selected components.
