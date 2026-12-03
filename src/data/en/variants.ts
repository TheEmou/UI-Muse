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
  'tabbar-center-fab': {
    summary: 'A gap in the middle of the bar holds a raised circular action, keeping "create" always reachable.',
    features: ['56px raised centre button', 'Notched bar', 'Saturated accent'],
    behaviors: ['Opens the create flow', 'Other tabs switch as usual', 'Sits 12px above the bar'],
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
  'tabs-icon': {
    summary: 'Icon above label speeds recognition — for 3–5 parallel views.',
    features: ['Icon + label', 'Filled when selected', 'Equal widths'],
    behaviors: ['Tap to switch', 'Selected icon becomes solid', 'Swipe to switch'],
  },
  'tabs-boxed': {
    summary: 'Each tab is a separate button; the selected one takes a fill and border — for settings pages with strongly parallel options.',
    features: ['Separate buttons', 'Filled when selected', '4px gap in group'],
    behaviors: ['Tap to switch', '8px radius shared by the group', 'Scrolls when there are many tabs'],
  },
  'tabs-lift': {
    summary: 'The selected tab lifts and joins the panel like a folder tab — for content-led detail pages.',
    features: ['Selected tab lifts 4px', 'Seamless with the panel', 'Unselected sits below'],
    behaviors: ['Tap to switch', '160ms height transition', 'Panel edge aligns to the selected tab'],
  },
  'modal-confirm': {
    summary: 'A narrow dialog with an icon and two buttons — the last guard before an irreversible delete.',
    features: ['360px wide', 'Destructive action in red', 'Focus defaults to cancel'],
    behaviors: ['Esc acts as cancel', 'Shows a result after confirming', 'Backdrop does not close it'],
  },
  'modal-popconfirm': {
    summary: 'A small anchored bubble asks one question beside the trigger, without covering the page — for low-risk, in-place confirmation.',
    features: ['Anchored to trigger', '200–240px wide', 'Enter confirms / Esc cancels', 'Closes on outside click'],
    behaviors: ['Opens on trigger click with focus on cancel', 'Confirm closes in place and runs the action', 'Esc or outside click cancels and returns focus to the trigger'],
  },
  'pagination-load-more': {
    summary: 'An explicit button at the end of the list leaves "keep going?" to the user.',
    features: ['Centred button', 'Shows how many remain', 'Disabled while loading'],
    behaviors: ['Appends the next page', 'Ends with "no more"', 'Retries on failure'],
  },
  'drawer-push': {
    summary: 'The drawer pushes the main content aside instead of covering it, preserving hierarchy and continuity.',
    features: ['Main page shifts sideways', '72% drawer width', 'Scrim closes on tap'],
    behaviors: ['Main page moves right when open', 'Returns to place when closed', 'Back gesture closes the drawer first'],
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
  'tabbar-rail': {
    summary: 'On tablets and desktops the bottom bar folds into a narrow left rail with vertical icons; small screens return to the bottom bar.',
    features: ['72–80px left rail', 'Icon + short label', 'Capsule selection', 'Expandable to a full sidebar'],
    behaviors: ['Switches at 840px and above', 'Returns to the bottom bar below 840px', 'Keeps the same selection and badges'],
  },
  'card-bento': {
    summary: 'A 2×2 or 3×2 grid of unequal cards where the lead card spans two cells, giving a dashboard homepage rhythm.',
    features: ['Unequal grid', 'Lead card spans two cells', '12–16px gutters', 'Reflows to one column on mobile'],
    behaviors: ['Lead card loads and scales first', 'Narrow screens stack by importance', 'Content changes do not shift the grid'],
  },
  'card-stat': {
    summary: 'A big number owns the centre, the label sits above and the delta plus context sits below — one card answers one question.',
    features: ['28–36px tabular number', 'Delta colour with arrow', 'One line of context', 'Optional sparkline'],
    behaviors: ['Reserves width while loading', 'Arrows and copy carry meaning, not colour alone', 'Tapping opens the matching detail'],
  },
  'select-sheet': {
    summary: 'On mobile the select opens a bottom sheet with search, so long option sets stay manageable and the value fills back in immediately.',
    features: ['Rises from the bottom', 'Search at the top', 'Current value highlighted', 'Safe-area padding'],
    behaviors: ['Opens on tap and closes on select or Done', 'Supports drag-down and back', 'Scrolls inside without stretching the page'],
  },
  'message-action': {
    summary: 'A single explicit action such as Undo, Retry or View turns a one-off toast into recoverable feedback.',
    features: ['One action', 'Accent-coloured action', '4–6s default dwell', 'Closes after the action'],
    behaviors: ['Runs and closes on tap', 'Pauses the timer on hover or focus', 'Only one action toast at a time'],
  },
  'list-settings': {
    summary: 'Semantic groups with the title on the left and the current value, switch or chevron on the right.',
    features: ['Group headers', 'Value / switch / chevron', 'Destructive group separate', '48px minimum row'],
    behaviors: ['The whole row opens its detail', 'Switch rows do not navigate', 'Destructive actions confirm and turn red'],
  },
}
