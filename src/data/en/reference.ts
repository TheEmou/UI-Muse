/**
 * 交互模式 / 页面范式 / 状态 / 指南的英文覆盖。
 * 只覆盖内容层文字；名称走 labels 的 nameEn，分类与严重级别走 categoryLabels。
 */

export interface InteractionTextEn {
  trigger?: string
  behavior?: string
  params?: string
  bestFor?: string[]
  avoid?: string
  cancellation?: string
  keyboardAlternative?: string
  reducedMotion?: string
}

export const interactionsEn: Record<string, InteractionTextEn> = {
  'scroll-away-nav': {
    trigger: 'Content scrolls down more than 24px',
    behavior: 'The floating tab bar tucks away downward; any upward scroll brings it back immediately',
    params: '220ms / cubic-bezier(.22,1,.36,1) / translateY(120%)',
    bestFor: ['Immersive browsing (feeds, video, product lists)', 'Screens where vertical space is scarce'],
    avoid: 'Do not hide navigation on a form-first screen, and never leave users locked on the page',
    cancellation: 'Restore on scroll up, nav focus or route change; clear scroll listeners on unmount',
    keyboardAlternative: 'Tab reaches the nav; PageUp/PageDown and Space scroll; items stay activatable',
    reducedMotion: 'Drop the translate and fade; switch visibility once the scroll threshold passes',
  },
  'pull-to-refresh': {
    trigger: 'Pulling more than 64px while already at the top of a list',
    behavior: 'An indicator appears and the copy changes to "release to refresh"; releasing starts loading, then springs back',
    params: '64px release threshold / 300ms spring / 600ms minimum load',
    bestFor: ['Time-sensitive lists (messages, orders, quotes)'],
    avoid: 'Static forms and detail pages, where the gesture only causes accidental triggers',
    cancellation: 'Snap back below the threshold or when the gesture becomes a scroll; abort in-flight requests on leave',
    keyboardAlternative: 'Offer a visible refresh button, operable with Enter/Space; Ctrl/Cmd+R also works on web',
    reducedMotion: 'Drop the follow and spring; report state with loading and done copy instead',
  },
  'swipe-to-action': {
    trigger: 'Swiping a single row left more than 32px',
    behavior: 'The row shifts left and reveals delete / more buttons on the right; short swipes spring back',
    params: '32px snap threshold / 72px buttons / 200ms spring',
    bestFor: ['High-frequency list management: messages, to-dos, favourites'],
    avoid: 'Mixing left-swipe and right-swipe actions in one list — users will not remember them',
    cancellation: 'Spring back on reverse swipe, row tap or gesture interrupt; keep a confirm before delete',
    keyboardAlternative: 'Expose a per-row more button; arrow keys enter actions, Enter confirms, Esc collapses',
    reducedMotion: 'Drop follow movement; expand the actions immediately with a clear focus ring',
  },
  'long-press-menu': {
    trigger: 'Holding an element for more than 400ms',
    behavior: 'A haptic tick, then an action menu; the element scales slightly and gains a shadow',
    params: '400ms trigger / 1.04 scale / 120ms menu fade',
    bestFor: ['Secondary row actions, saving images, quick preview'],
    avoid: 'Hiding the only entry point behind a long press — most users will never find it',
    cancellation: 'Cancel on early release, leaving the element or starting a scroll; close on outside click or Esc',
    keyboardAlternative: 'Focus the element and press Shift+F10 or the ContextMenu key; arrows and Esc work inside',
    reducedMotion: 'Drop the scale and ripple; show the menu directly with focus management intact',
  },
  'drag-sheet': {
    trigger: 'Dragging the handle up or down',
    behavior: 'The sheet follows the finger and snaps to the nearest stop (25% / 60% / 100%)',
    params: 'Stops 25/60/100 / 260ms snap / 0.92 damping',
    bestFor: ['Multi-level content: product options, comments, map details'],
    avoid: 'Putting a long scrolling list inside, where two scroll gestures fight each other',
    cancellation: 'Drag past the close zone, tap the scrim or press Esc; interrupts return to the nearest stop',
    keyboardAlternative: 'Provide expand / collapse buttons; Tab browses content, Esc closes and restores focus',
    reducedMotion: 'Drop follow and snap animation; switch stops instantly',
  },
  'sticky-header': {
    trigger: 'The header scrolls to the top of its container',
    behavior: 'The header pins to the top with a shadow for hierarchy; the first column stays pinned on horizontal scroll',
    params: 'top: 64px / shadow rgba(16,24,40,.08) / z-index 10',
    bestFor: ['Data tables', 'Group headers in long lists'],
    avoid: 'Layering it under an existing sticky nav — together they eat too much of the first screen',
    cancellation: 'Unpin when the header leaves the container or the route changes; reset column pinning with scroll',
    keyboardAlternative: 'Keep native scrolling and header filters; Tab reaches actions, PageUp/PageDown move screens',
    reducedMotion: 'Keep the pinned position; remove the shadow transition and keep the table hierarchy unchanged',
  },
  'stagger-reveal': {
    trigger: 'A list enters the viewport / data finishes loading',
    behavior: 'Items fade and lift in at 40ms intervals instead of the whole block flashing at once',
    params: '40ms interval / 320ms per item / translateY(8px) / ease-out',
    bestFor: ['Card grids', 'First-screen content', 'Empty-state switches'],
    avoid: 'Do not stagger everything beyond 12 items — only the visible first screen',
    cancellation: 'Skip pending animations when items leave the viewport, the list updates or the page switches',
    keyboardAlternative: 'Animation never blocks Tab; focus follows the original DOM order',
    reducedMotion: 'Drop the stagger and translate; show every item immediately',
  },
  'infinite-scroll': {
    trigger: 'Scrolling within 200px of the bottom',
    behavior: 'A loading row appears at the bottom and data appends; "no more" shows once exhausted',
    params: '200px preload / loading copy / retry on failure',
    bestFor: ['Feeds', 'Search results', 'Activity lists'],
    avoid: 'Use a pager instead when users must return to an exact position, as in admin tables',
    cancellation: 'Stop on leave, filter change or failure; never fire twice before a response returns',
    keyboardAlternative: 'Keep a load-more button and pager entry; failures are retryable via Tab',
    reducedMotion: 'Keep auto-loading; drop scroll smoothing and row animation for text progress',
  },
  'optimistic-feedback': {
    trigger: 'Tapping a reversible action such as like, favourite or follow',
    behavior: 'The UI updates at once with a light toast; a failed request rolls back and explains why',
    params: '0ms local update / 1.5s toast / rollback with error on failure',
    bestFor: ['High-frequency, low-risk actions: likes, favourites, follows'],
    avoid: 'Payments and deletes — irreversible actions must wait for the server',
    cancellation: 'Roll back and explain on failure; undo works inside the window and Esc closes the toast',
    keyboardAlternative: 'The trigger accepts Enter/Space; the undo button is tabbable and activatable',
    reducedMotion: 'Keep the instant state and rollback; drop the slide-in and scale',
  },
  'double-tap-like': {
    trigger: 'Two taps within 300ms inside the content area',
    behavior: 'A heart pops at the tap point and fades, while the like state lights up',
    params: '300ms window / 420ms pop / scale 0.4→1.2→1',
    bestFor: ['Image feeds and short video, where consumption is the point'],
    avoid: 'Making double tap the only entry; always keep a visible like button',
    cancellation: 'Treat as a single tap beyond 300ms or after moving past the threshold; tap the like button again to undo',
    keyboardAlternative: 'The like button accepts Enter/Space and announces state via aria-pressed',
    reducedMotion: 'Drop the heart pop and scale; update the icon, count and state instantly',
  },
  'undo-snackbar': {
    trigger: 'Deleting, removing from a list, or completing a reversible action',
    behavior: 'A bottom toast states the result and offers undo; the change commits when the countdown ends',
    params: '6s default / 10s for long copy / one primary action / 80ms progress updates',
    bestFor: ['Single deletes, bulk removal, quick undo after light edits'],
    avoid: 'Payments and permission changes — never carry confirmation in a self-dismissing toast',
    cancellation: 'Ends when the countdown finishes or undo is used; a new toast must not swallow a pending undo',
    keyboardAlternative: 'Use role=status; the undo button is tabbable and activates with Enter/Space',
    reducedMotion: 'Keep the undo button and remaining time; drop slide-in, scale and progress animation',
  },
  'async-state-transition': {
    trigger: 'Submitting a form, saving content or starting an async request',
    behavior: 'Shows pending, then success or failure; input is preserved, duplicates merged and retry offered',
    params: '250ms debounce / 400ms minimum loading / 10s timeout / 2 retries',
    bestFor: ['Saving, uploading, signing in, and any operation whose result matters'],
    avoid: 'Instant local computation — do not invent a wait for it',
    cancellation: 'Abort stale requests on duplicate submit, leave or invalidation; keep the form on failure',
    keyboardAlternative: 'Submit accepts Enter/Space and reports aria-busy; focus retry after failure',
    reducedMotion: 'Switch states directly; use text and static indicators instead of spinners',
  },
  'skeleton-to-content': {
    trigger: 'First screen or a region starts loading',
    behavior: 'Same-size skeletons hold the layout, then cross-fade briefly so nothing jumps',
    params: 'Skeleton within ±2px / 180ms cross-fade / 300ms stable content',
    bestFor: ['Card feeds, product lists, detail first screens — predictable structures'],
    avoid: 'Small blocks whose structure changes often; a skeleton then misleads or flickers',
    cancellation: 'Switch to error on failure; cancel stale transitions and ignore late results',
    keyboardAlternative: 'Mark the container aria-busy; keep focus and offer a jump to the first result',
    reducedMotion: 'Drop the fade and translate; replace skeletons in place with matching content',
  },
  'focus-trap-restore': {
    trigger: 'Opening a modal, drawer or full-screen dialog',
    behavior: 'Tab cycles inside the layer and the background is inert; closing returns focus to the trigger',
    params: '180ms open / 120ms close / 0ms focus guard / inert background',
    bestFor: ['Modal flows that must be finished or dismissed', 'Safety confirmations'],
    avoid: 'Non-modal panels and sidebars usable in parallel — trapping focus blocks the main task',
    cancellation: 'Esc, close button or route change releases the trap and restores the previous element',
    keyboardAlternative: 'Focus the first action on open; Tab/Shift+Tab cycle, Esc closes, background inert',
    reducedMotion: 'Drop scrim and scale transitions; keep the trap and restore logic unchanged',
  },
  'swipe-back': {
    trigger: 'Swiping right from the left screen edge',
    behavior: 'The page follows the finger and reveals the previous one; past the threshold it returns, otherwise springs back',
    params: '24px edge zone / 80px or 0.5px/ms threshold / 220ms spring',
    bestFor: ['Detail pages, image viewers, deeply nested mobile pages'],
    avoid: 'Competing with carousels, drawers or game controls that already own the left edge',
    cancellation: 'Spring back on vertical scroll, a short swipe or a system-back conflict; multi-touch cancels',
    keyboardAlternative: 'Provide a visible back button; Alt+Left on web, with browser back intact',
    reducedMotion: 'Drop page follow; return once past the threshold with a text title for orientation',
  },
  'drag-reorder': {
    trigger: 'Holding a drag handle and moving the item',
    behavior: 'The item lifts, others make room; releasing commits the order and announces it to screen readers',
    params: '160ms hold / 4px lift / 8px per frame auto-scroll / 220ms drop',
    bestFor: ['Priority lists, section ordering, custom navigation, task boards'],
    avoid: 'Offering drag where order is fixed or rows contain complex controls',
    cancellation: 'Esc, pointercancel or dragging out restores the original order; invalid drops do not commit',
    keyboardAlternative: 'Focus the handle, Space to pick up, arrows to move, Space to drop, Esc to cancel',
    reducedMotion: 'Drop lift and move animation; order updates instantly with the announcement kept',
  },
  'command-palette-keyboard': {
    trigger: 'Ctrl/Cmd+K, or tapping the global search entry',
    behavior: 'A searchable command palette opens; arrows select, Enter runs, Esc closes and restores focus',
    params: '180ms open / 120ms search debounce / 8 results / 2px focus ring',
    bestFor: ['Power tools with frequent jumps, creation and cross-page commands'],
    avoid: 'Feature-light mobile pages — never replace primary navigation with a hidden shortcut',
    cancellation: 'Esc or the scrim closes and restores focus; stale navigations are dropped as results update',
    keyboardAlternative: 'Ctrl/Cmd+K opens, arrows select, Enter runs, Esc closes — fully screen-reader friendly',
    reducedMotion: 'Drop overlay scale and stagger; show results directly with full keyboard navigation',
  },
  'page-transition': {
    trigger: 'A route change, or browser back / forward',
    behavior: 'The old page lingers briefly, the new one fades and lifts in; scroll restores per route',
    params: '80ms old page / 240ms new page / 12px offset / 0ms scroll restore',
    bestFor: ['Pages with clear hierarchy that benefit from spatial continuity'],
    avoid: 'Masking unsaved forms or pending requests behind a transition',
    cancellation: 'Cancel stale animations on rapid navigation; commit only the final route; restore scroll and focus',
    keyboardAlternative: 'Links and buttons keep native activation; focus the page title and announce it on arrival',
    reducedMotion: 'Drop slide and cross-fade; swap route content instantly, keeping focus management',
  },
  'shared-element-transition': {
    trigger: 'Going from a list card into an image or content detail',
    behavior: 'The card image grows continuously into the hero, the title follows; back reverses it',
    params: '320ms geometry / 180ms scrim / 60ms stagger / 120ms fade fallback',
    bestFor: ['Image feeds, product cards, media lists into immersive detail'],
    avoid: 'Elements referenced in several places at once, or wildly different image ratios',
    cancellation: 'Cancel the morph on quick back, repeated open or off-screen source; fall back to a normal transition',
    keyboardAlternative: 'Cards open with Enter; focus the detail title; Esc or back returns to the card with focus',
    reducedMotion: 'Drop interpolation and scale; cut directly between source and detail',
  },
  'web-scroll-header': {
    trigger: 'Scrolling down more than 16px, or up any distance',
    behavior: 'The large title shrinks into compact navigation; down hides secondary info, up restores it',
    params: '16px direction threshold / 180ms collapse / 0.72 title scale / 4px top tolerance',
    bestFor: ['Docs, product detail, long articles and titled content sites'],
    avoid: 'Over-compressing when the first screen carries branding or the header holds complex filters',
    cancellation: 'Restore the full header at scroll top, input focus or route change; never hide key actions',
    keyboardAlternative: 'Nav buttons stay tabbable; PageUp/PageDown and Home/End keep native scrolling',
    reducedMotion: 'Drop title scaling and collapse animation; switch to compact instantly',
  },
  'keyboard-avoidance': {
    trigger: 'An input gains focus and the soft keyboard covers the current field',
    behavior: 'The viewport shrinks and content lifts so the field and submit stay above the keyboard',
    params: '120px trigger gap / 180ms shift / 12px safe area / 60fps recalculation',
    bestFor: ['Input-heavy mobile pages: login, chat, search, long forms'],
    avoid: 'Compressing the layout on screens without inputs or with a hardware keyboard',
    cancellation: 'Stop shifting on blur, keyboard dismissal or rotation; recompute viewport and safe area',
    keyboardAlternative: 'Tab moves fields, Enter finishes; hardware keyboards keep system defaults',
    reducedMotion: 'Drop the smooth shift for instant layout shrink; the current field stays visible',
  },
}

