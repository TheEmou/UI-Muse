# UI Muse 扩展开发计划（第一轮）

> 制定日期：2026-12-02
> 基线提交：`45f6865`
> 目标：在现有数据驱动架构上，补齐高频组件、关键变体、状态/尺寸/可访问性能力与两种可落地的新风格，并保持预览、英文文案、内容文档和校验脚本同步。

## 一、基线核对

| 维度 | 当前值 | 说明 |
| --- | ---: | --- |
| 组件 | 79 | 8 个分类，移动端 11 个 |
| 形态变体 | 48 | 只覆盖 29 个组件，集中在导航、反馈与卡片 |
| 可选项 | 33 | `CONTENT.md` 与数据一致；选项只覆盖 17 个组件 |
| 设计风格 | 15 | 已有 Material、Fluent、Apple HIG、Swiss 等体系 |
| 风格配色组 | 42 | 每个风格 2–4 组，只替换强调色 |

结论：下一阶段不应继续平铺基础控件。更有效的补法是三条线并行——**自适应导航**（同一组件跨手机/平板/桌面换形态）、**数据编辑**（从“展示数据”走到“就地修改”）、**移动原生选择与手势**。同时把状态、尺寸、可访问性从“散落在变体里的个别做法”提升为可叠加的通用能力。

## 二、第一轮范围

### 1. 新增组件（6 个）

| 组件 | ID | 分类 | 定位 |
| --- | --- | --- | --- |
| Field | `field` | form / input | 标签、必填、帮助文本、错误文本的标准字段外壳，解决“每个表单各画一套 label”的问题 |
| Textarea | `textarea` | form / input | 多行文本、字数计数、自适应高度，补齐 Input 之外的长文本录入 |
| Toolbar | `toolbar` | navigation / actions | 页面级高频动作容器，支持标题、返回、主/次操作与溢出菜单 |
| Transfer | `transfer` | data / collection | 左右双栏穿梭选择，处理权限、成员、字段映射等批量分配 |
| AutoComplete | `autocomplete` | form / advanced | 输入即筛选的候选建议；与 Combobox 的边界是“是否允许自由输入新值” |
| ImageViewer | `imageviewer` | data / collection | 大图查看、缩放、切换、下载与关闭，补齐图片类内容的详情态 |

已确定的产品边界：

- `Field` 与 `Textarea` 拆成两个组件：前者是字段布局外壳，后者是具体输入控件；`Field` 可包裹 Input / Select / Textarea。
- `Toolbar` 不拆 `BottomAppBar`：第一轮先把“顶部/内容区动作条”做清楚，底部应用栏作为第二轮候选。
- `AutoComplete` 不拆 `Mentions`：两者共享候选浮层，但提及组件需要富文本锚点，第一轮不引入编辑器依赖。
- `ImageViewer` 放 `data` 而不是 `feedback`：它的主职责是查看内容，不是反馈状态。

### 2. 新增变体（7 个）

| 变体 | ID | 所属组件 | 家族 | 解决的问题 |
| --- | --- | --- | --- | --- |
| 侧边导航轨 | `tabbar-rail` | bottomtabbar | shape | 平板/桌面上把底栏转为左侧 rail，选中态与角标保持一致 |
| Bento 便当格 | `card-bento` | card | container | 用不等宽格网组织多张卡片，形成仪表盘式首页 |
| 指标卡 | `card-stat` | card | density | 大数字 + 趋势 + 辅助说明，替代“把 Statistic 硬塞进普通卡片” |
| 轻量确认气泡 | `modal-popconfirm` | modal | context | 在触发按钮旁弹出气泡确认，不遮挡整页，适合低风险即时操作 |
| 底部选择面板 | `select-sheet` | select | container | 移动端把下拉改为底部面板，选项多时仍可搜索 |
| 消息带操作 | `message-action` | message | context | 提示中带“撤销/重试/查看”动作，解决一次性提示无法补救 |
| 设置列表 | `list-settings` | list | context | 分组设置项、右侧值/开关/箭头，覆盖“我的/设置”页 |

