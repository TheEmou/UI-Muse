# 变体矩阵体检（P1）

> 日期：2026-12-03 ｜ 性质：只诊断，不改数据
> 对象：43 个可选项、55 个形态变体、20 种风格
> 对照：daisyUI 的 modifier 词表（Color / Style / Size / Placement / Part / Modifier）

## 一、口径

本项目把「长什么样」拆成三层，体检必须按层判断，否则会把不同层的东西硬凑成一张表：

| 层 | 回答的问题 | 现有规模 | 数据结构 |
| --- | --- | --- | --- |
| 风格 | 这套界面的质感与色彩语言是什么 | 20 | `designStyles` + 22 令牌 |
| 形态变体 | 同一组件的骨架、位置、容器怎么变 | 55（5 个 family） | `designVariants.family` = shape / container / density / motion / context |
| 可选项 | 在任意形态上要不要多一个能力 | 43（8 个 category） | `componentOptions.category` |

daisyUI 是「一个组件 + 一组修饰类」的平面模型，它的 color / style / size / placement 四类修饰在我们这里分属不同层。所以下面不做逐类对齐，只对齐**同一层**的东西。

## 二、发现一：8 个可选项分类有语义重叠

证据在 `src/i18n/labels.ts`：

- `density: '密度与布局'`
- `size: '尺寸与密度'`

两个分类的名字里都有「密度」，用户在同一页看到两个近义标签，无法判断 `table-compact`（density）和 `button-compact`（size）为什么不同类。同类问题还有三处：

1. `accessibility` 混装两种东西：`button-focus-ring`、`tabs-focus-ring` 是**状态**，`icon-touch-target` 是**形态**（透明热区，视觉不变）。
2. `input` 是个大杂烩：`select-multi`、`input-clearable` 是能力，`switch-labeled` 是形态，`input-counter` 是状态。
3. `content` 里 `card-expandable`、`modal-stacked` 是能力，`tabs-badge` 是形态。

8 个分类不是设计出来的，是逐条加内容时顺手挂上去的。建议收敛成三轴。

## 三、三轴归类（43 项全量）

三轴定义：

- **形态**：只改外观、几何、密度、排布，不新增行为路径。
- **状态**：描述某一时刻的表现（加载、错误、空、焦点、计数）。
- **能力**：新增一条可执行的行为路径（搜索、多选、保存、展开、堆叠）。

### 形态（16）

| 组件 | 可选项 | 现分类 | 归此轴的理由 |
| --- | --- | --- | --- |
| button | 紧凑尺寸 | size | 只改高度与字号 |
| input | 紧凑输入 | size | 只改高度与内边距 |
| card | 紧凑卡片 | size | 只改内边距与标题字号 |
| table | 紧凑密度 | density | 同上，行高与字号 |
| table | 斑马纹 | density | 纯视觉条纹，无行为 |
| table | 首列冻结 | density | 布局冻结 |
| bottomtabbar | 纯图标 | density | 去掉文字、换选中表达 |
| tabs | 可滚动标签 | density | 溢出时的排布策略 |
| breadcrumb | 折叠路径 | density | 显示形态（展开是附带动作） |
| list | 分组吸顶 | content | 分组与吸顶是排布 |
| select | 分组选项 | data | 选项分组是排布（键盘跨组是行为，附注） |
| switch | 状态文字 | input | 轨道内文字，纯外观 |
| tabs | 角标 | content | 附加视觉元素 |
| bottomtabbar | 角标 | content | 同上 |
| navbar | 沉浸透明 | motion | 透明叠图是外观，滚动补背景随状态 |
| icon | 触控热区 | accessibility | 透明内边距，视觉尺寸不变 |

### 状态（6）

| 组件 | 可选项 | 现分类 | 归此轴的理由 |
| --- | --- | --- | --- |
| button | 加载中 | state | 提交中的瞬时态 |
| input | 错误态 | state | 校验失败的瞬时态 |
| table | 空状态 | state | 无数据 / 无结果的瞬时态 |
| button | 键盘焦点环 | accessibility | 焦点态 |
| tabs | 键盘标签导航 | accessibility | 焦点与选中态 |
| input | 字数计数 | input | 随输入变化的计数显示 |

### 能力（21）

| 组件 | 可选项 | 现分类 |
| --- | --- | --- |
| actionsheet | 单选即关闭 | input |
| select | 多选标签 | input |
| select | 可清空 | input |
| datepicker | 预设快捷范围 | input |
| input | 一键清空 | input |
| input | 密码可见切换 | input |
| form | 即时校验 | input |
| form | 自动保存 | data |
| select | 远程搜索 | data |
| table | 列排序 | data |
| table | 列筛选 | data |
| table | 行勾选 | data |
| table | 行内编辑 | data |
| upload | 多文件 | data |
| card | 卡内展开 | content |
| table | 可展开行 | content |
| modal | 层叠多级 | content |
| message | 多条堆叠 | content |
| notification | 同类归组 | content |
| bottomtabbar | 滚动隐藏 | motion |
| navbar | 侧滑返回 | motion |

