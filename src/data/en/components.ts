/**
 * 组件文案的英文覆盖：只翻译「内容层」文字（说明、场景、结构），
 * 命名、端、分类等结构化字段仍由数据层与 labels 提供。
 * 缺某条时回落中文，所以这里允许只写部分组件。
 */
export interface ComponentTextEn {
  description?: string
  useCases?: string[]
  anatomy?: string[]
}

export const componentsEn: Record<string, ComponentTextEn> = {
  button: {
    description: 'The base control for immediate actions; type, size and state carry the priority.',
    useCases: ['Form submit', 'Dialog confirm', 'Primary page action'],
    anatomy: ['Text label', 'Optional leading icon', 'State layer (hover / pressed / disabled)'],
  },
  icon: {
    description: 'A small graphic that stands for a concept or action; paired with text it speeds up recognition.',
    useCases: ['Navigation labels', 'Inside action buttons', 'Status cues'],
    anatomy: ['Glyph', 'Optional container', 'Optional badge'],
  },
  typography: {
    description: 'A hierarchy of headings, body and helper text that sets the reading order of a page.',
    useCases: ['Page heading system', 'Long-form body', 'Helper copy'],
    anatomy: ['Type scale', 'Weight', 'Line height and tracking', 'Semantic colour'],
  },
  link: {
    description: 'An inline element that jumps to another page or anchor; unlike a button it does not promise a result.',
    useCases: ['In-text jumps', 'Terms and help docs', 'Secondary entry points'],
    anatomy: ['Text', 'Optional external icon', 'Visited state'],
  },
  divider: {
    description: 'A rule or a stretch of whitespace that separates blocks and reduces confusion.',
    useCases: ['Between list rows', 'Form groups', 'Section changes'],
    anatomy: ['Rule', 'Optional centred label', 'Optional alignment'],
  },
  grid: {
    description: 'A responsive 12/24-column layout system where column width expresses content weight.',
    useCases: ['Responsive page skeleton', 'Card waterfalls', 'Two-column forms'],
    anatomy: ['Column count', 'Gutter', 'Breakpoints'],
  },
  layout: {
    description: 'A page-level container that combines header, sider, content and footer into a reusable skeleton.',
    useCases: ['Admin shells', 'Mobile page frames', 'Docs site structure'],
    anatomy: ['Header', 'Sider', 'Content', 'Footer'],
  },
  space: {
    description: 'A container that applies consistent spacing between children instead of hand-written margins.',
    useCases: ['Button groups', 'Stacked form items', 'Inline label gaps'],
    anatomy: ['Direction', 'Spacing value', 'Alignment'],
  },
  container: {
    description: 'Caps content width and centres it so line length stays readable on ultra-wide screens.',
    useCases: ['Marketing content', 'Docs body', 'Campaign pages'],
    anatomy: ['Max width', 'Centring', 'Horizontal padding'],
  },
  card: {
    description: 'Groups related information on a surface with a perceivable boundary; the base unit of a grid view.',
    useCases: ['Product cards', 'Metric cards', 'Content previews'],
    anatomy: ['Cover', 'Title', 'Description', 'Action area'],
  },
  input: {
    description: 'The base control for a single line of text; prefixes, clear buttons and validation extend it.',
    useCases: ['Login forms', 'Search fields', 'Numeric entry'],
    anatomy: ['Input area', 'Prefix / suffix', 'Clear button', 'Error text'],
  },
  select: {
    description: 'Picks one or more values from a bounded set, hosting options in an overlay to save space.',
    useCases: ['Region pickers', 'Multi-select tags', 'Filter conditions'],
    anatomy: ['Trigger', 'Dropdown panel', 'Options and selected state', 'Multi-select tags'],
  },
  radio: {
    description: 'Allows exactly one choice in a mutually exclusive set; better than Select when options are few.',
    useCases: ['Gender / type choice', 'Payment method', 'Single-choice survey'],
    anatomy: ['Round control', 'Label', 'Selected state'],
  },
  checkbox: {
    description: 'Allows any number of choices in a set, with an indeterminate state for parent aggregates.',
    useCases: ['Permission sets', 'Multi-select filters', 'Terms consent'],
    anatomy: ['Square control', 'Label', 'Indeterminate state'],
  },
  switch: {
    description: 'Toggles a binary state immediately — no save step needed to change behaviour.',
    useCases: ['Settings toggles', 'Dark mode', 'Feature on / off'],
    anatomy: ['Track', 'Thumb', 'On / off state'],
  },
  datepicker: {
    description: 'Picks a date or range from a calendar overlay, replacing free-text formats and their validation cost.',
    useCases: ['Range filters', 'Booking dates', 'Birthday entry'],
    anatomy: ['Input trigger', 'Calendar panel', 'Preset ranges'],
  },
  timepicker: {
    description: 'Enters time through wheels or a list, often paired with a date to form a range.',
    useCases: ['Meeting time', 'Opening hours', 'Deadlines'],
    anatomy: ['Hour column', 'Minute column', 'Confirm / cancel'],
  },
  upload: {
    description: 'Selects or drags files to upload and must cover progress, retry and file list management.',
    useCases: ['Avatar upload', 'Bulk import', 'Attachments'],
    anatomy: ['Drop zone', 'File list', 'Progress bar', 'Retry on error'],
  },
  form: {
    description: 'Owns field layout, validation, submission and errors — the hub of business data entry.',
    useCases: ['Sign in and sign up', 'Profile editing', 'Condition setup'],
    anatomy: ['Label', 'Control', 'Validation message', 'Submit area'],
  },
  slider: {
    description: 'Drags a value along a continuous or stepped range, good for relative magnitudes.',
    useCases: ['Volume / brightness', 'Price range', 'Thresholds'],
    anatomy: ['Track', 'Thumb', 'Ticks', 'Current value'],
  },
  rate: {
    description: 'Star icons express a rating level, used for lightweight quality and satisfaction feedback.',
    useCases: ['Product reviews', 'Satisfaction scores', 'Content grading'],
    anatomy: ['Star icons', 'Selected count', 'Optional copy'],
  },
  colorpicker: {
    description: 'Offers swatches, a hue bar and an eyedropper so users enter colour visually.',
    useCases: ['Theme colours', 'Chart palettes', 'Design tools'],
    anatomy: ['Swatch trigger', 'Saturation panel', 'Hue bar', 'Hex input'],
  },
  table: {
    description: 'Shows structured data in rows and columns with sorting, filtering, selection and pagination.',
    useCases: ['Admin lists', 'Report data', 'Bulk actions'],
    anatomy: ['Header', 'Rows', 'Cells', 'Action column', 'Pagination'],
  },
  list: {
    description: 'Stacks similar items vertically with dividers and padding; looser than a table.',
    useCases: ['Message lists', 'Settings rows', 'Search results'],
    anatomy: ['Leading icon / avatar', 'Title', 'Description', 'Trailing action'],
  },
  descriptions: {
    description: 'Presents static attributes as key–value pairs, ideal for a detail overview.',
    useCases: ['Order details', 'User profiles', 'Device info'],
    anatomy: ['Label column', 'Value column', 'Row and column spans'],
  },
  tag: {
    description: 'A small coloured container that marks category or state; it can be closed or selected.',
    useCases: ['Status labels', 'Category filters', 'Keyword display'],
    anatomy: ['Background', 'Text', 'Optional close button'],
  },
  badge: {
    description: 'A small count or dot attached to an icon or avatar to signal unread items or changes.',
    useCases: ['Unread counts', 'New feature hints', 'Order state'],
    anatomy: ['Shape', 'Number / dot', '99+ overflow'],
  },
  avatar: {
    description: 'Represents a person, falling back from image to initials to icon.',
    useCases: ['User profiles', 'Comment threads', 'Presence status'],
    anatomy: ['Round / square container', 'Image or initials', 'Presence dot'],
  },
  image: {
    description: 'An image container with placeholder, failure fallback and preview — core to content products.',
    useCases: ['Product shots', 'Galleries', 'Article covers'],
    anatomy: ['Placeholder', 'Image', 'Error state', 'Preview overlay'],
  },
  progress: {
    description: 'Turns task completion into a perceivable length or ring, reducing wait anxiety.',
    useCases: ['File uploads', 'Task completion', 'Storage usage'],
    anatomy: ['Track', 'Fill', 'Percentage copy'],
  },
  skeleton: {
    description: 'Grey blocks preview the layout before data arrives, cutting the visual jump at load.',
    useCases: ['List first paint', 'Detail loading', 'Card placeholders'],
    anatomy: ['Title block', 'Body block', 'Avatar block', 'Shimmer'],
  },
  statistic: {
    description: 'Highlights a single metric and its trend, usually at the top of a dashboard.',
    useCases: ['GMV dashboard', 'Active users', 'YoY / MoM'],
    anatomy: ['Metric name', 'Value', 'Unit', 'Trend arrow'],
  },
  calendar: {
    description: 'Lays out time as a month or week grid that can carry events and markers in each cell.',
    useCases: ['Schedules', 'Shift plans', 'Content calendars'],
    anatomy: ['Month switcher', 'Weekday header', 'Date cell', 'Event marker'],
  },
  timeline: {
    description: 'Chains events in time order, using a line and dots to express flow and state.',
    useCases: ['Approval history', 'Logistics tracking', 'Release notes'],
    anatomy: ['Axis', 'Node dots', 'Timestamp', 'Event content'],
  },
  menu: {
    description: 'Hierarchical navigation for the information architecture, with expand, select and nesting.',
    useCases: ['Admin sidebars', 'Marketing top nav', 'Mobile drawer nav'],
    anatomy: ['Menu item', 'Icon', 'Expand arrow', 'Active indicator'],
  },
  tabs: {
    description: 'Switches parallel views in one context, avoiding the context loss of navigation.',
    useCases: ['Detail sections', 'Settings groups', 'Data views'],
    anatomy: ['Tab item', 'Indicator', 'Content panel'],
  },
  breadcrumb: {
    description: 'Shows where the current page sits in the hierarchy and offers a quick way back up.',
    useCases: ['Deep detail pages', 'File directories', 'Help centres'],
    anatomy: ['Level item', 'Separator', 'Current page highlight'],
  },
  pagination: {
    description: 'Splits a long list into discrete pages with page numbers, jumps and page size.',
    useCases: ['Table paging', 'Search results', 'Article archives'],
    anatomy: ['Prev / next', 'Page numbers', 'Ellipsis', 'Page size'],
  },
  steps: {
    description: 'Breaks a multi-step task into perceivable stages so users know progress and what remains.',
    useCases: ['Checkout', 'Sign-up flow', 'Approvals'],
    anatomy: ['Step number', 'Connector', 'Current / done / waiting'],
  },
  dropdown: {
    description: 'Floats an action list on click or hover, tucking secondary actions away.',
    useCases: ['Row actions', 'Avatar menu', 'Context menu'],
    anatomy: ['Trigger', 'Panel', 'Menu items', 'Group divider'],
  },
  anchor: {
    description: 'Highlights the current section as the page scrolls, enabling quick jumps in long docs.',
    useCases: ['Long-form contents', 'Settings sections', 'API docs'],
    anatomy: ['Anchor list', 'Scroll highlight', 'Nesting indent'],
  },
  modal: {
    description: 'Interrupts the flow to confirm or finish a subtask; focus and close paths need strict management.',
    useCases: ['Delete confirmation', 'Form dialogs', 'Preview details'],
    anatomy: ['Backdrop', 'Title', 'Content', 'Footer actions'],
  },
  drawer: {
    description: 'A panel that slides from an edge, holding more than a dialog without fully breaking context.',
    useCases: ['Filter panels', 'Detail sidebars', 'Mobile menus'],
    anatomy: ['Backdrop', 'Panel', 'Header title', 'Close button'],
  },
  message: {
    description: 'A brief top-of-screen notice that reports an outcome without interrupting the user.',
    useCases: ['Saved', 'Copied', 'Network error'],
    anatomy: ['Icon', 'Copy', 'Auto-dismiss timing'],
  },
  notification: {
    description: 'A corner notification with title and description that can carry actions; for async events that matter more.',
    useCases: ['System announcements', 'Approval reminders', 'Release updates'],
    anatomy: ['Icon', 'Title', 'Description', 'Close button'],
  },
  popover: {
    description: 'A rich overlay on click that can host buttons and forms — more than a tooltip.',
    useCases: ['Quick actions', 'User cards', 'Colour settings'],
    anatomy: ['Trigger', 'Arrow', 'Overlay content'],
  },
  tooltip: {
    description: 'A text-only hint on hover that explains icons or truncated content.',
    useCases: ['Icon meaning', 'Truncated text', 'Shortcut hints'],
    anatomy: ['Trigger', 'Arrow', 'Plain text'],
  },
  loading: {
    description: 'Spin or pulse animation that says "working"; delay it to avoid flicker.',
    useCases: ['Submitting a button', 'Page-level loads', 'Pull to refresh'],
    anatomy: ['Indicator', 'Optional loading copy', 'Overlay'],
  },
  result: {
    description: 'A full block that reports an outcome and the next step, usually the end of a flow.',
    useCases: ['Payment success', 'Submit failure', '404 page'],
    anatomy: ['State illustration', 'Headline', 'Supporting copy', 'Action button'],
  },
  empty: {
    description: 'Explains that there is no data and suggests what to do next, so it never looks broken.',
    useCases: ['No search results', 'No messages', 'No tasks yet'],
    anatomy: ['Illustration', 'Explanation', 'Guidance action'],
  },
  configprovider: {
    description: 'Injects theme, locale and sizing at the top of the tree for a consistent product experience.',
    useCases: ['Dark mode', 'Localisation', 'Brand theming'],
    anatomy: ['Theme tokens', 'Locale pack', 'Size presets'],
  },
  login: {
    description: 'A login / sign-up composite: brand, form, consent and alternative sign-in, covering failure states.',
    useCases: ['Admin sign-in', 'SaaS sign-up', 'QR sign-in'],
    anatomy: ['Brand visual', 'Account and password', 'Verification code', 'Third-party sign-in', 'Consent checkbox'],
  },
  dashboard: {
    description: 'A business overview built from metric cards, trend charts and detail tables — readable at a glance.',
    useCases: ['Ops dashboards', 'Sales overview', 'Monitoring walls'],
    anatomy: ['Time filter', 'Metric cards', 'Trend chart', 'Detail table'],
  },
  formpage: {
    description: 'A page pattern for complex entry, balancing grouping, validation, drafts and submission.',
    useCases: ['New product', 'System settings', 'Campaign setup'],
    anatomy: ['Page title', 'Grouped cards', 'Field area', 'Bottom action bar'],
  },
  listpage: {
    description: 'The classic filter + bulk action + table + pagination combo; the most common admin page.',
    useCases: ['Order management', 'User management', 'Content review'],
    anatomy: ['Search area', 'Action bar', 'Data table', 'Pagination'],
  },
  detailpage: {
    description: 'Organises information around one object: overview, descriptions, timeline and related data.',
    useCases: ['Order detail', 'Customer profile', 'Ticket detail'],
    anatomy: ['Object header', 'Status tag', 'Descriptions', 'Activity log'],
  },
  usercenter: {
    description: 'An aggregation page for personal data: profile, preferences and security actions.',
    useCases: ['Account settings', 'App "Me" tab', 'Membership centre'],
    anatomy: ['Avatar and profile', 'Grouped settings', 'Sign out'],
  },
  bottomtabbar: {
    description: 'The standard container for top-level mobile navigation: 3–5 entries fixed to the bottom, with states and badges.',
    useCases: ['App main navigation', 'Content section switch', 'Badged message entry'],
    anatomy: ['Icon', 'Text label', 'Selected state', 'Safe-area padding'],
  },
  navbar: {
    description: 'A page-level top bar for back, title and page actions; it can collapse or hide on scroll.',
    useCases: ['Secondary page back', 'Page title', 'Top-right actions'],
    anatomy: ['Back button', 'Title', 'Right actions', 'Safe area'],
  },
  segmented: {
    description: 'Quickly switches between 2–4 exclusive views, using a sliding thumb to show the spatial relationship.',
    useCases: ['Sort switch', 'Message categories', 'View modes'],
    anatomy: ['Segment container', 'Sliding thumb', 'Selected label'],
  },
  actionsheet: {
    description: 'A sheet rising from the bottom for mutually exclusive "what to do with this" actions.',
    useCases: ['Save / share image', 'Row actions', 'Second confirmation'],
    anatomy: ['Title / description', 'Action items', 'Cancel button', 'Backdrop'],
  },
  bottomsheet: {
    description: 'A draggable bottom container where height expresses level — the mobile replacement for dialogs.',
    useCases: ['Product options', 'Comment list', 'Filter panel'],
    anatomy: ['Drag handle', 'Title', 'Content area', 'Safe area'],
  },
  fab: {
    description: 'A floating primary action above content — one per page, expandable into radial shortcuts.',
    useCases: ['Create content', 'Quick entry', 'Post update'],
    anatomy: ['Round button', 'Primary icon', 'Optional actions', 'Safe-area offset'],
  },
  pullrefresh: {
    description: 'Refreshes a list by pulling past its top, with copy and indicators narrating each stage.',
    useCases: ['Feed refresh', 'Message list', 'Order list'],
    anatomy: ['Pull hint', 'Release threshold', 'Loading indicator', 'Bounce back'],
  },
  swipecell: {
    description: 'Swipes a row sideways to reveal hidden actions, moving low-frequency actions into gestures.',
    useCases: ['Delete message', 'Mark done', 'Remove favourite'],
    anatomy: ['Content layer', 'Action layer', 'Swipe threshold'],
  },
  noticebar: {
    description: 'A persistent single-line notice inside the page that can scroll horizontally or link out.',
    useCases: ['Campaign announcements', 'Network issues', 'Release updates'],
    anatomy: ['Leading icon', 'Scrolling copy', 'Close button'],
  },
  stepper: {
    description: 'Adjusts a value within bounds using plus and minus — faster than typing, one-hand friendly.',
    useCases: ['Purchase quantity', 'Guest count', 'Parameter tuning'],
    anatomy: ['Minus', 'Value', 'Plus', 'Boundary state'],
  },
  searchbar: {
    description: 'The search entry at the top of an app; tapping usually opens a dedicated search page with history and suggestions.',
    useCases: ['Global search', 'On-site search', 'Scan entry'],
    anatomy: ['Rounded input', 'Cancel button', 'Suggestions', 'History'],
  },
  inputnumber: {
    description: 'An input dedicated to numbers, using step buttons, precision and range limits to cut errors.',
    useCases: ['Product quantity', 'Price and budget', 'Parameter config'],
    anatomy: ['Number field', 'Minus / plus', 'Precision and unit', 'Range hint'],
  },
  combobox: {
    description: 'Merges text input with a candidate list — for large option sets or when new values are allowed.',
    useCases: ['Search form fields', 'Quick tag picking', 'City autocomplete'],
    anatomy: ['Editable input', 'Candidate overlay', 'Filter and selected states', 'Keyboard navigation'],
  },
  tree: {
    description: 'Expresses parent–child hierarchy with expand, collapse and indentation: directories, orgs, permissions.',
    useCases: ['File directories', 'Org charts', 'Permission browsing'],
    anatomy: ['Expand arrow', 'Node icon', 'Hierarchy lines', 'Selected and loading states'],
  },
  treeselect: {
    description: 'Selects one or more nodes from a tree, using the hierarchy to locate among many peers.',
    useCases: ['Department picker', 'Resource tree', 'Multi-level permissions'],
    anatomy: ['Trigger', 'Tree overlay', 'Node expander', 'Multi-select tags'],
  },
  cascader: {
    description: 'Expands options level by level along parent–child data, expressing province/city or taxonomy paths.',
    useCases: ['Province / city picker', 'Product taxonomy', 'Org and project paths'],
    anatomy: ['Cascader trigger', 'Level columns', 'Path echo', 'Dynamic loading'],
  },
  collapse: {
    description: 'Shows or hides content from a header, organising several groups in limited space.',
    useCases: ['FAQ', 'Form sections', 'Detail groups'],
    anatomy: ['Panel header', 'Expand icon', 'Content area', 'Optional actions'],
  },
  alert: {
    description: 'Keeps an important status or conclusion visible — better than a fleeting message when users must notice it.',
    useCases: ['Form result', 'Update notice', 'Permission or service errors'],
    anatomy: ['Status icon', 'Title and description', 'Optional action', 'Close button'],
  },
  popconfirm: {
    description: 'Confirms an action in a light overlay near the trigger — for deletes that need a guard, not a full dialog.',
    useCases: ['Delete a row', 'Unpublish', 'Undo a setting'],
    anatomy: ['Trigger', 'Confirm overlay', 'Explanatory copy', 'Cancel and confirm'],
  },
  tour: {
    description: 'Highlights elements step by step with explanatory bubbles to teach key features and first-run paths.',
    useCases: ['New user onboarding', 'Feature launch', 'First-time setup'],
    anatomy: ['Target highlight', 'Backdrop', 'Step card', 'Prev / next / done'],
  },
  commandpalette: {
    description: 'Reaches pages, features and commands by keyword and keyboard, cutting navigation depth and memory load.',
    useCases: ['Global jump', 'Run commands', 'Search components and docs'],
    anatomy: ['Search input', 'Grouped results', 'Shortcut hints', 'Keyboard focus'],
  },
  carousel: {
    description: 'Cycles a set of content in one area with controls and position indicators for parallel items.',
    useCases: ['Home banners', 'Work and product showcase', 'Feature promotion'],
    anatomy: ['Slide', 'Prev / next', 'Position indicator', 'Autoplay control'],
  },
  field: {
    description: 'Combines a label, required marker, control, helper text and error text into one standard field with a consistent vertical rhythm.',
    useCases: ['Sign-in and sign-up forms', 'Settings field groups', 'Business forms with validation'],
    anatomy: ['Field label', 'Required / optional marker', 'Control', 'Helper text', 'Error text'],
  },
  textarea: {
    description: 'Handles multi-line text with auto-grow, a character counter and light formatting hints — the base for notes and descriptions.',
    useCases: ['Order notes', 'Content description', 'Feedback'],
    anatomy: ['Text area', 'Placeholder', 'Character counter', 'Optional auto-grow'],
  },
  toolbar: {
    description: 'Collects page-level frequent actions into one bar, using primary, secondary and overflow actions to set priority.',
    useCases: ['List bulk actions', 'Editor top bar', 'Detail back and share'],
    anatomy: ['Back / navigation', 'Title', 'Primary action', 'Secondary icons', 'Overflow menu'],
  },
  transfer: {
    description: 'Uses two columns for available and selected items, moving them in bulk through the middle controls for permissions, members or field mapping.',
    useCases: ['Role permissions', 'Project members', 'Field mapping'],
    anatomy: ['Available list', 'Selected list', 'Search fields', 'Move buttons', 'Selected count'],
  },
  autocomplete: {
    description: 'Suggests candidates while typing to complete cities, tags or commands; unlike a combobox it does not force a choice from the list.',
    useCases: ['City and address completion', 'Tag entry', 'Command and search suggestions'],
    anatomy: ['Input', 'Suggestion overlay', 'Matched fragment highlight', 'Arrow-key selection'],
  },
  imageviewer: {
    description: 'Opens an image larger inside an overlay with zoom, paging, download and close so details beyond the thumbnail can be inspected.',
    useCases: ['Product image zoom', 'Album browsing', 'Receipt and document inspection'],
    anatomy: ['Overlay', 'Large image', 'Prev / next', 'Zoom and download', 'Close button'],
  },
}