export interface PatternTextEn {
  summary?: string
  layout?: string
  bestFor?: string[]
  avoid?: string
}

export const patternsEn: Record<string, PatternTextEn> = {
  login: {
    summary: 'Built around one credential task, concentrating brand, form, consent and alternative sign-in.',
    layout: 'A single centred card; on web the brand and form can split, on app use a top back button with a single column and the primary button near the bottom.',
    bestFor: ['Account and password sign-in', 'Sign-up and first-time credential setup', 'Flows needing codes or third-party sign-in'],
    avoid: 'Do not stack marketing content on the login page, clear filled input after a failed submit, or bury the code behind extra hops.',
  },
  list: {
    summary: 'Filters, a data set and paging help users locate, compare and bulk-manage items of the same kind.',
    layout: 'Page title and primary action; then the query area, bulk action bar, table or card list, and finally paging with result counts.',
    bestFor: ['Order, user and content management', 'Data sets that need filtering and bulk work', 'Desktop tables and mobile card lists'],
    avoid: 'Do not let filters own the first screen, shrink a desktop table on mobile, or hide the selected count and bulk exits.',
  },
  detail: {
    summary: 'Organises overview, state, sectioned information and activity around one object so users can decide in context.',
    layout: 'An object header with title, state and primary action; the body uses descriptions, tabs or a timeline, with related content kept secondary.',
    bestFor: ['Order and ticket detail', 'Customer or project records', 'Object pages that must show change history'],
    avoid: 'Do not write detail as a flat long form, crowd the primary action with danger buttons, or detach the state tag from the title.',
  },
  settings: {
    summary: 'Groups preferences, account and security configuration by task so every effect is clear and saved safely.',
    layout: 'Web uses left grouped navigation with setting cards on the right; app uses grouped rows with explicit save state or instant-apply feedback.',
    bestFor: ['Notification and appearance preferences', 'Account, security and privacy settings', 'Workspace or device configuration'],
    avoid: 'Do not mix low-frequency danger actions with frequent preferences, use vague switch labels, or omit a save affordance.',
  },
  approval: {
    summary: 'Lets the approver grasp the request, current node and history quickly, then approve, return or ask for more.',
    layout: 'Top area highlights requester, item and pending state; the body shows a summary, progress steps and approval timeline, with decisions pinned at the bottom.',
    bestFor: ['Leave, purchase and expense approvals', 'Content publishing review', 'Auditable enterprise workflows'],
    avoid: 'Do not give approve and reject equal weight, auto-submit before irreversible effects are confirmed, or lose historical comments.',
  },
  'search-results': {
    summary: 'Keeps the query in context and uses filters, sorting and snippets to narrow a large hit set.',
    layout: 'An editable search field on top; result count, filter chips and sorting below it; results in the body, with paging at the bottom or top.',
    bestFor: ['Site-wide search', 'Product, doc or help-centre search', 'Multi-facet query results'],
    avoid: 'Do not keep showing stale results without a hint, replace a load failure with an empty state, or prevent clearing filters one by one.',
  },
  'notification-center': {
    summary: 'Aggregates system and business notifications, using importance and read state to surface what needs action.',
    layout: 'Header with mark-all-read and category tabs; notifications grouped by time or type, each row showing source, summary, time and unread mark.',
    bestFor: ['Order and system messages', 'Collaboration to-dos and mentions', 'Feeds needing bulk read and detail jumps'],
    avoid: 'Do not mix promo notices with security alerts, rely on a red dot alone, or make mark-all-read irreversible without confirmation.',
  },
  onboarding: {
    summary: 'A few steps explain the core value and collect essential preferences so users reach a first success quickly.',
    layout: 'Dismissible progress on top; one illustration or demo with a short title and copy in the body; back, skip and continue at the bottom.',
    bestFor: ['First launch and post-sign-up guidance', 'Explaining value before a permission request', 'Three to five preference steps'],
    avoid: 'Do not request too many permissions at once, block usage with an unskippable tour, or disable continue without explanation.',
  },
  'permission-error': {
    summary: 'Explains why access was denied, separating signed-out, no-permission and missing-resource cases with a clear recovery.',
    layout: 'A status code, short reason and primary recovery at the centre or top; secondary entries below, keeping back and contact-admin paths.',
    bestFor: ['Signed out or expired session', 'Insufficient role permission', 'Dead links or missing resources'],
    avoid: 'Do not label every anomaly 404, expose sensitive resource details, or loop users through the same dead primary button.',
  },
}