结论：**16 形态 / 6 状态 / 21 能力**。三轴之后分类名不再互相咬，且与「形态变体」的 5 个 family 不冲突——变体描述骨架，可选项描述开关。

## 四、发现二：与 daisyUI 的逐轴对照

### Color

daisyUI：`-primary / -secondary / -accent / -neutral / -info / -success / -warning / -error` 逐组件可选。

我们：颜色由风格决定（`style.tokens.primary` + 52 组派生配色），不提供逐实例换色。`StyleTokens` 里有 `primary / primarySoft / onPrimary`，但**没有** success / warning / danger / info；危险色是散落硬编码——`variants.tsx` 的删除项写死 `#dc2626`，`ComponentDetail.tsx` 的严重级徽标用 `red-500/600`，指南页同样。

判定：**不引入 color 轴**，但「语义色缺位」是真缺口——20 个风格里任何一个都拿不出 `success/warning/danger`，这会让「错误态」「危险操作」在所有风格里都长成 Tailwind 默认红。建议单独立项补 4 个语义令牌，而不是把它做成可选项。

### Style

daisyUI：`outline / dash / soft / ghost / link`——button、badge、alert 最全；input、select 只有 `ghost`；card 另有 `card-border / card-dash`。

我们：风格决定质感（玻璃、黏土、新拟态），形态变体决定骨架（悬浮胶囊、分裂按钮），但**没有「同一风格内的强调强弱」**。所以「主按钮 / 次按钮 / 幽灵按钮」这组最常用的层级，在数据里不存在。

判定：**不新增 option**。强调层级是枚举（solid / soft / outline / ghost），不是布尔开关，硬塞进 `ComponentOption` 会把模型带歪。先在指南层把「三级强调 + 使用场合」写清楚，等风格令牌支持 `surface` 变体后再考虑做成交互式演示。

### Size

daisyUI：`xs / sm / md / lg / xl` 五档，外加 `wide / block / square / circle` 形状修饰。

我们：只有 compact 一档（button、input、card 各一条），没有 large；没有 block（全宽）。

判定：
- **补 block**：移动端表单里全宽按钮/输入是刚需，布尔开关，两条内容即可。
- **不补五档**：内容价值低，且会让 43 项膨胀到 150+；两档（compact / default）已能表达工具栏与常规场景。

### Placement

daisyUI：`modal-top / modal-middle / modal-bottom / modal-start / modal-end`，`drawer-end`。

我们：modal 已有「移动端底部弹窗 / 全屏页面 / 确认对话框 / 轻量确认气泡」4 条；drawer 已有「底部筛选抽屉 / 侧滑推开页面」2 条。

判定：**待定**。缺的是「侧边 sheet」（从右侧滑出的详情/表单面板），但它和 drawer 的「侧滑推开页面」边界不清，先不补，等有真实页面范式需求再定。

### Parts

daisyUI：`card-title / card-body / card-actions`、`modal-box / modal-action / modal-backdrop`、`drawer-side / drawer-content / drawer-overlay`。

我们：P0 刚给 16 个组件补了 `parts`（部件 + 角色 + 职责）。判定：**已对齐**，可以把 daisyUI 的 part 名补进命名对照表（现有 6 个体系，加一个成本很低）。

### 组件专属形态

| daisyUI | 我们的对应 | 判定 |
| --- | --- | --- |
| `tabs-box / tabs-border / tabs-lift` | tabs 只有「图文标签」1 条变体 | **建议补**：boxed、lift 各一条，补齐容器形态维度 |
| `card-side` | card 有「图文叠层」「横向滑动」 | 已覆盖，不补 |
| `table-pin-rows / table-pin-cols` | `table-sticky-column` 的 features 已含「表头吸顶」 | 已覆盖，不补 |
| `modal-open`、`is-drawer-open`、`tab-active` | 状态矩阵 + 变体预览已表达 | 实现细节，不补 |
| `join / indicator / swap / mask` | 无对应 | 组合工具类，不属于组件语义，不补 |

## 五、差异清单

### 建议补（5 条，成本低、判定明确）

| # | 内容 | 类型 | 落点 | 理由 |
| --- | --- | --- | --- | --- |
| 1 | `button-block` 全宽按钮 | option / 形态 | `options.ts` | 移动端主操作刚需 |
| 2 | `input-block` 全宽输入 | option / 形态 | `options.ts` | 同上 |
| 3 | `table-loading` 骨架行 | option / 状态 | `options.ts` | 与 `button-loading`、`table-empty` 对称，补状态完整性 |
| 4 | tabs `boxed` 盒式容器 | 变体 / container | `variants.ts` | 对齐 `tabs-box`，补齐 tabs 的容器维度 |
| 5 | tabs `lift` 上浮标签 | 变体 / container | `variants.ts` | 对齐 `tabs-lift`，与 boxed 二选一 |

