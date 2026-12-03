/**
 * 设计风格的英文覆盖：tagline / description / features / keywords / bestFor / avoid / fontHint。
 * 缺省回落中文。
 */
export interface StyleTextEn {
  tagline?: string
  description?: string
  features?: string[]
  keywords?: string[]
  bestFor?: string[]
  avoid?: string
  fontHint?: string
}

export const stylesEn: Record<string, StyleTextEn> = {
  business: {
    tagline: 'Restrained, neutral, information first',
    description:
      'Neutral greys with a single accent build hierarchy; 1px borders and light shadows draw boundaries, keeping density high and visual noise low.',
    features: ['1px hairline borders', '6px medium radius', 'Single accent colour', 'Restrained shadow stack'],
    keywords: ['Admin console', 'Data dense', 'Trustworthy', 'Standardised'],
    bestFor: ['Enterprise admin consoles', 'Data-heavy workspaces', 'Forms and approval flows'],
    avoid: 'Brand storytelling pages, or content-led homepages that need generous whitespace.',
    fontHint: 'Inter / PingFang SC, 12–16px scale, 1.5 body line height',
  },
  material: {
    tagline: 'Clear elevation, surfaces that breathe',
    description:
      'Elevation expresses hierarchy; large radii and colour containers wrap content, and layered states add soft depth.',
    features: ['Elevation levels', '12px+ radius', 'Filled buttons', 'Layered state surfaces'],
    keywords: ['Android', 'Hierarchy', 'Rounded', 'Tactile'],
    bestFor: ['Android apps', 'Mobile products that need clear levels', 'Settings and content cards'],
    avoid: 'Ultra-flat pages with no elevation, or interfaces where shadow alone marks a boundary.',
    fontHint: 'Roboto / Noto Sans, 500 headings, 400 body',
  },
  minimal: {
    tagline: 'Generous whitespace, decoration removed',
    description:
      'Drop shadows and gradients; keep only hairline borders and weight contrast so content is the single focal point.',
    features: ['Almost no shadow', 'Hairline dividers', 'Tight title tracking', 'Black, white and grey'],
    keywords: ['Whitespace', 'Restraint', 'Content first', 'Refined'],
    bestFor: ['Portfolios', 'Content landing pages', 'Premium tooling'],
    avoid: 'Promotional pages that need visual punch, or very dense admin screens.',
    fontHint: 'SF Pro / Inter, -0.01em tracking, strong weight contrast',
  },
  glass: {
    tagline: 'Frosted layers, translucency and light',
    description:
      'Semi-transparent cards sit over blurred backgrounds; a highlight border outlines the surface while colour bleeds through from below.',
    features: ['backdrop-filter blur', 'Translucent surfaces', 'Inner highlight border', 'Colourful glow backdrop'],
    keywords: ['Transparent', 'Light', 'Layered', 'Tech'],
    bestFor: ['Music and media heroes', 'Lightweight tool panels', 'Immersive pages with a strong backdrop'],
    avoid: 'Long-form reading, low-contrast backgrounds, or browsers without backdrop-filter.',
    fontHint: 'Inter / SF Pro, medium weights; avoid hairline weights',
  },
  neumorphism: {
    tagline: 'Same-hue embossing, light from the top left',
    description:
      'Surfaces share the background hue; a light and a dark shadow pair create raised and inset illusions.',
    features: ['Dual soft shadows', 'Same-hue light and dark', 'Low-contrast borders', 'Inset inputs'],
    keywords: ['Soft UI', 'Tactile', 'Low contrast', 'Dimensional'],
    bestFor: ['Smart-home control panels', 'Low-complexity personal tools', 'Showcase screens that emphasise touch'],
    avoid: 'Data-dense forms, or products where colour or shadow is the only state cue.',
    fontHint: 'Inter / Nunito, medium weights, text two steps darker than the background',
  },
  cyber: {
    tagline: 'Deep-space base, neon borders, grid lines',
    description:
      'Near-black backgrounds with glowing cyan edges and grid overlays push a tech narrative; monospace type keeps data ordered.',
    features: ['Neon glowing borders', 'Monospace type', 'Deep-space base', 'Scanline texture'],
    keywords: ['Dark', 'High contrast', 'Future', 'Data'],
    bestFor: ['Developer tools', 'Game event pages', 'Realtime data and AI products'],
    avoid: 'Long-form reading, serious finance, or interfaces used for long low-stimulus sessions.',
    fontHint: 'JetBrains Mono / Orbitron, uppercase micro-labels',
  },
  chinese: {
    tagline: 'Rice-paper base, cinnabar accents, serif bones',
    description:
      'An ivory paper ground and cinnabar accent set the eastern tone; fine gold rules and serif type give tradition a modern edge.',
    features: ['Ivory paper ground', 'Cinnabar accent', 'Serif headings', 'Fine gold borders'],
    keywords: ['Oriental', 'Elegant', 'Cultural', 'Festive'],
    bestFor: ['Cultural brands', 'Tea and gifting', 'Festival campaign pages'],
    avoid: 'High-frequency data tools, or youth products chasing extreme efficiency.',
    fontHint: 'Noto Serif SC, 0.08em heading tracking',
  },
  brutal: {
    tagline: 'Heavy borders, hard shadows, loud type',
    description:
      'No softening: 2px solid black borders, zero radius and offset hard shadows; fluorescent blocks become the memory hook.',
    features: ['2px solid black borders', 'Hard offset shadows', 'Zero radius', 'High-saturation blocks'],
    keywords: ['Direct', 'Anti-polish', 'Experimental', 'Memorable'],
    bestFor: ['Creative portfolios', 'Campaign landing pages', 'Independent brands and experiments'],
    avoid: 'Serious medical or finance forms, or products read for long stretches.',
    fontHint: 'Archivo Black / heavy sans, uppercase headings',
  },
  fluent: {
    tagline: 'Clear, light, cross-device',
    description:
      'Neutral colours, restrained elevation and explicit focus states build an efficient UI for desktop, touch and cross-device work.',
    features: ['Fluent neutral ramp', '4–8px control radius', 'Visible focus strokes', 'Mica and acrylic materials'],
    keywords: ['Windows', 'Cross-device', 'Enterprise', 'Accessible'],
    bestFor: ['Windows desktop apps', 'Enterprise collaboration tools', 'Cross-platform productivity'],
    avoid: 'Brand campaigns built on heavy materials or motion, or low-performance WebViews.',
    fontHint: 'Segoe UI Variable, 14px body, Display family for headings',
  },
  apple: {
    tagline: 'Content first, calm, native by default',
    description:
      'System fonts, generous whitespace and translucent layers create a natural feel; controls follow each platform\'s navigation habits.',
    features: ['System fonts, dynamic weights', '8–18px radius', 'Lightly layered surfaces', 'Native platform interactions'],
    keywords: ['iOS', 'macOS', 'Premium', 'Content first'],
    bestFor: ['iOS and macOS apps', 'Premium consumer products', 'Content and media experiences'],
    avoid: 'Dense enterprise forms, or custom gestures that fight platform navigation.',
    fontHint: 'SF Pro / system fonts, Display for headings, system weights for body',
  },
  swiss: {
    tagline: 'Grid, whitespace and sans-serif order',
    description:
      'Strict grids, asymmetric layout and a high-contrast red/black palette organise information; decoration gives way to content.',
    features: ['Strict grid system', 'Zero radius', 'Large sans headings', 'Red and black contrast'],
    keywords: ['Editorial', 'Grid', 'International style', 'Typography'],
    bestFor: ['Editorial and magazine sites', 'Architecture and design studios', 'Cultural showcases'],
    avoid: 'Rounded playful consumer UIs, or products that need material cues for hierarchy.',
    fontHint: 'Helvetica Neue / Arial, Bold or Black headings, tight measure',
  },
  organic: {
    tagline: 'Natural colour, soft contours, room to breathe',
    description:
      'Sage green, warm white and clay form a low-saturation base; large radii and soft shadows make the UI feel approachable.',
    features: ['Low-saturation naturals', '16–32px radius', 'Soft diffuse shadows', 'Generous whitespace'],
    keywords: ['Natural', 'Wellness', 'Sustainable', 'Soft'],
    bestFor: ['Health and meditation products', 'Sustainable brands', 'Lifestyle and education content'],
    avoid: 'Trading screens and dashboards, or tools that need a sharp professional edge.',
    fontHint: 'Avenir Next / Nunito Sans, 600 headings, regular body',
  },
  playful: {
    tagline: 'Saturated colour, hard shadows, bouncy feedback',
    description:
      'Purple meets lemon yellow; thick borders and offset shadows give a sticker-like energy suited to encouraging flows.',
    features: ['Saturated colour clashes', '2px thick borders', 'Hard offset shadows', 'Round, full letterforms'],
    keywords: ['Energetic', 'Gamified', 'Young', 'Fun'],
    bestFor: ['Gamified learning', 'Social and entertainment', 'Youth consumer brands'],
    avoid: 'Serious finance, medical decisions, or interfaces read quietly for long periods.',
    fontHint: 'Nunito / Avenir Next, 800 headings, 600–700 body',
  },
  'dark-neutral': {
    tagline: 'Restrained dark levels that let content glow',
    description:
      'Zinc greys build an achromatic dark UI; hairline borders and low shadows hold hierarchy for long focus sessions.',
    features: ['Achromatic dark ramp', 'Low-shadow hierarchy', 'Hairline dividers', 'Readable body text'],
    keywords: ['Dark', 'Neutral', 'Focus', 'Developer'],
    bestFor: ['Developer tools', 'Docs and code editors', 'Media and monitoring consoles'],
    avoid: 'Campaign pages that need a saturated brand colour, or UIs where light is the only selected cue.',
    fontHint: 'Inter / SF Pro, 14–16px body, avoid thin weights',
  },
  'high-contrast': {
    tagline: 'Hard boundaries and contrast — no guessing states',
    description:
      'Pure black type, thick borders and a yellow/black action pair guarantee that focus, boundaries and states read clearly.',
    features: ['Pure black and white levels', '2px solid borders', 'Yellow/black actions', 'Explicit focus and disabled states'],
    keywords: ['Accessible', 'High contrast', 'Public service', 'Clear'],
    bestFor: ['Public and government services', 'Accessibility-first products', 'Senior and industrial interfaces'],
    avoid: 'Low-contrast greys, decorative gradients, or colour-only state cues.',
    fontHint: 'Arial / system sans, 16px minimum body, no thin weights',
  },
  'm3-expressive': {
    tagline: 'Dynamic colour, loud type and bold shapes — interfaces with a mood',
    description:
      'Builds on Material 3 dynamic colour by pushing shape and type contrast: larger radii and capsules, emphasised key numbers and springy state feedback for Android and cross-platform products that want energy.',
    features: ['Dynamic colour surfaces', '20–32px bold shapes', 'Emphasised type and numbers', 'Spring-like feedback'],
    keywords: ['Material', 'Expressive', 'Dynamic colour', 'Android'],
    bestFor: ['Android and Material products', 'Energetic tool homepages', 'Content and social apps'],
    avoid: 'Extremely restrained dense admin consoles, or industrial controls that reject spring motion.',
    fontHint: 'Roboto Flex / Noto Sans SC, 500–700 headings, key numbers at 32–40px',
  },
  editorial: {
    tagline: 'Warm paper, serif headlines and a calm editorial order',
    description:
      'Warm paper replaces pure white, serif headings carry the narrative while sans body text stays readable; hairlines, asymmetric columns and a roughly 62ch measure make long content feel like an edited publication.',
    features: ['Warm paper ground', 'Serif display headings', '62ch reading measure', 'Hairlines and asymmetric columns'],
    keywords: ['Editorial', 'Magazine', 'Long-form', 'Serif'],
    bestFor: ['Magazines and features', 'Cultural institutions and publishers', 'Long-form reading and brand storytelling'],
    avoid: 'Dense data consoles, or campaign pages that need heavy motion and saturated brand colour.',
    fontHint: 'Source Serif 4 / Noto Serif SC for headings, Inter / Noto Sans SC for body, about 62ch measure',
  },
  claymorphism: {
    tagline: 'Soft moulded blocks lit from the front',
    description:
      'Every control is wrapped in an inner and an outer glow, like thumb-pressed clay: rounded, desaturated, and responding to press with a shift instead of a colour swap.',
    features: ['Dual inner and outer glow', '20–36px radii', 'Desaturated pastels', 'Press displacement feedback'],
    keywords: ['Friendly', 'Playful', 'Sculpted', 'Pastel'],
    bestFor: ['Kids and education products', 'Lightweight to-dos and habit apps', 'Approachable marketing pages'],
    avoid: 'Data-dense consoles, or finance tools that need a sharp professional tone.',
    fontHint: 'Baloo 2 for headings, Nunito for body; 700 / 500 weights',
  },
  bauhaus: {
    tagline: 'Primary colours, geometry and black outlines',
    description:
      'The interface is reduced to circle, square and triangle in red, yellow and blue: black outlines hold the boundaries and each geometric form carries one meaning, so decoration becomes structure.',
    features: ['Red, yellow and blue', '2px black outlines', 'Meaningful geometry', 'Zero radius'],
    keywords: ['Composition', 'Geometry', 'Modernist', 'Poster'],
    bestFor: ['Exhibitions and cultural events', 'Design studio sites', 'Education and publishing'],
    avoid: 'Enterprise consoles that need soft hierarchy, or dark image-led media interfaces.',
    fontHint: 'Jost / Futura throughout; 800 headings, 400 body',
  },
  terminal: {
    tagline: 'Black ground, phosphor accent, monospaced rhythm',
    description:
      'The terminal is the metaphor: monospaced type, a block cursor and a single phosphor accent, with information advancing line by line and decoration reduced to rules.',
    features: ['Monospaced type', 'Single phosphor accent', 'Block cursor', 'Line-by-line density'],
    keywords: ['Developer', 'CLI', 'Restrained', 'Data'],
    bestFor: ['Developer tools and CLI products', 'Log and monitoring interfaces', 'Minimal utility sites'],
    avoid: 'Consumer e-commerce, or pages that depend on imagery and saturated brand colour.',
    fontHint: 'IBM Plex Mono / JetBrains Mono, 13–14px body, 1.6 line height',
  },
}

export interface CategoryTextEn {
  description?: string
}

export const categoriesEn: Record<string, CategoryTextEn> = {
  general: { description: 'The atoms every page is built from — no product can skip them.' },
  layout: { description: 'Owns the page skeleton and the spatial relationships between elements.' },
  form: { description: 'Captures and validates user input; where most business logic actually lands.' },
  data: { description: 'Turns structured data into a readable visual structure.' },
  navigation: { description: 'Tells users where they are and where they can go.' },
  feedback: { description: 'Shows system state immediately — it decides how safe users feel.' },
  business: { description: 'Complete page patterns assembled from components.' },
  mobile: { description: 'Native-only mobile components: tab bars, action sheets, gesture interactions.' },
}
