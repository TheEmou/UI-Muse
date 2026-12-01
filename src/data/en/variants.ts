/**
 * 形态变体文案的英文覆盖：summary / features / behaviors。
 * 缺省回落中文，允许逐步补齐。
 */
export interface VariantTextEn {
  summary?: string
  features?: string[]
  behaviors?: string[]
}

export const variantsEn: Record<string, VariantTextEn> = {
  'tabbar-standard': {
    summary: 'The most common top-level navigation: docked, full width, one 1px rule on top.',
    features: ['Full width', 'No shadow', 'Icon + label', 'Accent for the selected item'],
    behaviors: ['Always visible', 'Tap to switch top-level pages', 'Does not react to scroll'],
  },
  'tabbar-capsule': {
    summary: 'The bar lifts off the screen edge as a floating capsule over content — lighter and more modern.',
    features: ['16px side margins', '999px radius', 'Floating shadow', 'Translucent material'],
    behaviors: ['Content scrolls beneath it', 'Tap to switch pages', '44px touch targets'],
  },
  'tabbar-auto-hide': {
    summary: 'The capsule tucks away as you scroll down and returns when you scroll back up — the smallest footprint.',
    features: ['Floating capsule', 'Hides on scroll down', 'Returns on scroll up', '220ms transition'],
  },
  'tabbar-center-fab': {
    summary: 'A gap in the middle of the bar holds a raised circular action, keeping "create" always reachable.',
    features: ['56px raised centre button', 'Notched bar', 'Saturated accent'],
    behaviors: ['Opens the create flow', 'Other tabs switch as usual', 'Sits 12px above the bar'],
  },
  'tabbar-icon-only': {
    summary: 'Icons only, with a dot or fill for the selected item — for 4–5 entries whose icons are unambiguous.',
    features: ['Icons only', 'Dot or fill for selection', '48px height'],
    behaviors: ['Tap to switch', 'Selected icon fills and gains a dot', 'Needs aria-label without text'],
  },
  'navbar-standard': {
    summary: 'Fixed 44pt height: back on the left, centred title, actions on the right — the safest option.',
    features: ['44pt height', 'Centred title', 'Divider appears on scroll'],
    behaviors: ['Always visible', 'Gesture and button both go back'],
  },
  'navbar-large-title': {
    summary: 'A large title on the home screen that shrinks into a small sticky title as you scroll.',
    features: ['34pt large title', 'Collapses on scroll', 'Background becomes solid'],
    behaviors: ['Collapses to 17pt after 52px', 'Expands when pulled back to top'],
  },
  'navbar-immersive': {
    summary: 'A transparent bar over the hero image that only gains background and blur over content.',
    features: ['Transparent at first', 'White text with gradient scrim', 'Blur after scrolling'],
    behaviors: ['Turns solid after 120px', 'Status bar icons invert with the background'],
  },
  'navbar-search': {
    summary: 'The search field takes the title slot, making "find something" the only first-screen action.',
    features: ['44px rounded field', 'Back on the left', 'Scan / voice on the right'],
    behaviors: ['Opens a dedicated search page', 'Shows suggestions while typing', 'Keeps the keyword on results'],
  },
  'navbar-tabs': {
    summary: 'Title on the first row, channel tabs on the second; the block sticks and channels switch in place.',
    features: ['Two rows: title + channels', 'Sticky', 'Underline indicator'],
    behaviors: ['Whole block pins on scroll', 'Swipe sideways to switch', 'Content slides horizontally'],
  },
  'actionsheet-list': {
    summary: 'Three to six actions stacked vertically, with cancel in its own group — the most general form.',
    features: ['52pt rows', 'Destructive actions in red', 'Separate cancel'],
    behaviors: ['Tap the backdrop to close', 'Closes right after an action'],
  },
  'actionsheet-grid': {
    summary: 'Actions arranged in a 3–4 column icon grid, good for share and export options.',
    features: ['Icon + label', 'Four per row', 'No dividers'],
    behaviors: ['Runs and closes on tap', 'Can page sideways for more actions'],
  },
  'actionsheet-single': {
    summary: 'Uses the sheet for a single choice: tapping selects and closes — friendlier than a dropdown.',
    features: ['Check on the right', 'Six options or fewer', 'Cancel at the bottom'],
    behaviors: ['Selects and collapses on tap', 'Current value is pre-checked'],
  },
  'sheet-half': {
    summary: 'A bottom sheet parked at half height for options, filters and other secondary content.',
    features: ['50% height', '20px radius', 'Drag handle'],
    behaviors: ['Tap the scrim to close', 'Drag down 120px to close'],
  },
  'sheet-detents': {
    summary: 'Drags between 25% / 60% / 100% stops, letting height express the content level.',
    features: ['Three detents', 'Handle with momentum', 'Backdrop darkens with height'],
    behaviors: ['Snaps to the nearest detent', 'Backdrop goes full black at 100%'],
  },
  'sheet-full': {
    summary: 'Rises to 92% height, leaving a sliver on top — "still in context" and "big enough" at once.',
    features: ['92% height', 'Top gap can be dragged', 'Primary button at the bottom'],
    behaviors: ['Drag down or tap the gap to close', 'Content scrolls independently', 'Lifts above the keyboard'],
  },
  'card-floating': {
    summary: 'Shadow and a 12px radius lift the card off the background — for clickable information groups.',
    features: ['Elevation 2 shadow', '12px radius', 'No border'],
    behaviors: ['Shadow drops 2px on press', 'The whole card is clickable'],
  },
  'card-expandable': {
    summary: 'The card shows a summary and expands in place — no navigation, no overlay.',
    features: ['Two-line summary', 'Rotating chevron', '240ms height transition'],
    behaviors: ['Tap to expand or collapse', 'Scrolls the card into view after expanding'],
  },
  'card-media-overlay': {
    summary: 'Text sits on the image over a bottom gradient, fitting more content per screen.',
    features: ['Full-bleed image', '60% bottom gradient', 'White text, single-line title'],
    behaviors: ['Whole card clickable', '12px padding', 'Image scales slightly on hover'],
  },
  'card-horizontal': {
    summary: 'Cards run sideways with the next one peeking in, so vertical space is one row.',
    features: ['Snap scrolling', 'Next card shows 1/4', '68vw card width'],
    behaviors: ['Swipe with snapping', 'Tap to open', '"View all" appears at the end'],
  },
  'list-grouped': {
    summary: 'Groups by initial or type, with sticky group headers so long lists keep their bearings.',
    features: ['32px group headers', 'Sticky on scroll', 'Alphabet index on the right'],
    behaviors: ['Headers stick as you pass', 'Tap the index to jump'],
  },
  'tabs-scrollable': {
    summary: 'Tabs scroll horizontally when they exceed the screen, and the selected one scrolls into the middle.',
    features: ['Fluid tab widths', 'Fading edges', 'Selected tab centres'],
    behaviors: ['Swipe to browse', 'scrollIntoView on tap', 'Scrollbar hidden'],
  },
  'table-expandable': {
    summary: 'Rows expand in place to show details, so users do not leave the list for a few fields.',
    features: ['Leading chevron', 'Expanded area spans the row', 'Keeps paging and filters'],
    behaviors: ['Tap the chevron to toggle', 'Only one row expands at a time', 'Scrolls the row into view'],
  },
  'table-cardlist': {
    summary: 'On mobile each table row becomes a card, columns turn into key–value pairs, no horizontal scroll.',
    features: ['3–4 per screen', 'Key–value layout', 'Primary field in bold'],
    behaviors: ['Tap a card for details', 'Keeps filters and paging'],
  },
  'select-wheel': {
    summary: 'A wheel rises from the bottom to pick one value — the standard mobile answer.',
    features: ['Wheel with highlight band', 'Confirm / cancel', 'Multi-column linkage'],
    behaviors: ['Highlights the middle value when it settles', 'Writes back to the trigger on confirm'],
  },
  'select-multi-tags': {
    summary: 'Selected values stack as tags inside the field and can be removed — for 3–8 finite choices.',
    features: ['Tags plus input row', 'Wraps when full', 'Clear all'],
    behaviors: ['Enter to add', 'Tap x to remove', 'Options show a check'],
  },
  'datepicker-range': {
    summary: 'Picks a start and end date and shades the range, usually with "last 7 days" presets.',
    features: ['Two-month panel', 'Range highlight', 'Preset shortcuts'],
    behaviors: ['First tap sets the start', 'Second tap sets the end and closes', 'Presets fill directly'],
  },
  'input-otp': {
    summary: 'Splits a code into fixed cells with auto-advance; paste fills them all at once.',
    features: ['4–6 cells', 'Auto-advance focus', 'Whole group shakes on error'],
    behaviors: ['Advance on input', 'Backspace goes back', 'Paste distributes digits'],
  },
  'input-floating-label': {
    summary: 'The label shrinks above the field on focus, saving space without losing the field name.',
    features: ['Label floats on focus', 'Accent border', 'Error turns the field red'],
    behaviors: ['Label stays up when focused or filled', 'Falls back when empty on blur'],
  },
  'switch-labeled': {
    summary: 'Writes on/off inside the track, lowering the learning cost of first use.',
    features: ['Text inside the track', 'Icon on the thumb', 'Grey track when off'],
    behaviors: ['Applies instantly on tap', '120ms easing on toggle'],
  },
  'modal-sheet': {
    summary: 'Turns the confirm dialog into a bottom sheet so the thumb can reach the actions.',
    features: ['Rises from the bottom', '20px radius', 'Primary action on the right'],
    behaviors: ['Swipe down to close', 'Tap the backdrop to close'],
  },
  'modal-fullscreen': {
    summary: 'Fills the viewport and behaves like a page, returning to the original context on exit.',
    features: ['Fills the viewport', 'Close / done at the top', 'Fixed footer actions'],
    behaviors: ['Enters with a bottom-up transition', 'Back gesture closes it first', 'Returns to the original position'],
  },
  'toast-center': {
    summary: 'A dark capsule in the centre that disappears after 1.5s without blocking anything.',
    features: ['Dark and translucent', 'Centre, slightly high', 'Icon optional'],
    behaviors: ['Auto-dismiss after 1.5s', '120ms fade in / 200ms out'],
  },
  'toast-banner': {
    summary: 'A banner sliding in from the top that can carry one action — for notices users must handle.',
    features: ['Docked to the top', 'Optional action button', 'Manual close or 4s'],
    behaviors: ['Swipe or tap x to close', 'Action navigates', 'Only one at a time'],
  },
  'progress-ring': {
    summary: 'A ring shows completion of one metric — narrower than a bar, good for card corners.',
    features: ['Ring with centre value', '6px stroke', 'Gradient stroke supported'],
    behaviors: ['Ring animates when the value changes'],
  },
  'progress-steps': {
    summary: 'Splits overall progress into segments with gaps, showing both the whole and the stages.',
    features: ['3–5 segments', 'Completed in solid colour', 'Current segment highlighted'],
    behaviors: ['One segment lights per step', 'Tap a completed segment to go back'],
  },
  'pagination-infinite': {
    summary: 'Loads more at the bottom instead of pages — pagers are almost gone on mobile.',
    features: ['Footer loading indicator', '"No more" end copy', 'Retry row on failure'],
    behaviors: ['Preloads 200px from the bottom', 'Does not fire twice while loading'],
  },
  'menu-rail': {
    summary: 'Keeps a 56px icon rail that expands on hover or tap, balancing space and discoverability.',
    features: ['56px collapsed', 'Expands to 168px', 'Icon + label'],
    behaviors: ['Expands after 150ms hover', 'Collapses with a delay', 'Active item stays highlighted'],
  },
  'menu-mega': {
    summary: 'A full panel opens from a top-level item, laying secondary entries out in columns.',
    features: ['Full-width panel', '2–4 column groups', 'Icons and descriptions'],
    behaviors: ['Opens after 120ms hover', 'Stays open inside the panel', 'Falls back to an accordion on mobile'],
  },
  'button-loading': {
    summary: 'Keeps the button width and swaps content for a spinner, so the layout does not jump.',
    features: ['Width locked', 'Blocks double submit', 'Spinner replaces the label'],
    behaviors: ['Enters loading on tap', 'Restores the label when done', 'Restores and allows retry on failure'],
  },
  'button-split': {
    summary: 'Primary action beside "more ways", separated by a rule — efficiency plus options.',
    features: ['Primary button + arrow zone', 'Shared outline', 'Dropdown for other actions'],
    behaviors: ['Left runs the default', 'Right opens alternatives', 'Disabled state applies to both'],
  },
  'form-two-column': {
    summary: 'Short fields pair up and long ones span the row, doubling what fits on a desktop screen.',
    features: ['Two-column fields', 'Long fields span full width', 'Left-aligned labels'],
    behaviors: ['Falls back to one column when narrow', 'Errors span their column', 'Tab order follows columns'],
  },
  'upload-drag': {
    summary: 'A whole area accepts drops and clicks, with the file list appending live — good for bulk import.',
    features: ['Dashed drop zone', 'Multi-file queue', 'Per-file progress and retry'],
    behaviors: ['Zone highlights on drag', 'Drops start the upload', 'Failed items retry individually'],
  },
  'upload-avatar': {
    summary: 'Circular preview with a camera badge; the image is cropped in place — the usual profile pattern.',
    features: ['Circular preview', 'Camera badge', 'Crop after upload'],
    behaviors: ['Opens the picker on tap', 'Crop step after choosing', 'Writes back on confirm'],
  },
  'drawer-bottom': {
    summary: 'Filters live in a bottom drawer so results stay visible, applying the moment they change.',
    features: ['Rises from the bottom', 'Grouped conditions', 'Reset + apply'],
    behaviors: ['Opens from "Filter"', 'Count updates as conditions change', 'Collapses after apply'],
  },
  'steps-vertical': {
    summary: 'Steps run vertically so each can hold a description and time — good for approvals and logistics.',
    features: ['Vertical connector', 'Description per step', 'Current step highlighted'],
    behaviors: ['Current step stays visible while scrolling', 'Completed steps can be reviewed', 'Future steps are not clickable'],
  },
  'breadcrumb-collapsed': {
    summary: 'Deep hierarchies collapse the middle into an ellipsis, keeping the ends and one line.',
    features: ['First + ellipsis + last', 'Ellipsis expands', 'Current page highlighted'],
    behaviors: ['Tap the ellipsis to reveal all', 'Stays expanded afterwards', 'Long text truncates'],
  },
  'dropdown-context': {
    summary: 'A menu at the pointer puts "what can I do with this" next to the cursor.',
    features: ['Follows the pointer', 'Groups and shortcuts', 'Destructive items last'],
    behaviors: ['Right-click or long press', 'Closes on outside click', 'Esc closes'],
  },
  'noticebar-marquee': {
    summary: 'A single line scrolls horizontally to broadcast several messages in one slot, tappable for details.',
    features: ['Seamless loop', 'Scrolls only when idle', 'Tap to navigate'],
    behaviors: ['Scrolls only if the text overflows', 'Pauses on hover', 'Duplicates content for seamlessness'],
  },
  'searchbar-expanded': {
    summary: 'Tapping search takes over the screen with history, trending items and live suggestions.',
    features: ['Autofocus', 'History chips', 'Live suggestions'],
    behaviors: ['Keyboard opens immediately', 'Suggestions request while typing', 'Cancel returns and clears'],
  },
  'swipecell-double': {
    summary: 'Swiping left reveals two actions, giving "read / delete" as a pair.',
    features: ['Two 64px buttons', 'Destructive on the far right', 'Snap on release'],
    behaviors: ['Springs back if too short', 'Tap runs and collapses', 'One row open at a time'],
  },
  'fab-radial': {
    summary: 'Tapping the main button fans shortcuts along an arc; collapsed it is one dot.',
    features: ['56px main button', '44px children', 'Arranged on an arc'],
    behaviors: ['Tap to expand or collapse', 'Scrim behind the fan', 'Collapses after choosing'],
  },
  'stepper-pill': {
    summary: 'One pill with minus and plus at the ends and the value centred — lighter than a boxed input.',
    features: ['Pill container', 'Min 1, max 99', 'Greys out at the bounds'],
    behaviors: ['Long press repeats', 'Value rolls on change', 'Buttons disable at the bounds'],
  },
  'segmented-indicator': {
    summary: 'A sliding plate marks the selection, giving the switch direction — smoother than recolouring items.',
    features: ['Sliding plate', 'Equal widths', 'Selected label bold'],
    behaviors: ['Plate slides to the target', 'Swipe horizontally to switch'],
  },
  'table-sticky-column': {
    summary: 'The first column stays put while the rest scrolls, so you always know which row you are on.',
    features: ['Sticky first column', 'Shadow on the scroll edge', 'Header sticks too'],
    behaviors: ['First column does not move', 'Shadow appears at the edge', 'Column widths are draggable'],
  },
  'table-compact': {
    summary: 'Rows compress to 36px with zebra striping, fitting 40% more per screen for ops monitoring.',
    features: ['36px rows', 'Zebra stripes', '12px type'],
    behaviors: ['Hover highlights the row', 'Sorting and filters stay compact', 'Can switch back to standard density'],
  },
  'tabs-icon': {
    summary: 'Icon above label speeds recognition — for 3–5 parallel views.',
    features: ['Icon + label', 'Filled when selected', 'Equal widths'],
    behaviors: ['Tap to switch', 'Selected icon becomes solid', 'Swipe to switch'],
  },
  'modal-confirm': {
    summary: 'A narrow dialog with an icon and two buttons — the last guard before an irreversible delete.',
    features: ['360px wide', 'Destructive action in red', 'Focus defaults to cancel'],
    behaviors: ['Esc acts as cancel', 'Shows a result after confirming', 'Backdrop does not close it'],
  },
  'message-stack': {
    summary: 'Messages stack vertically with the newest at the bottom; a fourth pushes out the oldest.',
    features: ['Up to three', '8px gaps', 'All dismiss after 3s'],
    behaviors: ['New messages enter from the bottom', 'Hover pauses the timer', 'Overflow fades out at the top'],
  },
  'pagination-load-more': {
    summary: 'An explicit button at the end of the list leaves "keep going?" to the user.',
    features: ['Centred button', 'Shows how many remain', 'Disabled while loading'],
    behaviors: ['Appends the next page', 'Ends with "no more"', 'Retries on failure'],
  },
  'select-async-search': {
    summary: 'Type a keyword and fetch candidates asynchronously instead of expanding every option.',
    features: ['Type to search', 'Async results', 'Selected values echoed separately'],
    behaviors: ['Requests after 250ms idle', 'Shows loading and does not refire', 'Offers clearing when empty'],
  },
  'datepicker-presets': {
    summary: 'Common ranges sit before the calendar: choose fast, then fine-tune the exact dates.',
    features: ['Presets on top', 'Syncs the calendar range', 'Custom entry kept'],
    behaviors: ['Preset fills and closes', 'Custom expands two months', 'Presets keep a clear selected state'],
  },
  'form-inline-validation': {
    summary: 'Validation sits next to the field and reacts on blur or fix, not only on submit.',
    features: ['Inline hint under the field', 'Validates on blur', 'Keeps what was typed on error'],
    behaviors: ['Shows the error on first blur', 'Clears as soon as it is fixed', 'Focuses the first invalid field on submit'],
  },
  'form-autosave': {
    summary: 'Saves a draft once typing stops, replacing the submit button with light status feedback.',
    features: ['Debounced autosave', 'Saved-at timestamp', 'Keeps local edits offline'],
    behaviors: ['Saves 800ms after typing stops', 'Shows light progress while saving', 'Keeps content on failure with retry'],
  },
  'drawer-push': {
    summary: 'The drawer pushes the main content aside instead of covering it, preserving hierarchy and continuity.',
    features: ['Main page shifts sideways', '72% drawer width', 'Scrim closes on tap'],
    behaviors: ['Main page moves right when open', 'Returns to place when closed', 'Back gesture closes the drawer first'],
  },
  'modal-stacked': {
    summary: 'A new dialog stacks on the previous one and narrows at each level, returning to the original context on close.',
    features: ['Each level scales back', 'Closes only the current layer', 'Fixed footer actions'],
    behaviors: ['Keeps the parent while opening a child', 'Backdrop closes only the top layer', 'Restores parent focus on close'],
  },
  'notification-grouped': {
    summary: 'Consecutive notifications from the same source merge into one summary until expanded, cutting noise.',
    features: ['Source avatar and count', 'Collapsed summary by default', 'Per-item read state'],
    behaviors: ['New items join the group', 'Tap the header to expand', 'Group fades once all are read'],
  },
  'skeleton-content-match': {
    summary: 'Placeholders mirror the real avatar, text ratios and button positions, so nothing jumps when data lands.',
    features: ['Reuses real layout sizes', 'Avatar and text grouped', 'No fixed content height'],
    behaviors: ['First paint shows the matching skeleton', 'Content swaps in place', 'Long lists fill per screen'],
  },
  'empty-recovery-action': {
    summary: 'Empty content explains why and offers a clear recovery: clear filters, reload or create.',
    features: ['States the reason', 'One primary recovery', 'Keeps the current filters'],
    behaviors: ['The action removes the blocking condition', 'Failure turns into an error state', 'Hides the button when no recovery exists'],
  },
}