export interface StateTextEn {
  description?: string
  feedback?: string
  accessibility?: string
  avoid?: string
}

export const statesEn: Record<string, StateTextEn> = {
  default: {
    description: 'The stable form when nothing has been done and nothing is pending — the baseline every other state is read against.',
    feedback: 'Clear boundaries, labels and hierarchy say what can be done; add no decorative motion.',
    accessibility: 'Keep native semantics and visible labels; give icon-only meanings an accessible name; text contrast at least WCAG AA.',
    avoid: 'Do not hide loading, error or unavailable information in the default state, or pass it off as disabled.',
  },
  hover: {
    description: 'A preview state while the pointer is over an interactive element, hinting that it is clickable or reveals more.',
    feedback: 'Background, border or a slight shadow signals interactivity; keep the change local and the layout still.',
    accessibility: 'Hover is only an enhancement; keyboard focus and touch must offer equivalent feedback.',
    avoid: 'Do not rely on hover to reveal actions on mobile, or move and resize elements heavily on hover.',
  },
  focus: {
    description: 'The state when an element receives focus via Tab, script or input, marking where the next action lands.',
    feedback: 'Show a continuous, clearly separated focus ring; inputs also show a focus border rather than only a text colour change.',
    accessibility: 'Focus order matches visual and reading order and the ring is never clipped; use :focus-visible to keep keyboard cues.',
    avoid: 'Do not remove outline without a replacement, or draw a ring that looks like a disabled border.',
  },
  pressed: {
    description: 'The momentary state between press and release, confirming the action was received.',
    feedback: 'A slight scale, darker background or ripple gives instant response and restores on release; long press needs its own progress.',
    accessibility: 'Enter and Space trigger the equivalent state; press feedback never replaces the result or blocks assistive reading.',
    avoid: 'Do not change layout or label on press, or make long press the only path to a critical action like delete.',
  },
  disabled: {
    description: 'The control cannot be used right now, but the interface still has to explain why so it does not look broken.',
    feedback: 'Lower emphasis and block interaction, and state the missing condition or permission in text near the field or action.',
    accessibility: 'Disabled controls leave the tab order; prefer a focusable read-only explanation or aria-describedby.',
    avoid: 'Do not hide validation failures behind disabled, or leave the only primary action disabled with no recovery.',
  },
  loading: {
    description: 'The system is fetching data or running an operation; users need to know the request landed and what to expect.',
    feedback: 'Keep the existing layout and show skeletons or local indicators; name what is loading and offer retry on failure.',
    accessibility: 'Mark dynamic regions aria-busy and announce key results in a polite live region; long waits need cancel or progress.',
    avoid: 'Do not replace local loading with a full-screen mask, or run several competing spinners with no end.',
  },
  error: {
    description: 'An operation failed, data is abnormal or input is invalid; point at the location, cause and a workable recovery.',
    feedback: 'Show specific copy and an icon near the problem, keep what the user typed, and offer retry, edit or back.',
    accessibility: 'Never rely on red alone; tie field errors with aria-invalid and aria-describedby, and focus the error summary on submit failure.',
    avoid: 'Do not show only "operation failed" or a toast nobody can locate, and never clear the whole form on error.',
  },
  empty: {
    description: 'There is nothing to show: a first visit, a filter with no hits, or content that was cleared.',
    feedback: 'Say why it is empty and offer the next step — create, clear filters, or view an example; keep illustration and copy brief.',
    accessibility: 'Convey the reason in readable text, not an image; the guidance action must be a real focusable control.',
    avoid: 'Do not disguise network or permission problems as empty, or stack several equally weighted primary buttons.',
  },
  selected: {
    description: 'The user has chosen among options, rows or navigation targets, and the current value or range must be unmistakable.',
    feedback: 'Use a check, tint or label to show the current value; bulk selection shows the count and available actions together.',
    accessibility: 'Expose aria-selected, aria-checked or native checked; state changes must be perceivable by screen readers.',
    avoid: 'Do not express selection with opacity alone, or reuse hover styling as the selected style.',
  },
}

