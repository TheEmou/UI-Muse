import type { StyleMeta } from '@/types'

/**
 * 风格的实现元数据：可用性风险、硬性要求、渲染成本、检查单与反模式。
 * 与 styles.ts 的令牌分开维护——令牌决定「长什么样」，这里决定「怎么落地、哪里会翻车」。
 * 新增风格必须同时在这里补一条，styles.ts 的 defineStyle 会直接读取，缺了会在构建时报错。
 */
export const styleMeta: Record<string, StyleMeta> = {
  business: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'keyboard', 'no-color-only'],
    cost: 'low',
    checklist: [
      '1px 描边在 1x 屏与缩放下都不消失',
      '标题与正文的字重差至少 200',
      '一屏只有一个主操作视觉重心',
      '加载与空态不改变表格列宽',
    ],
    antiPatterns: ['每张卡片都加投影，层级反而消失', '用主色铺大面积背景代替留白', '禁用态只降透明度，文字跌到 3:1 以下'],
    fontPairing: { head: 'Inter', body: 'Inter' },
  },
  material: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'touch'],
    cost: 'medium',
    checklist: [
      'elevation 层级不超过 3 级',
      '圆角只用 8 / 12 / 18 三档，且有规律',
      'Filled 按钮与背景的边界不依赖阴影',
      '触控目标不小于 48dp',
    ],
    antiPatterns: ['把 elevation 当装饰，卡片叠三层影子', '圆角随手取 8/12/16 三种，没有体系'],
    fontPairing: { head: 'Roboto Flex', body: 'Roboto' },
  },
  minimal: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'keyboard'],
    cost: 'low',
    checklist: ['没有投影时，控件边界仍然可见', '正文不使用浅灰', '留白变化不改变点击热区'],
    antiPatterns: ['把留白理解成没边界，输入框在页面上消失', '用灰色文字充当正文'],
    fontPairing: { head: 'Inter Tight', body: 'Inter' },
  },
  glass: {
    a11yRisk: 'conditional',
    requires: ['contrast', 'fallback', 'reduced-motion', 'focus'],
    cost: 'high',
    checklist: [
      '模糊层上的文字实测对比 ≥ 4.5:1',
      '不支持 backdrop-filter 时有实色回退',
      '模糊区域不超过一屏',
      '滚动时不重绘整屏模糊',
    ],
    antiPatterns: ['半透明卡片叠三层，文字浮在彩色噪点上', '在模糊层上放小字号浅色文字', '把玻璃用在长文正文'],
    fontPairing: { head: 'Sora', body: 'Inter' },
  },
  neumorphism: {
    a11yRisk: 'high',
    requires: ['contrast', 'fallback', 'focus', 'no-color-only'],
    cost: 'medium',
    checklist: [
      '输入框与桌面至少有 3:1 的边界差',
      '焦点态有阴影之外的第二线索',
      '关掉阴影后结构仍然成立',
    ],
    antiPatterns: ['同色系里用极低对比表达选中', '把新拟态用在数据密集表单', '内外阴影方向不统一，光源自相矛盾'],
    fontPairing: { head: 'Nunito Sans', body: 'Nunito Sans' },
  },
  cyber: {
    a11yRisk: 'conditional',
    requires: ['contrast', 'reduced-motion', 'no-color-only'],
    cost: 'medium',
    checklist: ['霓虹描边不承担唯一状态信息', '大面积发光元素不超过 2 处', '正文对比 ≥ 7:1', '扫描线不覆盖可读文本'],
    antiPatterns: ['全站霓虹，重点消失', '荧光小字放在纯黑上，看着亮、实测不足'],
    fontPairing: { head: 'JetBrains Mono', body: 'Inter' },
  },
  chinese: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'measure'],
    cost: 'low',
    checklist: ['宋体标题不小于 20px', '朱红不用于长段正文', '纹样只作背景，不压字'],
    antiPatterns: ['每个模块都加纹样与金线', '用朱红当错误色，与品牌语义冲突'],
    fontPairing: { head: 'Noto Serif SC', body: 'Noto Sans SC' },
  },
  brutal: {
    a11yRisk: 'low',
    requires: ['focus', 'keyboard', 'no-color-only'],
    cost: 'low',
    checklist: ['2px 黑边缩放后仍是整数像素', '硬投影方向全站一致', '荧光色块上的黑字 ≥ 4.5:1'],
    antiPatterns: ['每张卡片的投影方向都不同', '粗边框叠在密集表单上，噪音压过信息'],
    fontPairing: { head: 'Archivo Black', body: 'Archivo' },
  },
  fluent: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'keyboard', 'touch'],
    cost: 'medium',
    checklist: ['焦点描边在浅色与深色表面都可见', '输入框底线与背景差 ≥ 3:1', 'Mica 不可用时回落实色'],
    antiPatterns: ['自定义焦点环与系统焦点同时出现', '亚克力层上直接复用正文色'],
    fontPairing: { head: 'Segoe UI Variable Display', body: 'Segoe UI Variable Text' },
  },
  apple: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'touch', 'measure'],
    cost: 'low',
    checklist: ['控件热区 ≥ 44pt', '正文 17pt 起，辅助信息 15pt', '保留系统返回手势与可点返回'],
    antiPatterns: ['用自定义手势覆盖系统边缘返回', '把 44pt 热区缩到图标本身'],
    fontPairing: { head: 'SF Pro Display', body: 'SF Pro Text' },
  },
  swiss: {
    a11yRisk: 'low',
    requires: ['contrast', 'measure', 'no-color-only'],
    cost: 'low',
    checklist: ['网格列数固定，断点只改列宽', '标题行宽不超过 12 个词', '零圆角在卡片与按钮上一致'],
    antiPatterns: ['网格只用于大屏，移动端随手排版', '红色同时表示强调与错误'],
    fontPairing: { head: 'Helvetica Neue', body: 'Helvetica Neue' },
  },
  organic: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus'],
    cost: 'low',
    checklist: ['大圆角不吃掉内容内边距', '低饱和底上的文字 ≥ 4.5:1', '阴影只在需要浮起时出现'],
    antiPatterns: ['所有元素 32px 圆角，层级被抹平', '鼠尾草绿直接当正文色'],
    fontPairing: { head: 'Fraunces', body: 'Nunito Sans' },
  },
  playful: {
    a11yRisk: 'conditional',
    requires: ['contrast', 'focus', 'reduced-motion'],
    cost: 'medium',
    checklist: ['撞色块上的文字实测对比', '硬阴影不改变热区判断', '弹跳动效可被减弱'],
    antiPatterns: ['每个按钮都弹跳', '三种以上高饱和色同屏'],
    fontPairing: { head: 'Baloo 2', body: 'Nunito' },
  },
  'dark-neutral': {
    a11yRisk: 'conditional',
    requires: ['contrast', 'focus', 'no-color-only'],
    cost: 'low',
    checklist: ['深色表面上的分隔线可见', '正文用 #f4f4f5 而非纯白，降低眩光', '选中态不只用亮度'],
    antiPatterns: ['纯黑底配纯白字长时间阅读', '用投影表达层级，深色里几乎看不见'],
    fontPairing: { head: 'Inter', body: 'Inter' },
  },
  'high-contrast': {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'keyboard', 'no-color-only'],
    cost: 'low',
    checklist: ['所有文字 ≥ 7:1', '焦点环 3:1 且不被 overflow 裁切', '每种状态都有图标或文字'],
    antiPatterns: ['高对比风格里再加渐变装饰', '把黄色当成唯一警示'],
    fontPairing: { head: 'Atkinson Hyperlegible', body: 'Atkinson Hyperlegible' },
  },
  'm3-expressive': {
    a11yRisk: 'conditional',
    requires: ['contrast', 'focus', 'touch', 'reduced-motion'],
    cost: 'medium',
    checklist: ['动态色生成的强调色对比 ≥ 4.5:1', '形状在 20–32px 之间成体系', '弹簧动效在减弱动效下退化为淡入'],
    antiPatterns: ['每个组件各用一个圆角', '强调字阶到处用，重点消失'],
    fontPairing: { head: 'Roboto Flex', body: 'Roboto' },
  },
  editorial: {
    a11yRisk: 'low',
    requires: ['contrast', 'measure'],
    cost: 'low',
    checklist: ['正文栏宽 60–70ch', '衬线标题与无衬线正文的字号差 ≥ 1.5 倍', '发丝线在深色模式下加深'],
    antiPatterns: ['正文也用衬线小字', '每段都加大标题，节奏被打散'],
    fontPairing: { head: 'Source Serif 4', body: 'Inter' },
  },
  claymorphism: {
    a11yRisk: 'conditional',
    requires: ['contrast', 'focus', 'touch'],
    cost: 'medium',
    checklist: ['内外阴影方向一致，光源不打架', '按下态有位移，不只是变色', '浅色黏土上的文字 ≥ 4.5:1'],
    antiPatterns: ['所有控件都鼓起来，等于没有层级', '黏土配高饱和撞色，变成儿童玩具'],
    fontPairing: { head: 'Baloo 2', body: 'Nunito' },
  },
  bauhaus: {
    a11yRisk: 'low',
    requires: ['contrast', 'focus', 'no-color-only'],
    cost: 'low',
    checklist: ['三原色只用于强调，不铺满', '圆形 / 方形 / 三角形各承担一种语义', '黑色描边与色块边界对齐'],
    antiPatterns: ['三原色平均分配，没有主次', '几何形只当装饰，不承载信息'],
    fontPairing: { head: 'Jost', body: 'Work Sans' },
  },
  terminal: {
    a11yRisk: 'conditional',
    requires: ['contrast', 'focus', 'keyboard'],
    cost: 'low',
    checklist: ['等宽字体只用于数据与代码', '荧光色全屏只出现一处强调', '块状光标与键盘焦点一致'],
    antiPatterns: ['满屏 #00ff00 正文', '扫描线叠加在可读文本上'],
    fontPairing: { head: 'JetBrains Mono', body: 'IBM Plex Mono' },
  },
}

export const metaOf = (id: string): StyleMeta => {
  const meta = styleMeta[id]
  if (!meta) throw new Error(`风格 ${id} 缺少实现元数据，请在 src/data/styleMeta.ts 补齐`)
  return meta
}