### 建议不补（5 条，避免模型走歪）

| # | 内容 | 理由 |
| --- | --- | --- |
| 1 | 逐实例 8 语义色 | 与「风格决定颜色」冲突；应做成语义令牌，不是开关 |
| 2 | `dash` 描边风格 | 与 20 种风格的描边/圆角耦合，横切会互相打架 |
| 3 | xs–xl 五档尺寸 | 每条都要配预览，收益低；compact + default 足够 |
| 4 | `modal-toggle`、`drawer-open` 等工具类 | 是实现细节，不是设计决策 |
| 5 | `join / indicator / swap / mask` | 组合工具类，不属于单组件语义 |

### 待定（3 条，需要先定边界）

| # | 内容 | 卡在哪 |
| --- | --- | --- |
| 1 | 强调层级 solid / soft / outline / ghost | 是枚举不是布尔，需要新字段；先写指南 |
| 2 | 侧边 sheet / `drawer-end` | 与 drawer「侧滑推开页面」边界不清 |
| 3 | 4 个语义色令牌（success / warning / danger / info） | 继承风格主色派生，还是固定四色，需先做对比度验证 |

## 六、结构性缺口（比缺某个修饰类更重要）

1. **两套「密度」**：`designVariants.family` 有 `density`，`componentOptions.category` 也有 `density`，同名不同义。三轴收敛后，可选项侧不再有 density。
2. **三个 compact 分居两类**：button / input / card 在 `size`，table 在 `density`。同类内容分裂是分类噪声的直接证据。
3. **可选项能表达「互斥」，不能表达「前提」**：`conflictsWith` 与 `excludesVariantIds` 都已存在并在向导里生效，但没有任何字段说明「这个选项什么时候才有意义」——`table-sticky-column` 需要横向溢出，`navbar-immersive` 需要头图。目前只能写在 summary 里，向导无法据此禁用或提示。
4. **语义色没有令牌位**：20 个风格只定义 primary，`danger` 落到 Tailwind 红。这是唯一一个「越补 option 越乱」的缺口，应优先于内容扩充。

## 七、下一步

| 期 | 内容 | 风险 | 验收 |
| --- | --- | --- | --- |
| P1.1 | 分类收敛：`OptionCategory` 改三轴，标签改「形态 / 状态 / 能力」，Wizard 与详情页同步 | 低（只改标签与类型） | typecheck / test 通过，任意组件详情的可选项标签正确 |
| P1.2 | 补 5 条内容：2 个 block、1 个表格加载、2 个 tabs 容器变体 | 低（增量） | 每个新条目有预览、有提示词、进 catalog |
| P1.3 | 语义色令牌：`StyleTokens` 加 success / warning / danger / info | 中（20 个风格都要给值） | 20 个风格下错误态与危险按钮对比度 ≥ 3:1 |

P1.1 是纯收敛，建议先做；P1.2 与 P1.3 可以并行。

## 八、来源

- daisyUI Button：https://daisyui.com/components/button/
- daisyUI Card：https://daisyui.com/components/card/
- daisyUI Table：https://daisyui.com/components/table/
- daisyUI Tab：https://daisyui.com/components/tab/
- daisyUI Alert：https://daisyui.com/components/alert/
- daisyUI Badge：https://daisyui.com/components/badge/
- daisyUI Modal：https://daisyui.com/components/modal/
- daisyUI Drawer：https://daisyui.com/components/drawer/
- daisyUI Input：https://daisyui.com/components/input/
- daisyUI Toggle：https://daisyui.com/components/toggle/

## 九、落地状态（2026-12-03）

| 审计结论 | 落地情况 |
| --- | --- |
| 补：button 全宽 | 已加 `button-block`（形态），预览为默认 vs 全宽对比 |
| 补：input 全宽 | 已加 `input-block`（形态） |
| 补：table 加载 | 已加 `table-loading`（状态），骨架行与真实表格同高 |
| 补：tabs 盒式 / 上浮 | 已加 `tabs-boxed`、`tabs-lift` 两个容器变体 |
| 补：语义色令牌 | `StyleTokens` 增 `success` / `warning` / `danger` / `info`，20 风格按明度分浅深两套，最低对比度 4.01 |
| 结构性缺口：两套 density | 未动，属于组件级 vs 表格级的命名冲突，留待下一期 |
| 结构性缺口：compact 分裂 | 同上，先保持 `compact` 与 `table-compact` 并存 |
| 结构性缺口：选项无「前提」字段 | 未实现，方案见 `DEVELOPMENT-PLAN.md` 第四节 |
| 待定：强调层级枚举 | 未动，判定为枚举而非开关 |
| 待定：侧边 sheet | 未动，等真实页面范式需求 |
