# 参考来源清单：组件 / 变体 / 交互

> 更新：2026-12-03
> 目的：为 UI Muse 的三层内容（组件、变体与可选项、交互）找可借鉴的结构与词表，不是找视觉灵感。
> 判断标准：能不能补「结构、术语、状态、时序、无障碍语义」这五件事；纯截图站一律降级。

## 一、结论

真正值得用的是三类，按投入产出排序：

1. **术语与语义层**：Component Gallery、W3C ARIA APG、Open UI、NameThatUI —— 补的是「这个组件到底叫什么、由哪些 part 组成、键盘怎么走」。
2. **变体建模层**：shadcn/ui + CVA、daisyUI、Vant —— 补的是「变体应该是可组合的维度，而不是一张张枚举出来的皮肤」。
3. **时序与移动端行为层**：Page Flows / Mobbin、Inclusive Components、本地 motion 类 skill —— 补的是「交互的节奏、降级与真实产品里的序列」。

不建议整表导入任何一家：它们的组件模型、命名口径和我们的 22 令牌 + 预览契约对不上，只能当「对照表」和「字段模板」。

## 二、网站

| 来源 | 覆盖层 | 能补什么 | 成本 / 授权 | 建议动作 |
| --- | --- | --- | --- | --- |
| [Component Gallery](https://component.gallery/) | 组件、命名 | 同一组件在各设计体系里的叫法对照，收录 2,671 个实例、60+ 组件；Modal/Dialog、Badge/Tag/Chip 这类分歧一目了然 | 免费浏览；内容版权归站点，可引用事实与名称，不可整表复制 | 把命名对照从 6 个体系扩到「按组件看多体系别名」，作为别名与易混对的来源 |
| [W3C ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/) | 交互、状态 | 约 30 个 pattern 的键盘表、role/state、焦点管理（roving tabindex、aria-activedescendant） | W3C 文档许可，可摘录并署名 | 给 21 条交互补「键盘与读屏语义」字段；组件详情加键盘表 |
| [Open UI](https://open-ui.org/) | 组件、变体 | 组件 parts / states / behaviors 的术语研究（如 Tabs 的 Tab Set、Tab Bar、Tab List、Tab Panel 拆法） | W3C CG 产出，可引用术语 | 给组件补 anatomy（parts）字段，变体按 part × state 描述 |
| [ui-patterns.com](https://ui-patterns.com/) | 交互、模式 | 约 90 个 UI 模式 + 近 3,000 张实例截图，每个模式写「问题 / 何时用 / 为何有效」 | 免费浏览；内容版权归站点 | 补交互条目的「问题—解法—反例」叙事，不做数据源 |
| [shadcn/ui](https://ui.shadcn.com/) + CVA | 变体、状态 | 用 `variant` / `size` 维度 + `data-state` 暴露状态，变体是可组合 API，不是皮肤枚举 | MIT | 校正「变体 vs 可选项」的边界：视觉枚举归变体，行为与密度归可选项 |
| [daisyUI](https://daisyui.com/components/button/) | 变体 | 每个组件的 color × style × size 词表（btn-primary / outline / soft / xs…），另有 35 个内置主题 | MIT | 用它做「变体矩阵完整性」检查：我们的按钮/标签/提示是否缺 soft、dash 这类中间态 |
| [Vant](https://vant-ui.github.io/vant/) | 组件、交互 | SwipeCell、PullRefresh、ActionSheet、Picker、NumberKeyboard 等移动端交互组件，正好对应我们的手势类交互 | MIT | 给移动端组件补「手势阈值、回弹、与滚动冲突」的参数说明 |
| [NameThatUI](https://namethatui.com/) | 组件、术语 | 76 个 UI 元素的视觉词典（44 Web / 32 macOS），区分 popover vs tooltip、modal vs drawer 这类易混对 | 免费浏览 | 校对别名与「易混对」，可放进命名页的辨析卡 |
| [Inclusive Components](https://inclusive-components.design/) | 组件、无障碍 | 单组件深挖：tabs、menus、toggles、tables、notifications 的可访问实现 | 博客免费，书付费 | 给「避坑」补真实可用性细节，尤其是自定义控件的降级路径 |
| [Page Flows](https://pageflows.com/) / [Mobbin](https://mobbin.com/) | 交互、转场 | 真实产品的完整流程录像与转场（Mobbin 60 万+ 屏、13 万+ flow） | 付费订阅 | 只用于验证交互序列与微动效，不复制素材 |
| [Smart Interface Design Patterns](https://smart-interface-design-patterns.com/) | 交互、变体 | 100 个组件模式 + 决策树 / 检查单（Vitaly Friedman） | 付费课程 | 借「决策树」形式做「什么时候用哪种变体」的引导 |

## 三、本地 skills

| Skill | 位置 | 能补什么 | 授权 |
| --- | --- | --- | --- |
| `design-system` | `.user_skills/design-system` | `references/states-and-variants.md` 有状态优先级（disabled > loading > active > focus > hover）、过渡时长表、按组件区分的 loading 位置；`component-specs.md` 是「variants / sizes / states / anatomy」四段式模板 | MIT |
| `emilkowalski-motion` | `.user_skills/emilkowalski-motion` | 微交互与状态过渡的克制准则：什么时候该有动效、多快、何时不加 | 随 skill 分发 |
| `motion-design` | `.user_skills/motion-design` | 时长、缓动、编排与 Disney 原则在 UI 上的映射，可给风格 motion 令牌补参数 | MIT |
| `ui-styling` | `.user_skills/ui-styling` | shadcn/Radix 的可访问组件行为（dialog、dropdown、form、table）默认语义 | MIT |
| `element-plus-skills` | `.user_skills/element-plus-skills` | 单体系组件文档（已在命名对照内），用于把 Element Plus 的尺寸/状态映射做深 | 见 skill |
| `ui-ux-pro-max` | `.user_skills/ui-ux-pro-max` | 上一轮已评估：只借字段与配色思路，不整表导入 | MIT |

## 四、缺口 → 来源

| 当前缺口 | 首选来源 | 落地形态 |
| --- | --- | --- |
| 组件只有描述，没有 parts / anatomy | Open UI、Component Gallery | 组件详情加「解剖」块：part 名 + 对应 DOM/role |
| 交互只有「是什么/何时用/避免」，没有键盘与读屏语义 | ARIA APG | 交互条目加键盘表与 aria 状态；与指南的 `keyboard` / `focus` 要求打通 |
| 变体靠手写枚举，缺维度完整性检查 | daisyUI、shadcn/CVA | 定义 variant × size × state 三维矩阵，校验脚本加软检查 |
| 状态有 9 种，但没有叠加与优先级规则 | `design-system` skill | 状态矩阵页补「多状态同时成立时的优先级」 |
| 移动端手势缺阈值与冲突说明 | Vant | 8 条手势类交互补阈值、回弹、与滚动/边缘返回的冲突处理 |
| 命名对照只有 6 个体系 | Component Gallery、NameThatUI | 命名页加「同一组件的多体系叫法」与易混对辨析 |

## 五、建议的下一步（三轮内可完成）

1. **交互补语义**：选 8 条高频交互（dialog、menu、tabs、combobox、toast、tooltip、drawer、table 排序），按 APG 补键盘表与 aria 状态，并在交互详情展示。
2. **组件补解剖**：给 20 个高频组件写 parts（容器/触发/内容/辅助文本），变体描述改为「part × 状态」，避免继续堆枚举。
3. **变体矩阵校验**：用 daisyUI 的词表做一次体检，列出「我们有、主流没有」和「主流有、我们没有」的维度，再决定补哪些可选项。

## 六、明确不做的

- 不把 Component Gallery / ui-patterns 的文案或截图搬进项目，只提炼术语与结构。
- 不引入 Mobbin / Page Flows 的素材，订阅仅作研究用途。
- 不再新增「业务类型 / 行业模板」入口，这一层与项目主题不符（上一轮已确认）。