变体 ID 已与现有 `tabbar-*`、`card-*`、`table-*`、`select-*`、`message-*`、`list-*` 做冲突检查。

### 3. 新增可选项（10 个，含 3 个新分类）

`OptionCategory` 扩展为 `state | size | accessibility` 三个新分类，和原有 `input / density / data / motion / content` 并存。

**数据能力**

- `table-inline-edit`：表格单元格点击就地编辑，Enter 保存、Esc 取消，不打开弹窗也不离开列表。

**状态完整性**

- `button-loading`：按钮加载中，保留宽度、禁用重复提交、提供 `aria-busy`。
- `input-error`：字段错误态，红色边界 + 错误文本 + `aria-invalid`。
- `table-empty`：表格空态，区分“无数据”和“筛选无结果”，提供恢复动作。

**尺寸 / 密度**

- `button-compact`：28–32px 高度的紧凑按钮，用于工具栏与表格行。
- `input-compact`：30–32px 高度的紧凑输入，用于筛选条与高密度表单。
- `card-compact`：缩小内边距与标题字号，一屏放更多卡片。

**可访问性**

- `button-focus-ring`：2px 焦点环 + 2px offset，键盘可见、鼠标不打扰。
- `tabs-focus-ring`：roving tabindex + 方向键切换 + 焦点环。
- `icon-touch-target`：视觉 16–20px，热区至少 44×44px，移动端不靠“点得准”。

### 4. 新增风格（2 个）

| 风格 | ID | 分类 | 关键令牌与预览策略 |
| --- | --- | --- | --- |
| M3 Expressive | `m3-expressive` | system | 动态色、强调字阶、更大胆的形状库、弹簧动效。现有 `StyleTokens` 没有 shape/motion token，第一轮用“大圆角 + 高饱和 primarySoft + `motion: expressive` + 预览中的形变/弹簧类名”做静态近似；完整动效令牌放第二轮 |
| Editorial Serif | `editorial` | aesthetic | 暖纸底、衬线大标题、无衬线正文、62ch 阅读宽度、发丝线、非对称栏。通过 `fontHead` 衬线栈、低饱和暖色、细描边与更宽的字距表达；通用 `StylePagePreview` 可自动继承 |

配色组：每个新风格补 2 组强调色，保持“换色不换骨”。

## 三、实施拆分

### A. 类型与数据

1. `src/types/index.ts`：`OptionCategory` 增加 `state | size | accessibility`。
2. `src/data/categories.ts`：`navigation` 下增加 `actions` 子分类，供 Toolbar 使用。
3. `src/data/components.ts`：新增 6 个组件，补全 `aliases / platforms / complexity / description / useCases / relatedComponents / naming / anatomy`。
4. `src/data/variants.ts`：新增 7 个变体，家族分布为 shape +1、container +2、density +1、context +3。
5. `src/data/options.ts`：新增 10 个可选项，含 `promptLine / features / category / platforms / tags`。
6. `src/data/styles.ts`：新增 2 个风格，补全 tokens、accessibility、motion、bestFor、avoid、representatives、fontHint、stage。
7. `src/data/stylePalettes.ts`：新增 4 组配色。

### B. 预览

1. `src/components/preview/general.tsx`：`field`、`textarea`、`autocomplete`。
2. `src/components/preview/data.tsx`：`toolbar`、`transfer`、`imageviewer`。
3. `src/components/preview/variants.tsx`：7 个变体预览。
4. `src/components/preview/options.tsx`：10 个可选项预览。
5. 所有预览沿用 `--pv-*` CSS 变量与 `m('中文','English')`，不引入图片依赖或第三方组件库。

### C. 英文与界面文案

