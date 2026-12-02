/**
 * 可选项文案的英文覆盖：summary / features / promptLine。
 * 缺省回落中文，允许逐步补齐。
 */
export interface OptionTextEn {
  summary?: string
  features?: string[]
  promptLine?: string
}

export const optionsEn: Record<string, OptionTextEn> = {
  'tabbar-auto-hide': {
    summary: 'The bar tucks away on scroll down and returns on scroll up — works on top of docked, capsule or raised shapes.',
    features: ['Hides on scroll down', 'Returns on scroll up', 'Keeps selection'],
    promptLine:
      'Support hide-on-scroll for the tab bar: hide when scrolling down, restore on scroll up or after 300ms idle, 220ms transition, without changing the bar shape or the selected item.',
  },
  'tabbar-icon-only': {
    summary: 'Drop the labels and keep icons only, with a dot for the selected item — stacks on any of the three shapes.',
    features: ['Icons only', 'Selection dot', 'Needs aria-label'],
    promptLine:
      'Use icons only in the tab bar: no text labels, selected item uses a filled icon plus a 2px dot, and every icon carries an aria-label.',
  },
  'navbar-immersive': {
    summary: 'Transparent over the hero image, gaining a background once past the first screen — stacks on standard or large-title layouts.',
    features: ['Transparent over hero', 'Background on scroll', 'Auto light/dark icons'],
    promptLine:
      'Start the nav bar transparent over the hero; after 88px of scroll fade in the background and divider over 200ms, and flip status-bar icons with the underlying color.',
  },
  'actionsheet-single': {
    summary: 'A checkmark per row; picking one applies and closes immediately — for single-value choices.',
    features: ['Single check', 'Applies on tap', 'No confirm button'],
    promptLine:
      'Use the action sheet as a single selector: show a check on each row, apply and close on tap, and omit the confirm button.',
  },
  'card-expandable': {
    summary: 'Collapsed to a summary by default; tapping expands details inside the card without navigation or a sheet.',
    features: ['Summary by default', 'Expands in place', 'One open at a time'],
    promptLine:
      'Support in-card expansion: show a summary by default, expand on tapping the title area with a 260ms height animation, and keep only one card open per list.',
  },
  'list-grouped': {
    summary: 'Group by type or initial with sticky headers, so long lists keep their bearings.',
    features: ['Group headers', 'Sticky on scroll', 'Alphabet index'],
    promptLine:
      'Support grouped lists: 32px group headers stick while scrolling, an alphabet index sits on the right, and tapping it jumps to that group.',
  },
  'tabs-scrollable': {
    summary: 'Scroll horizontally when tabs exceed one screen; the selected tab scrolls into view without changing tab styling.',
    features: ['Variable widths', 'Edge fades', 'Auto-centre'],
    promptLine:
      'Support horizontally scrollable tabs: variable widths, fading edges, and the selected tab scrolls into view after switching; hide the scrollbar.',
  },
  'table-expandable': {
    summary: 'Expand details inside the row instead of navigating away — works with any table shape.',
    features: ['Expand arrow', 'Full-width panel', 'One row at a time'],
    promptLine:
      'Support expandable rows: a leading expand arrow, a panel spanning the full row, only one row open at a time, and scroll into view on expand.',
  },
  'table-sticky-column': {
    summary: 'Pin the first column while the rest scrolls, so wide tables keep their row context.',
    features: ['Sticky first column', 'Sticky header', 'Edge shadow'],
    promptLine:
      'Pin the first column: keep it and the header sticky on horizontal scroll, add a layered shadow at the edges, and allow column resizing.',
  },
  'table-compact': {
    summary: 'Rows at 36px and 12px type — roughly 40% more rows per screen.',
    features: ['36px rows', '12px type', 'High density'],
    promptLine:
      'Use compact density: 36px row height, 12px type, 8px cell padding, with sort and filter controls matching that density.',
  },
  'table-zebra': {
    summary: 'Alternating row backgrounds so long tables stay readable across the line.',
    features: ['Alternating rows', 'Row hover', 'Selection wins'],
    promptLine:
      'Use zebra rows: a 3% neutral tint on even rows, full-row highlight on hover that overrides the stripe, and selection taking highest priority.',
  },
  'select-multi': {
    summary: 'Selected values stack as removable tags inside the field — for a bounded 3–8 multi-select.',
    features: ['Tag chips', 'Remove one', 'Clear all'],
    promptLine:
      'Support multi-select with tag chips: selected values stack inside the field, each removable, with a clear-all action, wrapping when needed.',
  },
  'select-async-search': {
    summary: 'Type to fetch candidates asynchronously instead of expanding every option up front.',
    features: ['Search as you type', 'No duplicate requests', 'Empty-state escape'],
    promptLine:
      'Support async search in the select: debounce 250ms, never fire duplicate requests while loading, and offer a clear-keyword action when there are no results.',
  },
  'datepicker-presets': {
    summary: 'Today / last 7 days / last 30 days sit above the calendar for a quick pick before fine-tuning.',
    features: ['Pinned presets', 'Applies and closes', 'Custom still available'],
    promptLine:
      'Offer preset ranges above the calendar — today, yesterday, last 7 days, last 30 days; apply and close on click, and expand the calendar for custom ranges.',
  },
  'switch-labeled': {
    summary: '“On / off” written inside the track, lowering the cost of first use.',
    features: ['Text in track', '120ms ease', 'Neutral off state'],
    promptLine: 'Show on/off text inside the switch track, with a 120ms ease on toggle and a neutral grey track when off.',
  },
  'modal-stacked': {
    summary: 'A new modal stacks above the previous one and narrows it; closing returns to the original context.',
    features: ['Layered depth', 'Close top only', 'Focus restored'],
    promptLine:
      'Support stacked modals: keep the parent while a child opens (8px back, 0.96 scale), close only the top layer on scrim click, and restore focus to the parent on close.',
  },
  'message-stack': {
    summary: 'Toasts stack vertically, newest at the bottom, dropping the oldest after three.',
    features: ['Max 3', 'Hover pauses', 'Fade at the top'],
    promptLine:
      'Support stacked toasts: at most 3, 8px apart, new ones enter from the bottom, hover pauses the timer, and overflow fades out at the top.',
  },
  'form-inline-validation': {
    summary: 'Validation sits under the field and reacts on blur or fix, not only on submit.',
    features: ['Under-field hints', 'Blur validation', 'Focus first error'],
    promptLine:
      'Validate inline: show an error on first blur, clear it as soon as the value is fixed, and focus the first invalid field on submit; errors render under the field.',
  },
  'form-autosave': {
    summary: 'Save a draft after typing stops, replacing an explicit submit with a light status.',
    features: ['800ms debounce', 'Saved timestamp', 'Retry on failure'],
    promptLine:
      'Autosave the draft 800ms after typing stops, show “Saved · time” at the top, and keep content with a manual retry when saving fails.',
  },
  'breadcrumb-collapsed': {
    summary: 'Collapse middle levels into an ellipsis when the trail gets deep, keeping the ends.',
    features: ['First + ellipsis + last', 'Expandable', 'Current highlighted'],
    promptLine:
      'Collapse the breadcrumb beyond 4 levels into an ellipsis between the first and last items; expanding reveals all levels and stops collapsing; keep the current page highlighted.',
  },
  'notification-grouped': {
    summary: 'Consecutive notifications from one source merge into a summary that expands to the details.',
    features: ['Source + count', 'Collapsed by default', 'Per-item read state'],
    promptLine:
      'Group notifications from the same source: show source and count, collapsed by default, expanding to per-item read states.',
  },
  'input-clearable': {
    summary: 'A clear button appears when there is a value; clearing keeps focus and the button disappears when empty.',
    features: ['Only with value', 'Keeps focus', 'Labelled for a11y'],
    promptLine:
      'Show a clear button when the field has a value: clearing keeps focus, the button hides when empty, and its aria-label is “Clear”.',
  },
  'input-counter': {
    summary: 'Character count with the limit in the corner, turning to the accent color near the cap.',
    features: ['Used / limit', 'Warning near limit', 'Blocks overflow'],
    promptLine:
      'Show a character counter (e.g. 36/100) in the field corner, switch to the accent color near the limit, and block input beyond it with a hint.',
  },
  'input-password-toggle': {
    summary: 'Show / hide toggle on password fields that preserves the caret position.',
    features: ['Show / hide', 'Keeps caret', 'Stateful aria-label'],
    promptLine:
      'Provide a show/hide toggle on password fields: keep the caret position and value on toggle, and change the aria-label with the state.',
  },
  'select-clearable': {
    summary: 'A clear affordance on hover, clearing the value without opening the dropdown.',
    features: ['Only with value', 'No dropdown', 'Fires change'],
    promptLine: 'Show a clear button when the select has a value; clicking clears it and fires change without opening the dropdown.',
  },
  'select-grouped': {
    summary: 'Options organized under sticky group headings that keyboard navigation can cross.',
    features: ['Group headings', 'Sticky headings', 'Keyboard across groups'],
    promptLine:
      'Group dropdown options: sticky group headings, scrolling within groups, arrow keys moving across groups, and headings not selectable.',
  },
  'table-sortable': {
    summary: 'Three-state header sorting (asc / desc / off) that preserves paging and filters.',
    features: ['Three states', 'Arrow indicator', 'Keeps paging'],
    promptLine:
      'Support column sorting: cycle asc / desc / off on header click, show an arrow for the current direction, and keep paging and filters applied.',
  },
  'table-filterable': {
    summary: 'Filter entry per header, with active conditions shown as removable chips.',
    features: ['Header entry', 'Chips for conditions', 'Remove one'],
    promptLine:
      'Support column filters: a header entry opens a multi-select or search panel, active conditions show as chips in the toolbar and can be removed individually.',
  },
  'table-selectable': {
    summary: 'Checkbox column with select-all and indeterminate states for batch actions.',
    features: ['Checkbox column', 'Select all / mixed', 'Batch actions'],
    promptLine:
      'Support row selection: a leading checkbox column, a header checkbox with indeterminate state, and a toolbar showing the count with batch actions and clear.',
  },
  'tabs-badge': {
    summary: 'Red dot or count at the top-right of a tab, capped at 99+.',
    features: ['Dot or number', '99+ cap', 'Kept when selected'],
    promptLine: 'Support tab badges: show unread as a dot or count at the top-right of the label, cap at 99+, keep it visible when selected.',
  },
  'tabbar-badge': {
    summary: 'Unread badges on tab bar icons, capped at 99+.',
    features: ['Dot or number', '99+ cap', 'Kept when selected'],
    promptLine: 'Support badges on tab bar icons: unread as a dot or count at the icon’s top-right, capped at 99+, kept when selected.',
  },
  'upload-multi': {
    summary: 'Pick several files at once with per-file progress and retry.',
    features: ['Multiple files', 'Per-file progress', 'Retry one'],
    promptLine:
      'Support multiple files: select several at once, show progress per file with retry and remove per item, plus cancel-all.',
  },
  'navbar-back-gesture': {
    summary: 'Swipe from the left edge to go back, tracking the finger like the native gesture.',
    features: ['20px edge', 'Finger-tracking', 'Matches button'],
    promptLine:
      'Support back swipe: a right swipe starting within 20px of the left edge goes back with a finger-tracking animation, matching the back button.',
  },
}