export interface GuidelineTextEn {
  title?: string
  summary?: string
  recommendation?: string
}

export const guidelinesEn: Record<string, GuidelineTextEn> = {
  'aa-text-contrast': {
    title: 'Text and control labels meet AA contrast',
    summary: 'Low-contrast grey text, pale borders and disabled styling make key information vanish in glare or for low vision.',
    recommendation: 'Body text at least 4.5:1, large text 3:1; control boundaries and focus cues near 3:1 — verify against real backgrounds, not the palette.',
  },
  'visible-keyboard-focus': {
    title: 'Keyboard focus is always clearly visible',
    summary: 'Removing outline, clipping the ring with overflow, or matching the border colour all lose keyboard users their position.',
    recommendation: 'Give every interactive element a high-contrast ring and enhance it with :focus-visible; move focus into overlays and restore it on close.',
  },
  'touch-target-size': {
    title: 'Touch targets are large enough and spaced',
    summary: 'Tiny icon buttons and tightly packed choices cause mis-taps and make motor-impaired use harder.',
    recommendation: 'Target at least 44×44pt on iOS, 48×48dp on Android; the glyph may be smaller as long as the hit area and gaps grow.',
  },
  'announce-async-status': {
    title: 'Async state changes reach assistive tech',
    summary: 'When loading, success or errors only appear visually, screen-reader users may never learn the task finished.',
    recommendation: 'Set aria-busy on loading regions, announce results in a polite live region, and tie errors to fields with aria-describedby.',
  },
  'field-level-errors': {
    title: 'Form errors point at the field and keep input',
    summary: 'A bare "submit failed" or a pile of errors at the top forces users to hunt and retype.',
    recommendation: 'Explain the cause and the fix beside the field, set aria-invalid, and on failure focus the summary or first bad field.',
  },
  'explain-disabled-actions': {
    title: 'Disabled actions explain themselves',
    summary: 'A grey button shows it cannot be pressed but not whether permission, saving or a precondition is missing.',
    recommendation: 'State the missing condition in short copy nearby and offer a way to resolve it; make the explanation focusable or machine-readable.',
  },
  'empty-is-not-error': {
    title: 'Separate empty data, load failure and no permission',
    summary: 'Showing the same blank or illustration for all three makes content look lost and blocks the right retry path.',
    recommendation: 'Empty offers create or clear filters, failure offers retry, no permission explains how to request access; keep codes and copy consistent.',
  },
  'confirm-destructive-actions': {
    title: 'Irreversible actions confirm, and default to safe',
    summary: 'Deletes, publishing and approvals that run instantly or focus confirm by default create unrecoverable business outcomes.',
    recommendation: 'State the impact, focus cancel or the safe option by default, require a second step for high risk, and show a verifiable result.',
  },
  'state-needs-multiple-cues': {
    title: 'State never relies on colour alone',
    summary: 'Red/green, shade or opacity as the only cue misleads colour-blind users and fast scanners alike.',
    recommendation: 'Pair colour with icons, text, checks or line style; show the current value for selection and the cause for errors, not just red.',
  },
  'preserve-layout-on-state-change': {
    title: 'State changes do not shift the layout',
    summary: 'Content expanding after load, longer button labels or error text pushing fields breaks visual tracking and causes mis-clicks.',
    recommendation: 'Reserve space for loading and error areas, fix primary action sizes, update in place, and transition continuously if layout must move.',
  },
  'no-hover-only-actions': {
    title: 'Never hide key actions behind hover on mobile',
    summary: 'Touch has no stable pointer, so menus, hints and secondary buttons that appear on hover become undiscoverable.',
    recommendation: 'Provide visible entries, discoverable long-press hints or action sheets on mobile; keep hover as a desktop enhancement only.',
  },
  'respect-safe-areas': {
    title: 'App bars avoid system safe areas',
    summary: 'Tab bars, floating buttons and keyboards hugging the screen edge can collide with the home indicator, notch or keyboard.',
    recommendation: 'Use safe-area-inset for fixed bar padding, keep inputs and primary actions visible when the keyboard opens, and test small and landscape screens.',
  },
  'platform-back-semantics': {
    title: 'Respect platform back and page hierarchy',
    summary: 'Browser back, Android system back and iOS edge swipe do not share the same expectations for overlays and temporary views.',
    recommendation: 'Close the top overlay or temporary view first, then exit the flow; never let back silently abandon an unfinished login or approval.',
  },
  'responsive-information-density': {
    title: 'Desktop density does not compress to mobile',
    summary: 'Wide tables, tight filters and hover tooltips assume a large screen and a pointer; shrinking them makes content unreadable and untappable.',
    recommendation: 'Keep tables and bulk actions on desktop; on mobile use card lists, drawer filters and bottom actions, reordering by priority instead of scaling.',
  },
  'respect-reduced-motion': {
    title: 'Provide a reduced-motion fallback',
    summary: 'Infinite loops, parallax and long-distance movement can cause discomfort and slow low-end devices further.',
    recommendation: 'Honour prefers-reduced-motion: drop unnecessary loops and parallax, substitute opacity or instant state, and never make motion the only cue.',
  },
}
