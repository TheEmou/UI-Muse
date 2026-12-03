import type { ComponentSemantics } from '@/types'

/**
 * 组件级键盘与语义，依据 WAI-ARIA Authoring Practices 各 pattern 的
 * Keyboard Interaction / WAI-ARIA Roles, States, and Properties 两节整理。
 * 只覆盖有明确交互语义的组件；纯展示组件不编键盘行为。
 */
export const componentSemantics: Record<string, ComponentSemantics> = {
  button: {
    role: '<button>',
    roleNote: '优先用原生 button；链接用 <a>，不要用 div 加 role 模拟。',
    focus: 'Tab 进入后焦点留在按钮上；触发弹层时焦点进入弹层，关闭后回到按钮。',
    keyboard: [
      { keys: 'Tab / Shift+Tab', action: '在按钮之间前后移动' },
      { keys: 'Enter', action: '激活；默认聚焦态下按下即触发' },
      { keys: 'Space', action: '激活；在 keyup 时触发，避免长按重复提交' },
    ],
    aria: [
      { attr: 'aria-pressed', note: '切换按钮用它表达按下态，文案保持不变' },
      { attr: 'aria-disabled', note: '需要保留可聚焦时用它替代 disabled' },
      { attr: 'aria-label', note: '仅图标按钮必须提供可读名称' },
    ],
    parts: [
      { name: '容器', role: '<button>', desc: '承载点击与焦点，禁用时仍保留可发现性' },
      { name: '前置图标', role: 'aria-hidden', desc: '纯装饰，不参与朗读' },
      { name: '文案', desc: '动词开头，说明动作而不是结果' },
    ],
  },

  input: {
    role: '<input type="text">',
    roleNote: '用 label 关联，placeholder 不能替代标签。',
    focus: '点击标签聚焦输入框；提交失败时焦点落到第一个错误字段。',
    keyboard: [
      { keys: 'Tab', action: '进入或离开字段；离开时触发校验' },
      { keys: 'Enter', action: '在表单内提交；搜索框内触发搜索' },
      { keys: 'Esc', action: '搜索框可清空并保持焦点' },
    ],
    aria: [
      { attr: 'aria-invalid', note: '校验失败时置 true，并配合错误文案' },
      { attr: 'aria-describedby', note: '关联帮助文本与错误文本的 id' },
      { attr: 'autocomplete', note: '声明输入意图，交给浏览器填充' },
    ],
    parts: [
      { name: '标签', role: '<label for>', desc: '点击可聚焦，也是读屏最先读到的名称' },
      { name: '输入区', role: '<input>', desc: '承载值与选区' },
      { name: '前缀/后缀', role: 'aria-hidden', desc: '单位、图标，不进入可读名称' },
      { name: '错误文本', role: 'id + aria-describedby', desc: '说明原因与修正方式，不只标红' },
    ],
  },

  select: {
    role: 'combobox + listbox',
    roleNote: '触发器保持焦点，用 aria-activedescendant 指向高亮项，不把焦点移进选项。',
    focus: '焦点始终在触发器上；关闭后停留原位，不跳回页面顶部。',
    keyboard: [
      { keys: 'Enter / Space / ↓', action: '打开列表并高亮当前值或第一项' },
      { keys: '↑ / ↓', action: '在选项间移动高亮，不改变已选值' },
      { keys: 'Home / End', action: '跳到首项 / 末项' },
      { keys: 'Enter', action: '选中高亮项并关闭' },
      { keys: 'Esc', action: '关闭并还原到打开前的值' },
      { keys: '字母键', action: '按前缀跳转（type-ahead）' },
    ],
    aria: [
      { attr: 'aria-expanded', note: '列表开合状态' },
      { attr: 'aria-controls', note: '指向 listbox 的 id' },
      { attr: 'aria-activedescendant', note: '指向当前高亮选项' },
      { attr: 'aria-selected', note: '选项上的选中态，不靠背景色单独表达' },
    ],
  },

  dropdown: {
    role: 'menu button + menu',
    roleNote: '菜单只放动作，不放导航与表单；导航请用 nav + 链接列表。',
    focus: '打开后焦点进入首个菜单项；Esc 或选中后回到触发按钮。',
    keyboard: [
      { keys: 'Enter / Space / ↓', action: '打开菜单并聚焦第一项' },
      { keys: '↑', action: '打开菜单并聚焦最后一项' },
      { keys: '↑ / ↓', action: '在菜单项之间移动' },
      { keys: 'Home / End', action: '首项 / 末项' },
      { keys: 'Esc', action: '关闭菜单并把焦点还给触发按钮' },
      { keys: '字母键', action: '按首字母跳转到匹配项' },
    ],
    aria: [
      { attr: 'aria-haspopup="menu"', note: '声明弹出的是一组动作' },
      { attr: 'aria-expanded', note: '开合状态' },
      { attr: 'role="menuitem"', note: '每个可执行项；分隔线用 role="separator"' },
    ],
  },

  tabs: {
    role: 'tablist / tab / tabpanel',
    roleNote: '切换的是同一页内的视图，不用于跨页面导航。',
    focus: 'Tab 只落在选中的 tab 上（roving tabindex），其余 tab 为 -1。',
    keyboard: [
      { keys: 'Tab', action: '进入 tablist，再按一次离开到面板' },
      { keys: '← / →', action: '在上一个 / 下一个 tab 之间移动' },
      { keys: 'Home / End', action: '第一个 / 最后一个 tab' },
      { keys: 'Enter / Space', action: '手动激活模式下确认切换' },
    ],
    aria: [
      { attr: 'aria-selected', note: '仅当前 tab 为 true' },
      { attr: 'aria-controls', note: '指向对应 tabpanel' },
      { attr: 'tabindex', note: '选中项 0，其余 -1' },
    ],
    parts: [
      { name: 'Tab 列表', role: 'role="tablist"', desc: '一组平级视图的容器' },
      { name: 'Tab 项', role: 'role="tab"', desc: '标签 + 选中态 + 键盘焦点' },
      { name: '指示条', role: 'aria-hidden', desc: '视觉强化，不承载状态语义' },
      { name: '面板', role: 'role="tabpanel"', desc: '用 aria-labelledby 关联所属 tab' },
    ],
  },

  collapse: {
    role: 'button + region',
    roleNote: '每个标题是 button，不是 div；展开区域可选 region。',
    focus: 'Tab 逐个经过标题按钮，展开内容里的链接再按 DOM 顺序进入。',
    keyboard: [
      { keys: 'Tab', action: '在标题按钮之间移动' },
      { keys: 'Enter / Space', action: '展开或收起当前面板' },
      { keys: '↑ / ↓（可选）', action: '在标题之间移动' },
      { keys: 'Home / End（可选）', action: '第一个 / 最后一个标题' },
    ],
    aria: [
      { attr: 'aria-expanded', note: '当前面板的开合状态' },
      { attr: 'aria-controls', note: '指向被控制的面板 id' },
      { attr: 'role="region"', note: '面板需要区域语义时使用，并配 aria-labelledby' },
    ],
  },

  checkbox: {
    role: '<input type="checkbox">',
    roleNote: '自定义样式也保留原生 input，或用 role="checkbox" + aria-checked 完整实现。',
    focus: 'Tab 在选项之间移动；整组只有一个 Tab 停靠点。',
    keyboard: [
      { keys: 'Tab', action: '进入或离开当前选项' },
      { keys: 'Space', action: '切换勾选；半选态切换到全选' },
    ],
    aria: [
      { attr: 'aria-checked', note: '支持 true / false / mixed 三态' },
      { attr: 'aria-describedby', note: '关联选项说明或错误提示' },
    ],
  },

  radio: {
    role: 'radiogroup',
    roleNote: '同组共用一个 name；不要用 checkbox 模拟单选。',
    focus: 'Tab 只进入组内选中项；未选中时进入第一项。',
    keyboard: [
      { keys: '← / ↑', action: '移到上一项并选中' },
      { keys: '→ / ↓', action: '移到下一项并选中' },
      { keys: 'Space', action: '选中当前项' },
      { keys: 'Tab', action: '离开整组' },
    ],
    aria: [
      { attr: 'role="radiogroup"', note: '组容器，配 aria-labelledby 说明组名' },
      { attr: 'aria-checked', note: '当前项为 true' },
    ],
  },

  switch: {
    role: 'role="switch"',
    roleNote: '开关立即生效；需要点保存才生效的，用 checkbox。',
    focus: 'Tab 进入，Space 切换；焦点不因状态变化而移动。',
    keyboard: [
      { keys: 'Tab', action: '进入或离开开关' },
      { keys: 'Space', action: '切换开 / 关' },
    ],
    aria: [
      { attr: 'aria-checked', note: '开为 true、关为 false' },
      { attr: 'aria-label', note: '说明被控制的对象，如「消息通知」' },
    ],
  },

  slider: {
    role: 'role="slider"',
    roleNote: '滑块适合粗调；需要精确数值时同时提供输入框。',
    focus: 'Tab 进入滑块，焦点停在手柄上，方向键连续调整。',
    keyboard: [
      { keys: '← / →', action: '步进 ±1 个单位' },
      { keys: '↑ / ↓', action: '步进 ±1 个单位（纵向滑块同理）' },
      { keys: 'PageUp / PageDown', action: '步进 ±10 个单位' },
      { keys: 'Home / End', action: '跳到最小 / 最大值' },
    ],
    aria: [
      { attr: 'aria-valuemin / max / now', note: '当前值与范围，必须随拖动更新' },
      { attr: 'aria-valuetext', note: '值不是纯数字时给出可读文本，如「中等亮度」' },
    ],
  },

  modal: {
    role: 'role="dialog" + aria-modal',
    roleNote: '打断当前任务的才用 modal；只是补充信息用 popover 或 drawer。',
    focus: '打开时焦点移入弹层（首个可交互元素或标题），关闭后回到触发按钮。',
    keyboard: [
      { keys: 'Tab / Shift+Tab', action: '在弹层内循环，不逃到背景' },
      { keys: 'Esc', action: '关闭弹层（有未保存内容时先确认）' },
      { keys: 'Enter', action: '触发默认主操作，需明确标注' },
    ],
    aria: [
      { attr: 'aria-modal="true"', note: '声明背景不可交互' },
      { attr: 'aria-labelledby', note: '指向标题，作为无障碍名称' },
      { attr: 'aria-describedby', note: '指向说明正文' },
    ],
    parts: [
      { name: '遮罩', role: 'aria-hidden', desc: '点击是否关闭要明确，且不能作为唯一关闭方式' },
      { name: '容器', role: 'role="dialog"', desc: '限制宽度、承载焦点循环' },
      { name: '标题', role: 'id → aria-labelledby', desc: '一句话说明这次要做什么' },
      { name: '底部操作', desc: '主操作在右，取消在左，默认不聚焦危险操作' },
    ],
  },

  drawer: {
    role: 'role="dialog"',
    roleNote: '移动端底部弹层与侧边抽屉同属 dialog，区别在位置与是否可拖拽。',
    focus: '打开后焦点进入面板；关闭后归还触发元素，拖拽关闭同样要归还。',
    keyboard: [
      { keys: 'Tab / Shift+Tab', action: '在面板内循环' },
      { keys: 'Esc', action: '关闭并归还焦点' },
      { keys: '↑ / ↓（可选）', action: '多段面板在档位间移动' },
    ],
    aria: [
      { attr: 'aria-modal', note: '全屏或半屏遮挡背景时置 true' },
      { attr: 'aria-labelledby', note: '指向面板标题' },
      { attr: 'aria-hidden', note: '背景内容在打开期间设为 true 或 inert' },
    ],
  },

  tooltip: {
    role: 'role="tooltip"',
    roleNote: '只放一句补充说明，不放按钮、链接等可交互内容。',
    focus: '悬停与键盘聚焦都要触发；移开或失焦后消失，不抢焦点。',
    keyboard: [
      { keys: 'Tab', action: '聚焦触发元素时显示提示' },
      { keys: 'Esc', action: '关闭提示，焦点留在触发元素' },
    ],
    aria: [
      { attr: 'aria-describedby', note: '触发元素指向 tooltip 的 id' },
      { attr: 'role="tooltip"', note: '提示本体，不加 aria-live' },
    ],
  },

  message: {
    role: 'role="status" / role="alert"',
    roleNote: '成功与中性提示用 status，错误用 alert；不要用同一套样式承载两种语义。',
    focus: '不移动焦点，只播报；操作结果在触发位置附近也要有可见反馈。',
    keyboard: [
      { keys: 'Tab', action: '仅在提示内有可关闭按钮时才进入' },
      { keys: 'Esc', action: '可关闭的提示支持手动关闭' },
    ],
    aria: [
      { attr: 'role="status"', note: '隐含 aria-live="polite"，适合成功提示' },
      { attr: 'role="alert"', note: '隐含 assertive，仅在必须立刻打断时使用' },
      { attr: 'aria-live', note: '自定义容器时显式声明 polite / assertive' },
    ],
  },

  table: {
    role: '<table>',
    roleNote: '静态数据用 table；可编辑、可方向键导航的才升级为 grid。',
    focus: 'Tab 依次经过表头排序按钮与行内操作；表格本身不是单一焦点。',
    keyboard: [
      { keys: 'Tab', action: '进入排序按钮、行内操作与分页' },
      { keys: 'Enter / Space', action: '触发排序或行操作' },
      { keys: '方向键（grid）', action: '在单元格之间移动，Home / End 到行首行尾' },
    ],
    aria: [
      { attr: 'aria-sort', note: '排序列的 ascending / descending / none' },
      { attr: 'scope="col"', note: '表头与数据列的关联' },
      { attr: 'aria-selected', note: '行选择态，配合可见勾选' },
    ],
    parts: [
      { name: 'caption', role: '<caption>', desc: '表格用途，视觉隐藏也要保留' },
      { name: '表头', role: '<th scope>', desc: '列名与排序按钮的容器' },
      { name: '行', role: '<tr>', desc: '选择态与展开态挂在行上' },
      { name: '分页', role: 'nav + aria-current', desc: '与表格同区，不抢焦点顺序' },
    ],
  },

  datepicker: {
    role: 'dialog + grid',
    roleNote: '输入框负责键入，日历浮层负责浏览；两者共享同一个值。',
    focus: '打开后聚焦当前选中日期；关闭后回到输入框。',
    keyboard: [
      { keys: 'Enter / ↓', action: '从输入框打开日历' },
      { keys: '← / →', action: '前一天 / 后一天' },
      { keys: '↑ / ↓', action: '上一周 / 下一周' },
      { keys: 'PageUp / PageDown', action: '上一月 / 下一月' },
      { keys: 'Enter', action: '选中日期并关闭' },
      { keys: 'Esc', action: '关闭并还原到打开前的值' },
    ],
    aria: [
      { attr: 'aria-expanded', note: '输入框上的日历开合状态' },
      { attr: 'aria-selected', note: '日期格上的选中态' },
      { attr: 'aria-label', note: '日期格给出完整日期，如「2026 年 12 月 3 日」' },
    ],
  },
}

export const semanticsOf = (componentId: string): ComponentSemantics | undefined =>
  componentSemantics[componentId]