1. `src/data/en/components.ts`：6 个组件的 description / useCases / anatomy。
2. `src/data/en/variants.ts`：7 个变体的 summary / features / behaviors。
3. `src/data/en/options.ts`：10 个可选项的 summary / features / promptLine。
4. `src/data/en/styles.ts`：2 个风格的 tagline / description / features / keywords / bestFor / avoid / fontHint。
5. `src/i18n/labels.ts`：新增 optionCategory 的中英文标签。
6. 组件名、变体名、选项名本身已带 `nameEn`，无需改界面组件。

### D. 文档与校验

1. `CONTENT.md`：更新总数、分类计数、风格表、变体表、可选项表，并核对可选项基线计数与数据一致。
2. `EXPANSION-PLAN.md`：本文件，记录范围、决策与第二轮候选。
3. `npm run check`：类型检查 + 内容校验 + 构建。内容校验会强制“每条数据必须有同名预览、每个预览必须有对应数据”。
4. UI 验收：桌面 1500px 与移动端各看一次组件库、变体库、组件详情、风格页；重点检查中文主标题、预览不溢出、筛选分类新增后仍可用。

## 四、验收口径

- 数据计数：组件 85、变体 55、可选项 43、风格 17、配色组 46。
- 每个新增条目在中文和英文界面都有可读文案，英文缺省不得直接显示中文。
- 每个新增组件至少有一个可辨识的预览；变体与可选项预览必须表达“和默认做法差在哪”。
- 新增分类在筛选器、详情页 badge、向导选项分组中都能正确显示中英文。
- `npm run check` 通过，构建产物可正常打开。
- 不引入新运行时依赖；不破坏现有 79 个组件的预览与配方生成。

## 五、第二轮候选（本轮不做）

| 方向 | 候选 | 延后原因 |
| --- | --- | --- |
| 数据编辑 | `table-tree`、`datepicker-inline`、`input-group` | 需要树形展开、日历内联与组合输入的新预览骨架 |
| 移动原生 | `IndexBar`、`NumberKeyboard`、`PasscodeInput`、`FloatingPanel` | 涉及手势、软键盘与安全输入，需单独做交互验收 |
| 长列表 | `VirtualList`、`SortableList` | 需要滚动容器与拖拽排序，预览成本高于普通静态组件 |
| 材质 | Liquid Glass | 需要 surface / refraction / motion / fallback 四组令牌，当前 `StyleTokens` 不足以表达 |
| 风格 | Quiet Luxury、Techno Minimal、Claymorphism、Y2K/Acid Chrome | 先观察本轮 M3 Expressive 与 Editorial Serif 的采用情况，再决定是否继续扩风格库 |

## 六、执行顺序

1. 计划文档（本文件）。
2. 类型与数据。
3. 预览实现。
4. 英文与 i18n。
5. 文档计数。
6. `npm run check`。
7. 桌面/移动端截图验收。
8. 提交并推送 Gitee / GitHub，确认 Pages 部署。

## 七、第一轮执行结果（2026-12-02）

- 数据已落地：85 组件 / 55 变体 / 43 可选项 / 17 风格 / 46 组配色。
- `npm run check` 通过：typecheck、内容校验、生产构建均无错误。
- 6 个组件、7 个变体、10 个可选项、2 个风格均有中文与英文示意；新增变体标签已补英文词表。
- 按分类校正：`table-inline-edit` 归入表格可选项，`modal-popconfirm` 作为 Modal 的轻量确认变体。
- 桌面 1500px 验收组件库、Textarea / Button / Transfer 详情、Card / BottomTabBar 变体、风格列表与 M3 / Editorial 详情；移动 390px 复拍 Transfer，页面无横向溢出，控制台无错误。
- 验收中补了两个布局修复：组件详情主栏加 `min-w-0`，避免 17 个风格缩略图撑宽页面；变体卡加 `relative`，避免屏读文本逃出横向滚动容器。

