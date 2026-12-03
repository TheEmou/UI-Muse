# UI Muse Design Catalog

本目录由项目内容数据自动生成，是 Skill 的内置参考源。Agent 应直接依据本文件推荐，无需先浏览网页；把对应 URL 交给用户点击即可查看示例。

站点基础地址：https://theemou.github.io/UI-Muse/

## 快速选择索引

- 移动应用：页面范式 + mobile 分类组件 + 形态变体 + 手势/滚动交互 + 状态矩阵。
- Web 页面或表单：页面范式 + form/business 分类组件 + 变体 + 异步/焦点交互 + 错误与加载状态。
- 风格推荐：先匹配 audience、brand adjectives、platform、density，再比较 2–3 个风格的 bestFor 与 avoid。
- 组件增强：先读组件 description/useCases，再读同名组件的 variants/options/interactions，选择最小有效改动。
- 落地检查：结合 states 与 guidelines 补齐加载、错误、空状态、键盘、触控和动效边界。

内容数量：85 组件 / 20 风格 / 57 变体 / 46 可选项 / 21 交互 / 9 状态 / 9 页面范式 / 46 指南。

## 组件

### 通用组件 / General

- `button` — **Button / 按钮** — Web / iOS / Android — 触发即时操作的基础控件，通过类型、尺寸与状态传达操作优先级。 别名：Btn; 操作按钮; 基础按钮; Action Button；适用：表单提交; 对话框确认; 页面主行动点。[示例](https://theemou.github.io/UI-Muse/component/button)
- `icon` — **Icon / 图标** — Web / iOS / Android — 以小尺寸图形表达概念或动作，与文字配合时可显著提升识别效率。 别名：图标; Glyph; Symbol; SVG Icon；适用：导航项标识; 操作按钮内嵌; 状态提示。[示例](https://theemou.github.io/UI-Muse/component/icon)
- `typography` — **Typography / 排版** — Web — 标题、正文、辅助文字的层级组合，决定页面信息的阅读顺序。 别名：Text; 文字; Heading; Paragraph；适用：页面标题体系; 长文正文; 辅助说明文字。[示例](https://theemou.github.io/UI-Muse/component/typography)
- `link` — **Link / 链接** — Web / iOS / Android — 跳转到其他页面或锚点的行内元素，与按钮的区别在于不强调操作结果。 别名：Anchor Text; 超链接; 文字链接；适用：正文内跳转; 协议与帮助文档; 次级操作入口。[示例](https://theemou.github.io/UI-Muse/component/link)
- `divider` — **Divider / 分割线** — Web — 用一条线或一段留白在视觉上切分内容区块，降低信息混淆。 别名：Separator; 分隔线; 横线；适用：列表项分隔; 表单分组; 内容章节切换。[示例](https://theemou.github.io/UI-Muse/component/divider)

### 布局组件 / Layout

- `grid` — **Grid / 栅格** — Web — 基于 12 / 24 列切分的响应式布局系统，用列宽表达内容权重。 别名：Row/Col; 栅格系统; Columns; Layout Grid；适用：响应式页面骨架; 卡片瀑布流; 表单两栏布局。[示例](https://theemou.github.io/UI-Muse/component/grid)
- `layout` — **Layout / 布局** — Web / iOS / Android — 页面级容器，把 Header、Sidebar、Content、Footer 组合成可复用的骨架。 别名：Scaffold; 页面框架; Shell；适用：中后台主框架; 移动端页面骨架; 文档站结构。[示例](https://theemou.github.io/UI-Muse/component/layout)
- `space` — **Space / 间距** — Web — 为子元素设置统一间距的容器，避免手写 margin 造成节奏混乱。 别名：Spacing; Gap; Stack; 间隔；适用：按钮组排列; 表单项纵向堆叠; 行内标签间隔。[示例](https://theemou.github.io/UI-Muse/component/space)
- `container` — **Container / 容器** — Web — 限制内容最大宽度并水平居中的容器，保证超宽屏下的阅读行宽。 别名：Wrapper; 内容容器; Max Width；适用：官网内容区; 文档正文; 活动页。[示例](https://theemou.github.io/UI-Muse/component/container)
- `card` — **Card / 卡片** — Web / iOS / Android — 把相关信息聚合在一个可感知边界的表面内，是网格视图的基本单元。 别名：Panel; Tile; 卡片容器; Surface；适用：商品卡片; 统计卡片; 内容预览。[示例](https://theemou.github.io/UI-Muse/component/card)
- `collapse` — **Collapse / 折叠面板** — Web / iOS / Android — 通过标题控制内容显隐，在有限空间内组织多组信息，并允许一个或多个面板同时展开。 别名：Accordion; 折叠容器; Expandable Panel; 手风琴；适用：FAQ 问答; 表单分区; 详情分组。[示例](https://theemou.github.io/UI-Muse/component/collapse)

### 表单组件 / Form

- `input` — **Input / 输入框** — Web / iOS / Android — 接收单行文本的基础控件，通过前后缀、清除与校验态扩展能力。 别名：TextField; Text Input; 文本框; 单行输入；适用：登录表单; 搜索框; 数值录入。[示例](https://theemou.github.io/UI-Muse/component/input)
- `select` — **Select / 选择器** — Web / iOS / Android — 从有限选项中挑一个或多个值，用浮层承载候选列表以节省空间。 别名：Dropdown Select; 下拉选择; ComboBox; Picker；适用：地区选择; 标签多选; 筛选条件。[示例](https://theemou.github.io/UI-Muse/component/select)
- `radio` — **Radio / 单选框** — Web / Android — 在一组互斥选项中只允许选中一个，选项少时优于 Select。 别名：单选; Radio Button; 单选项；适用：性别/类型选择; 支付方式; 单选问卷。[示例](https://theemou.github.io/UI-Muse/component/radio)
- `checkbox` — **Checkbox / 复选框** — Web / Android — 在一组选项中允许选中任意多个，支持半选态表达父级聚合状态。 别名：多选; Check Box; 勾选框；适用：权限配置; 多选筛选; 协议同意。[示例](https://theemou.github.io/UI-Muse/component/checkbox)
- `switch` — **Switch / 开关** — Web / iOS / Android — 即时生效的二元状态切换，不需要「保存」就能改变系统行为。 别名：Toggle; 开关按钮; Toggle Switch；适用：设置项开关; 暗黑模式切换; 功能启停。[示例](https://theemou.github.io/UI-Muse/component/switch)
- `datepicker` — **DatePicker / 日期选择器** — Web / iOS / Android — 通过日历浮层选择日期或区间，替代手写格式带来的校验成本。 别名：Calendar Picker; 日期选择; Date Picker；适用：时间范围筛选; 预约日期; 生日录入。[示例](https://theemou.github.io/UI-Muse/component/datepicker)
- `timepicker` — **TimePicker / 时间选择器** — Web / iOS / Android — 以时/分/秒滚轮或列表完成时间录入，常与日期组合成时间范围。 别名：Time Select; 时间选择; Clock Picker；适用：会议时间; 营业时段; 任务截止时间。[示例](https://theemou.github.io/UI-Muse/component/timepicker)
- `upload` — **Upload / 上传** — Web — 选择或拖拽文件上传，需要覆盖进度、失败重试与文件列表管理。 别名：File Upload; 文件上传; Dragger; Attachment；适用：头像上传; 批量导入; 附件提交。[示例](https://theemou.github.io/UI-Muse/component/upload)
- `form` — **Form / 表单** — Web — 负责字段布局、校验、提交与错误提示的容器，是业务录入的中枢。 别名：Form Layout; 表单容器; Field Group；适用：登录注册; 信息编辑; 条件配置。[示例](https://theemou.github.io/UI-Muse/component/form)
- `slider` — **Slider / 滑块** — Web / iOS / Android — 在连续或离散区间内拖动取值，适合强调「相对程度」的参数。 别名：Range; 滑动条; 拖动选择；适用：音量/亮度; 价格区间; 阈值设置。[示例](https://theemou.github.io/UI-Muse/component/slider)
- `rate` — **Rate / 评分** — Web / iOS — 以星形图标表达评价等级，常用于内容质量与满意度的轻量反馈。 别名：Rating; 星级评分; Stars；适用：商品评价; 满意度打分; 内容收藏分级。[示例](https://theemou.github.io/UI-Muse/component/rate)
- `colorpicker` — **ColorPicker / 颜色选择器** — Web — 提供色板、色相条与取色器，让用户在可视化界面里完成颜色录入。 别名：Color Picker; 取色器; 调色板；适用：主题配色; 图表配色; 设计工具。[示例](https://theemou.github.io/UI-Muse/component/colorpicker)
- `inputnumber` — **InputNumber / 数字输入框** — Web / iOS / Android — 专门录入数值的输入控件，可通过步进按钮、精度与范围限制减少输入错误。 别名：Number Input; 数值输入; 数字步进器; Numeric Field；适用：商品数量; 价格与预算; 参数配置。[示例](https://theemou.github.io/UI-Muse/component/inputnumber)
- `combobox` — **Combobox / 组合框** — Web — 把文本输入与候选列表合为一体的选择控件，适合选项较多或允许输入新值的场景。 别名：Autocomplete; 可搜索选择器; Editable Select; 自动补全；适用：搜索表单字段; 标签快速选择; 城市自动补全。[示例](https://theemou.github.io/UI-Muse/component/combobox)
- `treeselect` — **TreeSelect / 树选择器** — Web — 在树形结构中选择一个或多个节点，用层级路径解决大量同级选项的定位问题。 别名：Tree Select; 层级选择; 树形下拉; Hierarchy Picker；适用：部门选择; 资源目录选择; 多级权限配置。[示例](https://theemou.github.io/UI-Muse/component/treeselect)
- `cascader` — **Cascader / 级联选择器** — Web / iOS / Android — 按父子数据逐级展开选项，用明确路径表达省市区、分类等具有从属关系的值。 别名：Cascade Select; 联动选择; 多级联动; Nested Picker；适用：省市区选择; 商品分类; 组织与项目路径。[示例](https://theemou.github.io/UI-Muse/component/cascader)
- `field` — **Field / 表单字段** — Web / iOS / Android — 把标签、必填标记、输入控件、帮助文本与错误文本组合成一个标准字段，统一表单的纵向节奏。 别名：FormField; Form Item; 字段容器; Label Wrapper；适用：登录与注册表单; 设置项字段组; 带校验提示的业务表单。[示例](https://theemou.github.io/UI-Muse/component/field)
- `textarea` — **Textarea / 多行文本框** — Web / iOS / Android — 承接多行文本录入，支持自适应高度、字数计数与轻量格式提示，是备注、描述与反馈场景的基础控件。 别名：Text Area; 多行输入; 长文本输入; Multiline Input；适用：订单备注; 内容描述; 意见反馈。[示例](https://theemou.github.io/UI-Muse/component/textarea)
- `autocomplete` — **AutoComplete / 自动补全** — Web / iOS / Android — 在输入过程中实时给出候选建议，帮助用户快速补全城市、标签或命令；与组合框的区别是不强制从候选值中选择。 别名：Typeahead; Suggest; 输入建议; 自动完成；适用：城市与地址补全; 标签快速录入; 命令与搜索建议。[示例](https://theemou.github.io/UI-Muse/component/autocomplete)

### 数据展示 / Data Display

- `table` — **Table / 表格** — Web — 以行列结构展示结构化数据，支持排序、筛选、选择与分页等交互。 别名：Data Grid; DataTable; 数据表格; 列表格；适用：后台列表; 报表数据; 批量操作。[示例](https://theemou.github.io/UI-Muse/component/table)
- `list` — **List / 列表** — Web / iOS / Android — 纵向排列同类条目，用分隔与内边距保持扫描节奏，比表格更宽松。 别名：Item List; ListView; 列表视图；适用：消息列表; 设置项; 搜索结果。[示例](https://theemou.github.io/UI-Muse/component/list)
- `descriptions` — **Descriptions / 描述列表** — Web — 以键值对形式陈列对象的静态属性，适合详情页的信息概览区。 别名：Definition List; 键值对; 详情信息；适用：订单详情; 用户资料; 设备信息。[示例](https://theemou.github.io/UI-Muse/component/descriptions)
- `tag` — **Tag / 标签** — Web / iOS / Android — 用小块色彩容器给内容打上分类或状态标记，可关闭可点选。 别名：Chip; Badge Tag; 标记; 标签块；适用：状态标注; 分类筛选; 关键词展示。[示例](https://theemou.github.io/UI-Muse/component/tag)
- `badge` — **Badge / 徽标** — Web / iOS / Android — 附着在图标或头像上的小数量/红点，用来提示未读或状态变化。 别名：Badge Number; 角标; 红点; Notification Dot；适用：消息未读数; 新功能提示; 订单状态。[示例](https://theemou.github.io/UI-Muse/component/badge)
- `avatar` — **Avatar / 头像** — Web / iOS / Android — 代表人的图形标识，支持图片、文字缩写与图标三种回退形态。 别名：User Avatar; 用户头像; Profile Image；适用：用户资料; 评论区; 协作在线状态。[示例](https://theemou.github.io/UI-Muse/component/avatar)
- `image` — **Image / 图片** — Web / iOS / Android — 带加载占位、失败回退与预览能力的图片容器，是内容型产品的核心元素。 别名：Picture; Img; 图片容器; Thumbnail；适用：商品图; 相册; 文章封面。[示例](https://theemou.github.io/UI-Muse/component/image)
- `progress` — **Progress / 进度条** — Web / iOS / Android — 把任务的完成比例转化成可感知的长度或圆环，降低等待焦虑。 别名：Progress Bar; 进度指示器; Loading Bar；适用：文件上传; 任务完成度; 容量占用。[示例](https://theemou.github.io/UI-Muse/component/progress)
- `skeleton` — **Skeleton / 骨架屏** — Web / iOS / Android — 在数据到达前用灰色块预演布局，减少加载完成时的视觉跳动。 别名：Skeleton Screen; 占位图; Placeholder；适用：列表首屏; 详情页加载; 卡片占位。[示例](https://theemou.github.io/UI-Muse/component/skeleton)
- `statistic` — **Statistic / 统计数值** — Web — 突出展示一个关键指标及其趋势，常用于看板顶部概括区。 别名：Number Card; 指标卡; KPI；适用：GMV 看板; 活跃用户; 同比环比。[示例](https://theemou.github.io/UI-Muse/component/statistic)
- `calendar` — **Calendar / 日历** — Web / iOS / Android — 以月/周网格铺开时间维度，可在日期格内承载事件与标记。 别名：Date Calendar; 月历; 日程视图；适用：日程管理; 排班表; 内容日历。[示例](https://theemou.github.io/UI-Muse/component/calendar)
- `timeline` — **Timeline / 时间轴** — Web — 按时间顺序串联事件节点，用连线与圆点表达流程与状态。 别名：Activity Feed; 动态流; 时间线；适用：审批记录; 物流跟踪; 版本日志。[示例](https://theemou.github.io/UI-Muse/component/timeline)
- `tree` — **Tree / 树形控件** — Web / iOS / Android — 用展开、收起与缩进表达父子层级，适用于目录、组织和权限等结构化数据。 别名：Tree View; 层级列表; 目录树; Hierarchical List；适用：文件目录; 组织架构; 权限与资源浏览。[示例](https://theemou.github.io/UI-Muse/component/tree)
- `carousel` — **Carousel / 轮播图** — Web / iOS / Android — 在同一区域循环展示一组内容，通过切换控件与位置指示帮助用户浏览并列信息。 别名：Slideshow; 轮播容器; Slide; Banner Carousel；适用：首页活动横幅; 作品与商品展示; 功能推荐。[示例](https://theemou.github.io/UI-Muse/component/carousel)
- `transfer` — **Transfer / 穿梭框** — Web — 用左右两栏表达“可选”和“已选”，通过中间操作批量移动条目，适合权限、成员与字段映射。 别名：Shuttle; Transfer List; 穿梭选择; 双栏选择；适用：角色权限分配; 项目成员添加; 字段映射配置。[示例](https://theemou.github.io/UI-Muse/component/transfer)
- `imageviewer` — **ImageViewer / 图片查看器** — Web / iOS / Android — 在遮罩层中放大查看图片，提供缩放、切换、下载与关闭，让缩略图之外的细节可被检查。 别名：Lightbox; Image Preview; 大图预览; 图片灯箱；适用：商品图放大; 相册与作品浏览; 凭证与票据查看。[示例](https://theemou.github.io/UI-Muse/component/imageviewer)

### 导航组件 / Navigation

- `menu` — **Menu / 导航菜单** — Web / iOS / Android — 承载信息架构的层级导航，支持展开收起、选中与多级嵌套。 别名：Nav; Sidebar Menu; Navigation; 菜单栏；适用：中后台侧边栏; 官网顶部导航; 移动端抽屉导航。[示例](https://theemou.github.io/UI-Muse/component/menu)
- `tabs` — **Tabs / 标签页** — Web / iOS / Android — 在同一上下文中切换并列视图，降低页面跳转带来的上下文丢失。 别名：Tab; Segmented Tabs; 页签; 选项卡；适用：详情页分栏; 设置分组; 数据视图切换。[示例](https://theemou.github.io/UI-Muse/component/tabs)
- `breadcrumb` — **Breadcrumb / 面包屑** — Web — 展示当前页面在信息层级中的路径，提供快速向上回溯的入口。 别名：Breadcrumbs; 路径导航; 面包屑导航；适用：多层级详情页; 文件目录; 帮助中心。[示例](https://theemou.github.io/UI-Muse/component/breadcrumb)
- `pagination` — **Pagination / 分页** — Web — 把长列表切分为离散页面，提供页码、跳转与每页条数控制。 别名：Pager; Page Navigation; 页码；适用：表格分页; 搜索结果翻页; 文章归档。[示例](https://theemou.github.io/UI-Muse/component/pagination)
- `steps` — **Steps / 步骤条** — Web / iOS — 把多步任务拆成可感知的阶段，让用户知道进度与剩余步骤。 别名：Stepper; Wizard; 流程条；适用：下单流程; 注册引导; 审批流。[示例](https://theemou.github.io/UI-Muse/component/steps)
- `dropdown` — **Dropdown / 下拉菜单** — Web / iOS / Android — 点击或悬停后浮出操作列表，收纳次要操作以保持界面整洁。 别名：Menu Overlay; 下拉框; Context Menu; Action Menu；适用：行内更多操作; 头像菜单; 右键菜单。[示例](https://theemou.github.io/UI-Muse/component/dropdown)
- `anchor` — **Anchor / 锚点** — Web — 随页面滚动高亮当前章节，实现长文档内的快速定位与跳转。 别名：AnchorLink; TOC; 目录导航; Scrollspy；适用：长文目录; 设置页章节; API 文档。[示例](https://theemou.github.io/UI-Muse/component/anchor)
- `commandpalette` — **CommandPalette / 命令面板** — Web — 通过关键词与键盘操作集中访问页面、功能和命令，减少多层级导航与记忆成本。 别名：Command Menu; 快捷命令; 全局搜索面板; Spotlight；适用：全局快速跳转; 执行快捷命令; 搜索组件与文档。[示例](https://theemou.github.io/UI-Muse/component/commandpalette)
- `toolbar` — **Toolbar / 工具栏** — Web / iOS / Android — 把页面级高频动作集中到一条横栏中，用主操作、次级操作与溢出菜单建立清晰的动作优先级。 别名：Action Bar; 操作栏; Top App Bar; Command Bar；适用：列表页批量操作; 编辑器顶部动作; 详情页返回与分享。[示例](https://theemou.github.io/UI-Muse/component/toolbar)

### 反馈组件 / Feedback

- `modal` — **Modal / 对话框** — Web / iOS / Android — 打断当前流程以获取确认或完成子任务，需要严格管理焦点与关闭路径。 别名：Dialog; 弹窗; Popup; Alert Dialog；适用：删除确认; 表单弹窗; 详情预览。[示例](https://theemou.github.io/UI-Muse/component/modal)
- `drawer` — **Drawer / 抽屉** — Web / iOS — 从边缘滑出的面板，容纳比对话框更复杂的内容而不完全打断上下文。 别名：Side Panel; Sheet; 侧滑面板; 侧边栏；适用：筛选面板; 详情侧栏; 移动端菜单。[示例](https://theemou.github.io/UI-Muse/component/drawer)
- `message` — **Message / 消息提示** — Web / iOS / Android — 顶部短暂出现的轻量反馈，用来自动告知操作结果，不打断用户。 别名：Toast; Snackbar; 全局提示; 轻提示；适用：保存成功; 复制提示; 网络异常。[示例](https://theemou.github.io/UI-Muse/component/message)
- `notification` — **Notification / 通知** — Web / iOS / Android — 带标题与描述的角标通知，可承载操作按钮，适合稍重要的异步事件。 别名：Toast Notification; 通知提醒; Banner Alert；适用：系统公告; 审批提醒; 版本更新。[示例](https://theemou.github.io/UI-Muse/component/notification)
- `popover` — **Popover / 气泡卡片** — Web — 点击触发的富内容浮层，可放按钮与表单，比 Tooltip 承载更多信息。 别名：Popover Card; 气泡框; 浮层卡片；适用：快捷操作; 用户信息卡; 颜色设置。[示例](https://theemou.github.io/UI-Muse/component/popover)
- `tooltip` — **Tooltip / 文字提示** — Web — 悬停时出现的纯文字解释，用于补充图标含义或被截断的内容。 别名：Hint; Title; 气泡提示; 悬停提示；适用：图标释义; 截断文本展开; 快捷键说明。[示例](https://theemou.github.io/UI-Muse/component/tooltip)
- `loading` — **Loading / 加载** — Web / iOS / Android — 用旋转或脉冲动画表达「正在处理」，需要控制展示延迟避免闪烁。 别名：Spinner; Loader; Loading Indicator; 加载中；适用：按钮提交中; 页面级加载; 列表下拉刷新。[示例](https://theemou.github.io/UI-Muse/component/loading)
- `result` — **Result / 结果页** — Web / iOS — 用整块区域告知操作结果，提供下一步动作，常作为流程终点。 别名：Result Page; 操作结果; Feedback Page；适用：支付成功; 提交失败; 404 页面。[示例](https://theemou.github.io/UI-Muse/component/result)
- `empty` — **Empty / 空状态** — Web / iOS / Android — 在没有数据时给出解释与下一步建议，避免用户误以为系统故障。 别名：Empty State; No Data; 空数据; 缺省页；适用：搜索无结果; 暂无消息; 未建任务。[示例](https://theemou.github.io/UI-Muse/component/empty)
- `configprovider` — **ConfigProvider / 全局配置** — Web — 在组件树顶层注入主题、语言、尺寸等全局配置，统一产品体验。 别名：ThemeProvider; App Config; 全局配置器; Provider；适用：暗黑模式切换; 多语言; 品牌主题定制。[示例](https://theemou.github.io/UI-Muse/component/configprovider)
- `alert` — **Alert / 警告提示** — Web / iOS / Android — 在页面内持续展示重要状态或结论，相比短暂消息更适合需要用户留意的上下文信息。 别名：Inline Alert; 页面提示; 状态横幅; Callout；适用：表单提交结果; 版本更新提醒; 权限与服务异常。[示例](https://theemou.github.io/UI-Muse/component/alert)
- `popconfirm` — **Popconfirm / 气泡确认框** — Web — 在触发元素附近用轻量浮层确认操作，适合删除、下线等需要防止误触但无需打断流程的动作。 别名：Confirm Popover; 操作确认; 轻量二次确认; Popover Confirm；适用：列表项删除; 取消发布; 撤销配置。[示例](https://theemou.github.io/UI-Muse/component/popconfirm)
- `tour` — **Tour / 漫游式引导** — Web — 按步骤高亮界面元素并展示说明气泡，帮助用户理解关键功能与首次使用路径。 别名：Product Tour; 新手引导; 功能导览; Onboarding Tour；适用：新用户 onboarding; 新功能发布; 复杂工作台首次配置。[示例](https://theemou.github.io/UI-Muse/component/tour)

### 业务模块 / Business Patterns

- `login` — **LoginPattern / 登录注册** — Web — 登录/注册的组合范式：品牌区 + 表单区 + 第三方登录，需要覆盖各种异常态。 别名：Auth Page; Sign In; 登录页; 注册页；适用：后台登录; SaaS 注册; 扫码登录。[示例](https://theemou.github.io/UI-Muse/component/login)
- `dashboard` — **Dashboard / 数据看板** — Web — 以指标卡、趋势图与明细表组合而成的经营概览页，强调一眼可读。 别名：Analytics; Overview; 概览页; 仪表盘；适用：运营看板; 销售概览; 监控大屏。[示例](https://theemou.github.io/UI-Muse/component/dashboard)
- `formpage` — **FormPage / 表单页** — Web — 承载复杂录入的页面范式，需要在分组、校验、草稿与提交之间取得平衡。 别名：Edit Page; 表单详情; 新建页; 配置页；适用：新建商品; 系统设置; 活动配置。[示例](https://theemou.github.io/UI-Muse/component/formpage)
- `listpage` — **ListPage / 列表页** — Web — 「筛选 + 批量操作 + 表格 + 分页」的经典组合，是中后台出现频率最高的页面。 别名：CRUD Page; 管理列表; 查询页; Index Page；适用：订单管理; 用户管理; 内容审核。[示例](https://theemou.github.io/UI-Muse/component/listpage)
- `detailpage` — **DetailPage / 详情页** — Web — 围绕单一对象组织信息，通常包含概览、描述列表、时间轴与关联数据。 别名：View Page; Profile Page; 信息详情; Show Page；适用：订单详情; 客户档案; 工单详情。[示例](https://theemou.github.io/UI-Muse/component/detailpage)
- `usercenter` — **UserCenter / 个人中心** — Web / iOS / Android — 个人信息的聚合页，覆盖资料展示、偏好设置与安全操作。 别名：Account Page; Profile; 我的; 账户设置；适用：账号设置; App「我的」; 会员中心。[示例](https://theemou.github.io/UI-Muse/component/usercenter)

### 移动端专属 / Mobile Only

- `bottomtabbar` — **BottomTabBar / 底部标签栏** — iOS / Android — App 一级导航的标准容器，固定在底部承载 3–5 个主入口，常带选中态与角标。 别名：TabBar; 底部导航; Bottom Navigation; Tab 栏；适用：App 主导航; 内容分区切换; 带角标的消息入口。[示例](https://theemou.github.io/UI-Muse/component/bottomtabbar)
- `navbar` — **NavBar / 顶部导航栏** — iOS / Android — 页面级顶部栏，负责返回、标题与页面级操作，滚动时可折叠或隐藏。 别名：NavigationBar; AppBar; 标题栏; Top Bar；适用：二级页返回; 页面标题; 右上角操作。[示例](https://theemou.github.io/UI-Muse/component/navbar)
- `segmented` — **SegmentedControl / 分段控件** — iOS / Android / Web — 在 2–4 个互斥视图之间快速切换，用滑动指示块给出空间关系。 别名：Segmented; 分段选择器; Tab 切换; Segment；适用：列表排序切换; 消息分类; 视图模式切换。[示例](https://theemou.github.io/UI-Muse/component/segmented)
- `actionsheet` — **ActionSheet / 操作面板** — iOS / Android — 从底部升起的操作列表，专门收纳「这一次要对它做什么」的互斥动作。 别名：动作面板; 底部操作菜单; Action Menu; Sheet Menu；适用：图片保存/分享; 列表项更多操作; 二次确认。[示例](https://theemou.github.io/UI-Muse/component/actionsheet)
- `bottomsheet` — **BottomSheet / 底部弹层** — iOS / Android — 可多段拖拽的底部容器，用高度表达内容层级，是移动端替代弹窗的首选。 别名：底部抽屉; Sheet; Half Modal; Bottom Drawer；适用：商品规格选择; 评论列表; 筛选面板。[示例](https://theemou.github.io/UI-Muse/component/bottomsheet)
- `fab` — **FloatingActionButton / 悬浮操作按钮** — Android / iOS — 悬浮在内容之上的主行动入口，一个页面最多一个，可展开成放射状快捷操作。 别名：FAB; 悬浮按钮; Float Button; 加号按钮；适用：新建内容; 快速记账; 发布动态。[示例](https://theemou.github.io/UI-Muse/component/fab)
- `pullrefresh` — **PullToRefresh / 下拉刷新** — iOS / Android — 在列表顶部下拉触发的刷新手势，通过文案与指示器状态反馈当前阶段。 别名：下拉加载; Pull Refresh; Refresh Control; 刷新控件；适用：信息流刷新; 消息列表; 订单列表。[示例](https://theemou.github.io/UI-Muse/component/pullrefresh)
- `swipecell` — **SwipeCell / 滑动单元格** — iOS / Android — 横向滑动列表项以露出隐藏操作，把低频动作收进手势里。 别名：左滑删除; Swipe Action; 滑动操作; Swipeable Row；适用：消息删除; 待办完成; 收藏移除。[示例](https://theemou.github.io/UI-Muse/component/swipecell)
- `noticebar` — **NoticeBar / 通告栏** — iOS / Android / Web — 页面内常驻的单行提示条，可横向滚动或点击跳转，用于系统级告知。 别名：滚动通知; Notice; Marquee; 公告栏；适用：活动公告; 网络异常提示; 版本更新。[示例](https://theemou.github.io/UI-Muse/component/noticebar)
- `stepper` — **Stepper / 步进器** — iOS / Android / Web — 用加减按钮在有限范围内调整数值，比键盘输入更快，适合单手操作。 别名：数量选择; Number Stepper; 加减器; InputNumber；适用：购买数量; 人数选择; 参数微调。[示例](https://theemou.github.io/UI-Muse/component/stepper)
- `searchbar` — **SearchBar / 搜索栏** — iOS / Android — App 顶部的搜索入口，点击后常进入独立搜索页，承载历史、建议与结果。 别名：搜索框; Search Field; Search Input; 顶部搜索；适用：全局搜索; 站内检索; 扫一扫入口。[示例](https://theemou.github.io/UI-Muse/component/searchbar)

## 设计风格

- `business` — **简约商务风 / Corporate Minimal** — 克制、中性、信息优先的 toB 底色；特征：1px 细描边; 6px 中等圆角; 单一主色强调; 克制的投影层级；关键词：中后台; 数据密集; 可信赖; 标准化；适用：企业中后台; 数据密集型工作台; 表单与审批流程；避免：强品牌叙事页面、需要大面积留白的内容型首页。；可用性：low｜成本：low；常见误用：每张卡片都加投影，层级反而消失; 用主色铺大面积背景代替留白; 禁用态只降透明度，文字跌到 3:1 以下；验收：1px 描边在 1x 屏与缩放下都不消失; 标题与正文的字重差至少 200; 一屏只有一个主操作视觉重心; 加载与空态不改变表格列宽。[示例](https://theemou.github.io/UI-Muse/styles/business)
- `material` — **Material 质感风 / Material You** — 层级分明，投影与表面会“呼吸”；特征：elevation 投影层级; 12px+ 大圆角; Filled 按钮; 状态层叠加；关键词：Android; 层级; 圆润; 触感；适用：Android 应用; 需要明确层级的移动端产品; 设置与内容卡片；避免：极度扁平的无层级页面、依赖阴影表达唯一边界的场景。；可用性：low｜成本：medium；常见误用：把 elevation 当装饰，卡片叠三层影子; 圆角随手取 8/12/16 三种，没有体系；验收：elevation 层级不超过 3 级; 圆角只用 8 / 12 / 18 三档，且有规律; Filled 按钮与背景的边界不依赖阴影; 触控目标不小于 48dp。[示例](https://theemou.github.io/UI-Muse/styles/material)
- `minimal` — **极简扁平风 / Flat Minimal** — 大面积留白，弱化一切装饰；特征：近乎无阴影; 细边框分隔; 紧凑字距标题; 黑白灰为主；关键词：留白; 克制; 内容优先; 高级感；适用：作品集; 内容型落地页; 高端工具产品；避免：需要强视觉刺激的促销页面、信息密度极高的后台。；可用性：low｜成本：low；常见误用：把留白理解成没边界，输入框在页面上消失; 用灰色文字充当正文；验收：没有投影时，控件边界仍然可见; 正文不使用浅灰; 留白变化不改变点击热区。[示例](https://theemou.github.io/UI-Muse/styles/minimal)
- `glass` — **玻璃拟态风 / Glassmorphism** — 毛玻璃、半透明与光的透叠；特征：backdrop-filter 模糊; 半透明表面; 高光内描边; 彩色光晕背景；关键词：通透; 轻盈; 层次; 科技感；适用：音乐与媒体 hero; 轻量工具面板; 有明确底图的沉浸式页面；避免：长文阅读、低对比背景、必须依赖 backdrop-filter 的旧浏览器。；可用性：conditional｜成本：high；常见误用：半透明卡片叠三层，文字浮在彩色噪点上; 在模糊层上放小字号浅色文字; 把玻璃用在长文正文；验收：模糊层上的文字实测对比 ≥ 4.5:1; 不支持 backdrop-filter 时有实色回退; 模糊区域不超过一屏; 滚动时不重绘整屏模糊。[示例](https://theemou.github.io/UI-Muse/styles/glass)
- `neumorphism` — **新拟态风 / Neumorphism** — 同色系的浮雕，光从左上打来；特征：双向柔和投影; 同色系明暗; 低对比描边; 内凹输入框；关键词：软塑; 触感; 低对比; 立体；适用：智能家居控制面板; 低复杂度个人工具; 强调触感的展示界面；避免：数据密集表单、以颜色或阴影作为唯一状态提示的产品。；可用性：high｜成本：medium；常见误用：同色系里用极低对比表达选中; 把新拟态用在数据密集表单; 内外阴影方向不统一，光源自相矛盾；验收：输入框与桌面至少有 3:1 的边界差; 焦点态有阴影之外的第二线索; 关掉阴影后结构仍然成立。[示例](https://theemou.github.io/UI-Muse/styles/neumorphism)
- `cyber` — **暗黑赛博风 / Cyberpunk Neon** — 深空底色 + 霓虹描边 + 网格；特征：霓虹发光边框; 等宽字体; 深空底色; 扫描线纹理；关键词：暗色; 高对比; 未来; 数据；适用：开发者工具; 游戏活动页; 实时数据与 AI 产品；避免：普通长文阅读、严肃金融场景、需要长时间低刺激工作的界面。；可用性：conditional｜成本：medium；常见误用：全站霓虹，重点消失; 荧光小字放在纯黑上，看着亮、实测不足；验收：霓虹描边不承担唯一状态信息; 大面积发光元素不超过 2 处; 正文对比 ≥ 7:1; 扫描线不覆盖可读文本。[示例](https://theemou.github.io/UI-Muse/styles/cyber)
- `chinese` — **国潮新中式 / Neo-Chinese** — 宣纸底色，朱砂点睛，宋体骨架；特征：宣纸米色底; 朱砂红主色; 宋体标题; 金线细描边；关键词：东方; 雅致; 文化; 节庆；适用：文化品牌; 茶饮与礼赠; 节庆活动页面；避免：高频数据工具、追求极致效率的年轻化产品。；可用性：low｜成本：low；常见误用：每个模块都加纹样与金线; 用朱红当错误色，与品牌语义冲突；验收：宋体标题不小于 20px; 朱红不用于长段正文; 纹样只作背景，不压字。[示例](https://theemou.github.io/UI-Muse/styles/chinese)
- `brutal` — **Brutalism 粗野主义 / Neo-Brutalism** — 粗黑边、硬投影、大字不客气；特征：2px 实黑边框; 硬位移投影; 零圆角; 高饱和色块；关键词：直给; 反精致; 实验; 强记忆点；适用：创意作品集; 活动落地页; 独立品牌与实验项目；避免：严肃医疗、金融表单、需要长时间阅读的产品。；可用性：low｜成本：low；常见误用：每张卡片的投影方向都不同; 粗边框叠在密集表单上，噪音压过信息；验收：2px 黑边缩放后仍是整数像素; 硬投影方向全站一致; 荧光色块上的黑字 ≥ 4.5:1。[示例](https://theemou.github.io/UI-Muse/styles/brutal)
- `fluent` — **Fluent 2 / Fluent 2** — 清晰、轻盈、跨端的微软设计语言；特征：Fluent 中性色阶; 4–8px 控制圆角; 清晰焦点描边; Mica 与亚克力材质；关键词：Windows; 跨端; 企业级; 无障碍；适用：Windows 桌面应用; 企业协作工具; 跨平台效率产品；避免：依赖夸张材质或强动效的品牌活动、低性能 WebView。；可用性：low｜成本：medium；常见误用：自定义焦点环与系统焦点同时出现; 亚克力层上直接复用正文色；验收：焦点描边在浅色与深色表面都可见; 输入框底线与背景差 ≥ 3:1; Mica 不可用时回落实色。[示例](https://theemou.github.io/UI-Muse/styles/fluent)
- `apple` — **Apple HIG / Apple HIG** — 内容优先、清晰克制、遵循平台习惯；特征：系统字体与动态字重; 8–18px 圆角; 轻量分层表面; 平台原生交互；关键词：iOS; macOS; premium; 内容优先；适用：iOS 与 macOS 应用; 高端消费产品; 内容与媒体体验；避免：密集企业表单、与平台导航习惯冲突的自定义手势。；可用性：low｜成本：low；常见误用：用自定义手势覆盖系统边缘返回; 把 44pt 热区缩到图标本身；验收：控件热区 ≥ 44pt; 正文 17pt 起，辅助信息 15pt; 保留系统返回手势与可点返回。[示例](https://theemou.github.io/UI-Muse/styles/apple)
- `swiss` — **Swiss Editorial / Swiss Editorial** — 网格、留白与无衬线字体的秩序感；特征：严格网格系统; 零圆角; 无衬线大字标题; 红黑高对比；关键词：编辑设计; 网格; 国际主义; 排版；适用：编辑与杂志网站; 建筑与设计事务所; 文化项目展示；避免：圆润可爱的消费界面、需要丰富材质暗示层级的产品。；可用性：low｜成本：low；常见误用：网格只用于大屏，移动端随手排版; 红色同时表示强调与错误；验收：网格列数固定，断点只改列宽; 标题行宽不超过 12 个词; 零圆角在卡片与按钮上一致。[示例](https://theemou.github.io/UI-Muse/styles/swiss)
- `organic` — **Soft Organic / Soft Organic** — 自然色彩、柔和轮廓与呼吸感；特征：低饱和自然色; 16–32px 大圆角; 柔和漫射阴影; 充足留白；关键词：自然; wellness; 可持续; 柔和；适用：健康与冥想产品; 可持续品牌; 生活方式与教育内容；避免：高频交易与数据看板、需要锐利专业感的工具。；可用性：low｜成本：low；常见误用：所有元素 32px 圆角，层级被抹平; 鼠尾草绿直接当正文色；验收：大圆角不吃掉内容内边距; 低饱和底上的文字 ≥ 4.5:1; 阴影只在需要浮起时出现。[示例](https://theemou.github.io/UI-Muse/styles/organic)
- `playful` — **Playful Pop / Playful Pop** — 高饱和色块、硬阴影与轻快反馈；特征：高饱和撞色; 2px 粗描边; 硬位移阴影; 圆润饱满字形；关键词：活力; 游戏化; 年轻; 趣味；适用：游戏化学习; 社交与娱乐; 年轻消费品牌；避免：严肃金融、医疗决策、需要长时间安静阅读的界面。；可用性：conditional｜成本：medium；常见误用：每个按钮都弹跳; 三种以上高饱和色同屏；验收：撞色块上的文字实测对比; 硬阴影不改变热区判断; 弹跳动效可被减弱。[示例](https://theemou.github.io/UI-Muse/styles/playful)
- `dark-neutral` — **Neutral Dark / Neutral Dark** — 克制的暗色层级，让内容自己发光；特征：无彩色暗色阶; 低投影层级; 细描边分隔; 高可读正文；关键词：暗色; 中性; 专注; 开发者；适用：开发者工具; 文档与代码编辑器; 媒体与监控工作台；避免：需要高饱和品牌色的活动页、以浅色作为唯一选中提示的界面。；可用性：conditional｜成本：low；常见误用：纯黑底配纯白字长时间阅读; 用投影表达层级，深色里几乎看不见；验收：深色表面上的分隔线可见; 正文用 #f4f4f5 而非纯白，降低眩光; 选中态不只用亮度。[示例](https://theemou.github.io/UI-Muse/styles/dark-neutral)
- `high-contrast` — **High Contrast / High Contrast** — 明确边界与高对比，不让任何状态靠猜；特征：纯黑白主层级; 2px 实心描边; 黄黑高对比操作; 清晰焦点与禁用态；关键词：无障碍; 高对比; 公共服务; 清晰；适用：公共服务与政务; 无障碍优先产品; 老年及工业操作界面；避免：低对比灰阶、装饰性渐变、仅靠颜色区分的状态。；可用性：low｜成本：low；常见误用：高对比风格里再加渐变装饰; 把黄色当成唯一警示；验收：所有文字 ≥ 7:1; 焦点环 3:1 且不被 overflow 裁切; 每种状态都有图标或文字。[示例](https://theemou.github.io/UI-Muse/styles/high-contrast)
- `m3-expressive` — **M3 Expressive / M3 Expressive** — 动态色、强调字阶与大胆形状，让界面有情绪；特征：动态取色强调面; 20–32px 大形状; 强调字阶与数字; 弹簧式状态反馈；关键词：Material; 表达力; 动态色; Android；适用：Android 与 Material 产品; 需要表达活力的工具首页; 内容与社交类 App；避免：需要极度克制的高密度后台、不能接受弹性动效的工业控制界面。；可用性：conditional｜成本：medium；常见误用：每个组件各用一个圆角; 强调字阶到处用，重点消失；验收：动态色生成的强调色对比 ≥ 4.5:1; 形状在 20–32px 之间成体系; 弹簧动效在减弱动效下退化为淡入。[示例](https://theemou.github.io/UI-Muse/styles/m3-expressive)
- `editorial` — **Editorial Serif / Editorial Serif** — 暖纸底、衬线大标题与克制的编辑秩序；特征：暖纸色底; 衬线大标题; 62ch 阅读宽度; 发丝线与非对称栏；关键词：编辑; 杂志; 长文; 衬线；适用：杂志与专题报道; 文化机构与出版品牌; 长文阅读与品牌叙事；避免：高密度数据后台、需要强动效与高饱和品牌色的活动页。；可用性：low｜成本：low；常见误用：正文也用衬线小字; 每段都加大标题，节奏被打散；验收：正文栏宽 60–70ch; 衬线标题与无衬线正文的字号差 ≥ 1.5 倍; 发丝线在深色模式下加深。[示例](https://theemou.github.io/UI-Muse/styles/editorial)
- `claymorphism` — **黏土拟态风 / Claymorphism** — 像捏出来的软块，光从正面打来；特征：内外双层柔光; 20–36px 大圆角; 低饱和粉彩; 按压位移反馈；关键词：亲和; 玩心; 立体; 低饱和；适用：儿童与教育产品; 轻量待办与习惯养成; 需要亲和力的营销页；避免：数据密集后台、需要锐利专业感的金融工具。；可用性：conditional｜成本：medium；常见误用：所有控件都鼓起来，等于没有层级; 黏土配高饱和撞色，变成儿童玩具；验收：内外阴影方向一致，光源不打架; 按下态有位移，不只是变色; 浅色黏土上的文字 ≥ 4.5:1。[示例](https://theemou.github.io/UI-Muse/styles/claymorphism)
- `bauhaus` — **Bauhaus 包豪斯 / Bauhaus** — 三原色、几何形与黑描边的构成；特征：红黄蓝三原色; 2px 黑描边; 几何形承载语义; 零圆角；关键词：构成; 几何; 现代主义; 海报感；适用：展览与文化活动; 设计工作室站点; 教育与出版内容；避免：需要柔和层级的企业后台、以暗色与影像为主的媒体界面。；可用性：low｜成本：low；常见误用：三原色平均分配，没有主次; 几何形只当装饰，不承载信息；验收：三原色只用于强调，不铺满; 圆形 / 方形 / 三角形各承担一种语义; 黑色描边与色块边界对齐。[示例](https://theemou.github.io/UI-Muse/styles/bauhaus)
- `terminal` — **Terminal 终端风 / Terminal** — 黑底荧光、等宽字体与光标节奏；特征：等宽字体; 单一荧光强调; 块状光标; 按行推进的信息密度；关键词：开发者; CLI; 克制; 数据；适用：开发者工具与 CLI 产品; 日志与监控界面; 极简工具站；避免：消费级电商、依赖图像与高饱和品牌色的页面。；可用性：conditional｜成本：low；常见误用：满屏 #00ff00 正文; 扫描线叠加在可读文本上；验收：等宽字体只用于数据与代码; 荧光色全屏只出现一处强调; 块状光标与键盘焦点一致。[示例](https://theemou.github.io/UI-Muse/styles/terminal)

## 形态变体

### Button / 按钮

- `button-split` — **分裂按钮 / Split Button** — Web — family: shape — 主操作与「更多方式」并排，中间用分割线隔开，兼顾效率与扩展。；特征：主按钮 + 箭头区; 共享外框; 下拉选择其他动作；行为：点左侧执行默认动作; 点右侧展开备选动作; 两者共享禁用态。[示例](https://theemou.github.io/UI-Muse/variants?variant=button-split&scope=web)

### Card / 卡片

- `card-floating` — **悬浮卡片 / Elevated Card** — Web / iOS / Android — family: shape — 用投影与 12px 圆角把卡片从背景中抬起，适合可点击的信息聚合。；特征：投影 elevation 2; 圆角 12px; 无描边；行为：按下时投影降低 2px; 整卡可点击。[示例](https://theemou.github.io/UI-Muse/variants?variant=card-floating)
- `card-media-overlay` — **图文叠层 / Media Overlay** — Web / iOS / Android — family: shape — 文字压在图片上，用底部渐变蒙层保证可读性，一屏能放更多内容。；特征：图片铺满; 底部 60% 渐变; 白字 + 单行标题；行为：整卡可点击; 内边距 12px; Hover 时图片轻微放大。[示例](https://theemou.github.io/UI-Muse/variants?variant=card-media-overlay)
- `card-horizontal` — **横向滑动 / Horizontal Rail** — iOS / Android / Web — family: content — 卡片横向排布，露出下一张的边缘暗示可滑，纵向空间占用只有一行。；特征：snap 滚动; 露出 1/4 下一张; 卡片宽 68vw；行为：左右滑动带吸附; 点击进入详情; 滑到底部显示「查看全部」。[示例](https://theemou.github.io/UI-Muse/variants?variant=card-horizontal)
- `card-bento` — **Bento 便当格 / Bento Grid** — Web / iOS / Android — family: container — 用 2×2、3×2 等不等宽格网拼合多张卡片，重点卡占两格，形成有节奏的仪表盘首页。；特征：不等宽格网; 主卡跨 2 列或 2 行; 统一 12–16px 间距; 移动端回流为单列；行为：主卡优先加载与放大; 窄屏按重要性顺序堆叠; 卡片内容变化不改变网格基线。[示例](https://theemou.github.io/UI-Muse/variants?variant=card-bento)
- `card-stat` — **指标卡 / Stat Card** — Web / iOS / Android — family: content — 大数字占据视觉中心，上方放指标名、下方放同比与辅助说明，让一张卡只回答一个问题。；特征：28–36px 等宽数字; 涨跌色与箭头; 一行辅助说明; 可选迷你趋势线；行为：数值加载时保留占位宽度; 涨跌颜色不单独承担语义，同时给箭头与文案; 点击进入对应明细。[示例](https://theemou.github.io/UI-Muse/variants?variant=card-stat)

### Input / 输入框

- `input-otp` — **分段验证码 / OTP Input** — iOS / Android / Web — family: content — 把验证码拆成固定格数，逐格输入、自动跳转，粘贴可一次填满。；特征：4–6 格; 自动聚焦下一格; 错误整组抖动；行为：输入自动跳格; 退格回上一格; 粘贴自动分配。[示例](https://theemou.github.io/UI-Muse/variants?variant=input-otp)
- `input-floating-label` — **浮动标签 / Floating Label** — Web / iOS / Android — family: content — 标签在聚焦时缩到输入框上方，既省空间又不丢字段名。；特征：聚焦上浮标签; 边框主色高亮; 错误态整体变红；行为：聚焦或已有值时常驻上方; 失焦为空则回落。[示例](https://theemou.github.io/UI-Muse/variants?variant=input-floating-label)

### Select / 选择器

- `select-wheel` — **底部滚轮 / Wheel Picker** — iOS / Android — family: container — 点击后在底部升起的滚轮，一次只选一个值，是移动端选择的标准答案。；特征：滚轮 + 高亮带; 确定/取消; 支持多列联动；行为：滚动停稳后高亮中间值; 确定后回填触发器。[示例](https://theemou.github.io/UI-Muse/variants?variant=select-wheel&scope=app)
- `select-sheet` — **底部选择面板 / Sheet Picker** — iOS / Android — family: container — 移动端点击选择器后从底部升起面板，选项多时仍可搜索，选中后即时回填。；特征：底部升起; 顶部搜索框; 当前值高亮; 安全区留白；行为：点击触发器打开，选中即关闭或点“完成”确认; 支持下拉关闭与手势返回; 长列表内部滚动，不撑高页面。[示例](https://theemou.github.io/UI-Muse/variants?variant=select-sheet&scope=app)

### DatePicker / 日期选择器

- `datepicker-range` — **区间选择 / Range Picker** — Web / iOS / Android — family: container — 一次选开始与结束两个日期，中间范围用浅色块连起来，常配「近 7 天」快捷项。；特征：双月面板; 范围高亮; 快捷区间；行为：第一次点选起点; 第二次点选终点并关闭; 点快捷项直接回填。[示例](https://theemou.github.io/UI-Muse/variants?variant=datepicker-range)

### Upload / 上传

- `upload-drag` — **拖拽上传区 / Dropzone** — Web — family: container — 整块区域接受拖拽与点击，文件列表实时追加，适合批量导入。；特征：虚线拖拽区; 多文件队列; 单个进度与重试；行为：拖入时区域高亮; 松开即上传; 失败项可单独重试。[示例](https://theemou.github.io/UI-Muse/variants?variant=upload-drag&scope=web)
- `upload-avatar` — **头像上传 / Avatar Upload** — Web / iOS / Android — family: shape — 圆形预览 + 相机角标，上传后可就地裁剪，是资料页最常见的形态。；特征：圆形预览; 相机角标; 上传后裁剪；行为：点击打开相册/文件选择; 选择后进入裁剪; 确认后回填预览。[示例](https://theemou.github.io/UI-Muse/variants?variant=upload-avatar)

### Form / 表单

- `form-two-column` — **两栏表单 / Two Column Form** — Web — family: content — 把短字段两两并排、长字段整行，桌面端一屏能填完的字段量翻倍。；特征：字段两列; 长字段整行; 标签左对齐；行为：窄屏自动降为单列; 错误提示占满所处列; Tab 顺序按列优先。[示例](https://theemou.github.io/UI-Muse/variants?variant=form-two-column&scope=web)

### Table / 表格

- `table-cardlist` — **表格转卡片 / Card List** — iOS / Android — family: content — 移动端把表格的每一行拆成一张卡片，列名变成键值对，避免横向滚动。；特征：一屏 3–4 张; 键值对布局; 主字段加粗；行为：整卡点击进详情; 保留筛选与分页。[示例](https://theemou.github.io/UI-Muse/variants?variant=table-cardlist&scope=app)

### List / 列表

- `list-settings` — **设置列表 / Settings List** — Web / iOS / Android — family: context — 按语义分组，每行左侧标题、右侧当前值或开关，用箭头表达可进入下一级。；特征：分组标题; 右侧值/开关/箭头; 危险项独立成组; 行高 ≥ 48px；行为：整行可点击进入详情; 开关行点击不跳转; 危险操作二次确认并标红。[示例](https://theemou.github.io/UI-Muse/variants?variant=list-settings)

### Progress / 进度条

- `progress-ring` — **环形进度 / Ring Progress** — Web / iOS / Android — family: shape — 用圆环表达单个指标完成度，比横条更省宽度，适合卡片角落。；特征：圆环 + 中心数值; 粗细 6px; 支持渐变描边；行为：数值变化时环形动画过渡。[示例](https://theemou.github.io/UI-Muse/variants?variant=progress-ring)
- `progress-steps` — **分段进度 / Segmented Steps** — Web / iOS / Android — family: shape — 把总进度切成几段，段与段之间留白，既有整体感又能看出阶段。；特征：3–5 段; 已完成实色; 当前段高亮；行为：每完成一步点亮一段; 点击已完成的段可回退。[示例](https://theemou.github.io/UI-Muse/variants?variant=progress-steps)

### Skeleton / 骨架屏

- `skeleton-content-match` — **内容结构占位 / Content-matched Skeleton** — Web / iOS / Android — family: content — 占位块精确复刻真实内容的头像、图文比例与按钮位置，加载完成时几乎不产生布局跳动。；特征：复用真实布局尺寸; 头像与文本分组; 内容区无固定总高度；行为：首屏立即显示对应骨架; 数据返回后原位替换; 长列表按屏补齐占位。[示例](https://theemou.github.io/UI-Muse/variants?variant=skeleton-content-match)

### Menu / 导航菜单

- `menu-rail` — **收起式侧栏 / Collapsed Rail** — Web — family: shape — 默认只留 56px 图标轨道，悬停或点击后展开文字，兼顾空间与可发现性。；特征：收起 56px; 悬停展开 168px; 图标 + 文字；行为：悬停 150ms 后展开; 移出后延时收起; 当前项保持高亮。[示例](https://theemou.github.io/UI-Muse/variants?variant=menu-rail&scope=web)
- `menu-mega` — **超级菜单 / Mega Menu** — Web — family: container — 一级项悬停后展开整块面板，按列铺开二级入口，替代层层下钻。；特征：整块面板; 2–4 列分组; 带图标与说明；行为：悬停 120ms 后展开; 移入面板保持展开; 移动端降级为折叠列表。[示例](https://theemou.github.io/UI-Muse/variants?variant=menu-mega&scope=web)

### Tabs / 标签页

- `tabs-icon` — **图文标签 / Icon Tabs** — iOS / Android / Web — family: content — 图标在上、文字在下，用图形加速识别，适合 3–5 个并列视图。；特征：图标 + 文字; 选中态填充; 等宽分布；行为：点击切换; 选中图标变为实心; 支持左右滑动切换。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabs-icon)
- `tabs-boxed` — **盒式标签 / Boxed Tabs** — Web / iOS / Android — family: container — 每个标签是一枚独立按钮，选中项用底色与描边凸显，适合并列关系强、需要逐项点击的设置页。；特征：独立按钮; 选中填充; 组内留 4px 间隙；行为：点击切换; 全组共用 8px 圆角; 标签过多时横向滚动。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabs-boxed)
- `tabs-lift` — **上浮标签 / Lifted Tabs** — Web — family: container — 选中标签向上抬起并与内容面板连成一体，像文件夹标签，适合内容为主的详情页。；特征：选中上浮 4px; 与面板无缝相接; 未选置底；行为：点击切换; 切换时高度过渡 160ms; 面板顶边随选中项对齐。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabs-lift&scope=web)

### Pagination / 分页

- `pagination-infinite` — **上拉加载更多 / Infinite Scroll** — iOS / Android / Web — family: motion — 用滚到底部自动加载替代页码，移动端几乎不再出现分页器。；特征：底部加载指示; 结束文案「没有更多了」; 失败重试行；行为：距底部 200px 触发预加载; 加载中不重复触发。[示例](https://theemou.github.io/UI-Muse/variants?variant=pagination-infinite)
- `pagination-load-more` — **加载更多按钮 / Load More** — Web / iOS / Android — family: content — 列表底部放一个显式按钮，把「要不要继续看」的决定权交回用户。；特征：居中按钮; 显示剩余数量; 加载中禁用；行为：点击追加下一页; 到底改为「没有更多了」; 失败可重试。[示例](https://theemou.github.io/UI-Muse/variants?variant=pagination-load-more)

### Steps / 步骤条

- `steps-vertical` — **竖向步骤 / Vertical Steps** — Web / iOS / Android — family: container — 步骤纵向排列，每一步下方能承载说明与时间，适合审批与物流。；特征：纵轴连接线; 每步可带描述; 当前步高亮；行为：滚动时当前步保持可见; 点击已完成步骤可回看; 未达步骤不可点。[示例](https://theemou.github.io/UI-Muse/variants?variant=steps-vertical)

### Dropdown / 下拉菜单

- `dropdown-context` — **右键语境菜单 / Context Menu** — Web — family: context — 在鼠标位置弹出的操作菜单，把「对这个对象能做什么」放在指针旁。；特征：跟随鼠标定位; 分组 + 快捷键; 危险项置底；行为：右键或长按触发; 点击空白处关闭; Esc 关闭。[示例](https://theemou.github.io/UI-Muse/variants?variant=dropdown-context&scope=web)

### Modal / 对话框

- `modal-sheet` — **移动端底部弹窗 / Bottom Modal** — iOS / Android — family: container — 把确认弹窗改成底部升起，拇指更容易够到操作区。；特征：从底部升起; 圆角 20px; 主按钮在右；行为：下滑关闭; 点遮罩关闭。[示例](https://theemou.github.io/UI-Muse/variants?variant=modal-sheet&scope=app)
- `modal-fullscreen` — **全屏页面 / Full Screen** — iOS / Android / Web — family: container — 把弹窗拉满全屏，用页面式导航承载复杂任务，退出时才回到原上下文。；特征：占满视口; 顶部关闭/完成; 底部固定操作；行为：进入有从下往上的转场; 返回手势先关闭弹层; 关闭后回到原位置。[示例](https://theemou.github.io/UI-Muse/variants?variant=modal-fullscreen)
- `modal-confirm` — **确认对话框 / Confirm Dialog** — Web / iOS / Android — family: context — 窄弹窗 + 图标 + 两枚按钮，用于删除这类不可逆操作的最后一道确认。；特征：宽度 360px; 危险动作红色; 默认焦点在取消；行为：Esc 等同取消; 确认后展示结果提示; 点遮罩不关闭。[示例](https://theemou.github.io/UI-Muse/variants?variant=modal-confirm)
- `modal-popconfirm` — **轻量确认气泡 / Popconfirm** — Web — family: context — 在触发按钮旁弹出带箭头的小气泡，只问一句并给两枚按钮，不遮挡整页，适合低风险的即时确认。；特征：锚定触发点; 宽度 200–240px; Enter 确认 / Esc 取消; 点外部关闭；行为：点击触发按钮打开，焦点默认落在取消; 确认后原地关闭并执行动作; Esc 或点外部取消，焦点回到触发按钮。[示例](https://theemou.github.io/UI-Muse/variants?variant=modal-popconfirm&scope=web)

### Drawer / 抽屉

- `drawer-bottom` — **底部筛选抽屉 / Bottom Filter** — iOS / Android — family: container — 移动端把筛选条件放进底部抽屉，不遮住列表结果，改完即时生效。；特征：底部升起; 条件分组; 重置 + 应用；行为：点「筛选」打开; 条件变更即时预览数量; 应用后自动收起。[示例](https://theemou.github.io/UI-Muse/variants?variant=drawer-bottom&scope=app)
- `drawer-push` — **侧滑推开页面 / Push Drawer** — Web / iOS / Android — family: container — 抽屉从侧边推开主内容而非覆盖，保留原页面层级和空间连续感。；特征：主页面横向让位; 抽屉宽度 72%; 遮罩可点击关闭；行为：打开时主页面同步右移; 关闭后主页面回到原位; 返回手势优先关闭抽屉。[示例](https://theemou.github.io/UI-Muse/variants?variant=drawer-push)

### Message / 消息提示

- `toast-center` — **居中胶囊 / Center Capsule** — iOS / Android / Web — family: shape — 居中显示的深色胶囊，1.5s 自动消失，不阻挡任何操作。；特征：深色半透明; 居中偏上; 无图标可选；行为：1.5s 自动消失; 淡入 120ms / 淡出 200ms。[示例](https://theemou.github.io/UI-Muse/variants?variant=toast-center)
- `toast-banner` — **顶部横幅 / Top Banner** — iOS / Android / Web — family: container — 从顶部滑入的横幅，可带一个操作按钮，适合需要用户处理的通知。；特征：顶部贴边; 可带操作按钮; 手动或 4s 关闭；行为：下滑或点 x 关闭; 点击操作跳转对应页面; 最多同时 1 条。[示例](https://theemou.github.io/UI-Muse/variants?variant=toast-banner)
- `message-action` — **消息带操作 / Action Toast** — Web / iOS / Android — family: context — 在轻提示右侧放一个明确动作，例如“撤销”“重试”“查看”，把一次性提示变成可补救的反馈。；特征：单行动作; 动作使用主色; 默认 4–6s 停留; 操作后立即关闭；行为：点击动作执行并关闭提示; 悬停或聚焦时暂停倒计时; 同时最多一条带动作的提示。[示例](https://theemou.github.io/UI-Muse/variants?variant=message-action)

### Empty / 空状态

- `empty-recovery-action` — **空态恢复操作 / Recovery Empty State** — Web / iOS / Android — family: context — 在空内容中说明原因，并给出清除筛选、重新加载或创建内容等明确恢复动作。；特征：原因说明; 一个主恢复操作; 保留当前筛选上下文；行为：主操作执行后移除对应阻塞条件; 恢复失败转为错误态; 无可用恢复操作时隐藏按钮。[示例](https://theemou.github.io/UI-Muse/variants?variant=empty-recovery-action)

### BottomTabBar / 底部标签栏

- `tabbar-standard` — **标准贴边横条 / Docked Bar** — iOS / Android — family: shape — 最常见的一级导航：贴底、全宽、顶部一条 1px 分割线。；特征：宽度 100%; 无投影; 图标 + 文字; 选中态用主色；行为：常驻可见; 点击切换一级页面; 不随滚动变化。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabbar-standard&scope=app)
- `tabbar-capsule` — **悬浮胶囊 / Floating Capsule** — iOS / Android — family: shape — 底栏脱离屏幕边缘，做成悬浮胶囊，浮在内容之上，更轻、更现代。；特征：左右留白 16px; 圆角 999px; 投影浮起; 半透明材质；行为：内容可从其下方穿过; 点击切换页面; 触摸目标 ≥ 44px。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabbar-capsule&scope=app)
- `tabbar-center-fab` — **中心凸起按钮 / Center Action** — iOS / Android — family: shape — 底栏中间留出缺口，放一个凸起的圆形主操作，把「发布」做成永远可达。；特征：中间凸起 56px 圆钮; 底栏做凹槽; 主色高饱和；行为：点击进入发布流程; 其余标签保持常规切换; 凸起按钮高于栏面 12px。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabbar-center-fab&scope=app)
- `tabbar-rail` — **侧边导航轨 / Navigation Rail** — Web / iOS — family: shape — 平板和桌面上把底栏折成左侧窄轨，图标与选中指示纵向排列，窄屏再回到底部横条。；特征：左侧 72–80px 窄轨; 图标 + 短标签; 选中态用胶囊底; 可展开为完整侧栏；行为：≥ 840px 自动切换为侧轨; < 840px 回到底部标签栏; 切换页面时保留同一选中项与角标。[示例](https://theemou.github.io/UI-Muse/variants?variant=tabbar-rail)

### NavBar / 顶部导航栏

- `navbar-standard` — **标准标题栏 / Standard Bar** — iOS / Android — family: shape — 固定高度 44pt，左侧返回、居中标题、右侧操作，最稳妥的做法。；特征：高度 44pt; 标题居中; 分割线随滚动出现；行为：始终可见; 返回手势与按钮并存。[示例](https://theemou.github.io/UI-Muse/variants?variant=navbar-standard&scope=app)
- `navbar-large-title` — **大标题折叠 / Collapsing Large Title** — iOS — family: motion — 首页用大标题，向下滚动时收缩为小标题并吸顶。；特征：大标题 34pt; 滚动折叠; 背景随滚动变实；行为：滚动 > 52px 后折叠为 17pt 标题; 下拉回顶时展开。[示例](https://theemou.github.io/UI-Muse/variants?variant=navbar-large-title&scope=app)
- `navbar-search` — **融合搜索栏 / Search-in-Nav** — iOS / Android — family: content — 标题位置直接放搜索框，把「去哪找」变成第一屏唯一的行动。；特征：44px 圆角搜索框; 左侧返回; 右侧扫码/语音；行为：点击进入独立搜索页; 输入时实时出建议; 结果页保留关键词。[示例](https://theemou.github.io/UI-Muse/variants?variant=navbar-search&scope=app)
- `navbar-tabs` — **双行吸顶 / Sticky Tabs** — iOS / Android — family: container — 第一行标题，第二行频道标签，滚动时整块吸顶，切换频道不跳页。；特征：标题 + 频道双行; 吸顶; 下划线指示；行为：滚动后整块固定; 横向滑动切换频道; 切换时内容左右滑动。[示例](https://theemou.github.io/UI-Muse/variants?variant=navbar-tabs&scope=app)

### SegmentedControl / 分段控件

- `segmented-indicator` — **滑块指示 / Sliding Indicator** — iOS / Android / Web — family: motion — 用一块会滑动的底板表示选中，切换有方向感，比逐个变色更连贯。；特征：底板滑动; 等分宽度; 文字随选中加粗；行为：点击后底板滑向目标; 支持手势横向滑动切换。[示例](https://theemou.github.io/UI-Muse/variants?variant=segmented-indicator)

### ActionSheet / 操作面板

- `actionsheet-list` — **列表式 / List Sheet** — iOS / Android — family: container — 纵向排列 3–6 个动作，取消按钮独立分组，最通用的做法。；特征：每行动作 52pt; 危险操作红色; 取消独立；行为：点击遮罩关闭; 点击动作后立即关闭。[示例](https://theemou.github.io/UI-Muse/variants?variant=actionsheet-list&scope=app)
- `actionsheet-grid` — **宫格式 / Grid Sheet** — iOS / Android — family: container — 把动作排成 3–4 列的图标网格，适合分享、导出这类并列选项。；特征：图标 + 文字; 一行 4 项; 无分割线；行为：点击后关闭并执行; 可左右翻页承载更多动作。[示例](https://theemou.github.io/UI-Muse/variants?variant=actionsheet-grid&scope=app)

### BottomSheet / 底部弹层

- `sheet-half` — **半屏弹层 / Half Sheet** — iOS / Android — family: container — 固定停在半屏高度的底部容器，用来放规格选择、筛选等次级内容。；特征：高度 50%; 圆角 20px; 拖拽把手；行为：点遮罩关闭; 下滑超过 120px 关闭。[示例](https://theemou.github.io/UI-Muse/variants?variant=sheet-half&scope=app)
- `sheet-detents` — **多段拖拽 / Multi-detents** — iOS / Android — family: container — 在 25% / 60% / 100% 三个停靠点之间拖拽，用高度表达内容层级。；特征：三段停靠; 拖拽把手 + 惯性; 背景随高度渐暗；行为：拖动释放后吸附到最近停靠点; 到达 100% 时遮罩全黑。[示例](https://theemou.github.io/UI-Muse/variants?variant=sheet-detents&scope=app)
- `sheet-full` — **接近全屏 / Full Sheet** — iOS / Android — family: container — 弹层升到 92% 高，只留一条顶部缝隙，兼顾「不离开上下文」和「够大」。；特征：高度 92%; 顶部留缝可下滑; 底部主按钮；行为：下滑或点缝隙关闭; 内容区独立滚动; 键盘弹起时自动上移。[示例](https://theemou.github.io/UI-Muse/variants?variant=sheet-full&scope=app)

### FloatingActionButton / 悬浮操作按钮

- `fab-radial` — **放射式展开 / Radial Actions** — iOS / Android — family: motion — 点击主按钮后，快捷操作沿弧线展开，收起时只占一个圆点。；特征：主按钮 56px; 子项 44px; 沿弧线排布；行为：点击展开/收起; 展开时背景加一层遮罩; 选择子项后自动收起。[示例](https://theemou.github.io/UI-Muse/variants?variant=fab-radial&scope=app)

### SwipeCell / 滑动单元格

- `swipecell-double` — **左滑双操作 / Two Actions** — iOS / Android — family: content — 左滑露出两个操作按钮，把「已读 / 删除」这类组合一次给全。；特征：两枚按钮各 64px; 危险项最右; 滑动吸附；行为：滑动不足回弹; 点按钮执行并收起; 同时只展开一行。[示例](https://theemou.github.io/UI-Muse/variants?variant=swipecell-double&scope=app)

### NoticeBar / 通告栏

- `noticebar-marquee` — **滚动跑马灯 / Marquee** — iOS / Android / Web — family: motion — 单行文案持续横向滚动，一条位置播报多条信息，点击可跳详情。；特征：无缝循环; 无操作时滚动; 点击跳转；行为：文字宽度超出才滚动; hover 暂停; 重复内容保证无缝。[示例](https://theemou.github.io/UI-Muse/variants?variant=noticebar-marquee)

### Stepper / 步进器

- `stepper-pill` — **胶囊步进器 / Pill Stepper** — iOS / Android / Web — family: shape — 整体做成一个胶囊，加减在两端、数值居中，比方框更轻、更适合卡片内。；特征：整体胶囊; 最小 1 最大 99; 达边界置灰；行为：长按连续加减; 数值变化有滚动动效; 边界时按钮禁用。[示例](https://theemou.github.io/UI-Muse/variants?variant=stepper-pill)

### SearchBar / 搜索栏

- `searchbar-expanded` — **全屏搜索页 / Expanded Search** — iOS / Android — family: container — 点击搜索框后整屏进入搜索态，承载历史、热搜与实时建议。；特征：自动聚焦; 历史标签; 实时建议；行为：进入即弹键盘; 输入实时请求建议; 取消返回原页面并清空。[示例](https://theemou.github.io/UI-Muse/variants?variant=searchbar-expanded&scope=app)

## 组件可选项

### Button / 按钮

- `button-loading` — **加载中 / Loading** — Web / iOS / Android — category: state — 提交后立即进入加载态，保留原按钮宽度与位置，防止重复点击并播报忙碌状态。；提示词：按钮支持加载态：点击后保留原宽度，文字旁显示 14px 旋转指示器，设置 disabled 与 aria-busy="true"，加载结束后恢复原态。。[示例](https://theemou.github.io/UI-Muse/component/button#option-button-loading)
- `button-compact` — **紧凑尺寸 / Compact Size** — Web / iOS / Android — category: appearance — 高度压到 28–32px、水平内边距收窄，适合工具栏、表格行与筛选条。；提示词：按钮支持紧凑尺寸：高度 28–32px，水平内边距 8–12px，字号 12–13px，图标 12px，仍保留 44px 的可点击热区或足够的行内间距。。[示例](https://theemou.github.io/UI-Muse/component/button#option-button-compact)
- `button-focus-ring` — **键盘焦点环 / Focus Ring** — Web — category: state — 只在键盘导航时显示 2px 焦点环与 2px 偏移，鼠标点击不出现，兼顾可见性与干净。；提示词：按钮支持可见焦点：使用 :focus-visible 显示 2px 主色焦点环并偏移 2px，鼠标点击不显示，焦点环与相邻元素不重叠。。[示例](https://theemou.github.io/UI-Muse/component/button#option-button-focus-ring)
- `button-block` — **全宽按钮 / Block Button** — Web / iOS / Android — category: appearance — 按钮撑满容器宽度，主操作在移动端更易点中，适合表单底部、登录页与底部操作栏。；提示词：按钮支持全宽：宽度 100%、内容水平居中，移动端高度不低于 44px，与上下元素保持 12px 间距，不改变圆角与配色。。[示例](https://theemou.github.io/UI-Muse/component/button#option-button-block)

### Icon / 图标

- `icon-touch-target` — **触控热区 / Touch Target** — Web / iOS / Android — category: appearance — 图标视觉尺寸保持 16–20px，但可点击热区扩到至少 44×44px，移动端不必“点得准”。；提示词：图标按钮支持触控热区：视觉图标 16–20px，外层可点击区域至少 44×44px，使用透明内边距扩展，不改变图标间距与对齐。。[示例](https://theemou.github.io/UI-Muse/component/icon#option-icon-touch-target)

### Card / 卡片

- `card-expandable` — **卡内展开 / Expand in Place** — Web / iOS / Android — category: capability — 卡片默认只露摘要，点击在卡内展开详情，不跳页也不弹层。；提示词：卡片支持卡内展开：默认显示摘要，点击标题区展开详情，展开高度动画 260ms，同一列表同时只展开一张。。[示例](https://theemou.github.io/UI-Muse/component/card#option-card-expandable)
- `card-compact` — **紧凑卡片 / Compact Card** — Web / iOS / Android — category: appearance — 缩小内边距与标题字号，保留卡片边界与信息层级，让一屏容纳更多条目。；提示词：卡片支持紧凑尺寸：内边距从 16px 收到 10–12px，标题字号降到 13–14px，辅助信息保持 11–12px，图片比例不变。。[示例](https://theemou.github.io/UI-Muse/component/card#option-card-compact)

### Input / 输入框

- `input-clearable` — **一键清空 / Clear Button** — Web / iOS / Android — category: capability — 有值时右侧出现清除按钮，点击清空并保持聚焦，空值时不占位。；提示词：输入框有值时右侧显示清除按钮：点击清空并保持聚焦，空值时隐藏，按钮 aria-label 为「清空」。。[示例](https://theemou.github.io/UI-Muse/component/input#option-input-clearable)
- `input-counter` — **字数计数 / Character Counter** — Web / iOS / Android — category: state — 右下角显示当前字数与上限，接近上限时变色提示。；提示词：输入框右下角显示字数计数（如 36/100），接近上限时变为强调色，超出后禁止输入并给出提示。。[示例](https://theemou.github.io/UI-Muse/component/input#option-input-counter)
- `input-password-toggle` — **密码可见切换 / Password Toggle** — Web / iOS / Android — category: capability — 密码框右侧提供显示 / 隐藏切换，切换时保持光标位置。；提示词：密码输入框提供显示 / 隐藏切换：切换时保持光标位置与已输入内容，按钮 aria-label 随状态变化。。[示例](https://theemou.github.io/UI-Muse/component/input#option-input-password-toggle)
- `input-error` — **错误态 / Error State** — Web / iOS / Android — category: state — 校验失败时输入框转为错误边界，并在下方给出可执行的修正提示，而不是只说“输入有误”。；提示词：输入框支持错误态：边界与标签转为 #dc2626，下方展示具体错误文案，设置 aria-invalid="true" 并用 aria-describedby 关联提示。。[示例](https://theemou.github.io/UI-Muse/component/input#option-input-error)
- `input-compact` — **紧凑输入 / Compact Input** — Web / iOS / Android — category: appearance — 输入框高度压到 30–32px，用于筛选条和字段较多的编辑页，不改变字号可读性。；提示词：输入框支持紧凑尺寸：高度 30–32px，内边距 6–8px，字号不低于 12px，标签与帮助文本仍保持可读间距。。[示例](https://theemou.github.io/UI-Muse/component/input#option-input-compact)
- `input-block` — **全宽输入 / Block Input** — Web / iOS / Android — category: appearance — 输入框撑满容器宽度，与标签、帮助文本左对齐，适合移动端表单与单列设置页。；提示词：输入框支持全宽：宽度 100%、与标签和帮助文本同宽左对齐，不设固定宽度，长文案不截断，错误提示跟随字段宽度换行。。[示例](https://theemou.github.io/UI-Muse/component/input#option-input-block)

### Select / 选择器

- `select-multi` — **多选标签 / Multi Tags** — Web / iOS / Android — category: capability — 选中的值以标签形式堆在输入框内，随时可删，适合 3–8 个的有限多选。；提示词：选择器支持多选并以标签回显：选中项堆叠在输入框内、可单个删除、提供「清空全部」，超出换行。；不兼容变体：select-wheel。[示例](https://theemou.github.io/UI-Muse/component/select#option-select-multi)
- `select-async-search` — **远程搜索 / Async Search** — Web / iOS / Android — category: capability — 在选项内输入关键词异步拉取候选，替代一次展开全部选项。；提示词：选择器支持远程搜索：输入停顿 250ms 后请求，加载中不重复发起，无结果时给出清除关键词的入口。。[示例](https://theemou.github.io/UI-Muse/component/select#option-select-async-search)
- `select-clearable` — **可清空 / Clearable Select** — Web / iOS / Android — category: capability — 有选中值时悬停显示清除入口，点击清空但不打开下拉。；提示词：选择器有选中值时显示清除按钮，点击清除选中并触发 change，不展开下拉；空值时隐藏。。[示例](https://theemou.github.io/UI-Muse/component/select#option-select-clearable)
- `select-grouped` — **分组选项 / Grouped Options** — Web / iOS / Android — category: appearance — 下拉里用分组标题组织选项，组标题吸顶，键盘可跨组移动。；提示词：下拉选项支持分组：分组标题吸顶、组内可滚动，键盘上下键跨组移动，组标题不可被选中。。[示例](https://theemou.github.io/UI-Muse/component/select#option-select-grouped)

### Switch / 开关

- `switch-labeled` — **状态文字 / Labeled Switch** — Web / iOS / Android — category: appearance — 轨道内直接写「开 / 关」，降低第一次使用时的理解成本。；提示词：开关轨道内显示状态文字「开 / 关」，切换 120ms 缓动，关闭态用中性灰底。。[示例](https://theemou.github.io/UI-Muse/component/switch#option-switch-labeled)

### DatePicker / 日期选择器

- `datepicker-presets` — **预设快捷范围 / Preset Ranges** — Web / iOS / Android — category: capability — 把「今天 / 近 7 天 / 近 30 天」放在日历前，先快捷选再微调。；提示词：日期选择器提供预设范围：今天、昨天、近 7 天、近 30 天置顶，点击立即回填并关闭，自定义时再展开日历。。[示例](https://theemou.github.io/UI-Muse/component/datepicker#option-datepicker-presets)

### Upload / 上传

- `upload-multi` — **多文件 / Multiple Files** — Web / iOS / Android — category: capability — 一次选择多个文件，列表逐项显示进度与重试。；提示词：上传支持多文件：一次选择多个文件，列表逐项显示进度、失败重试与单独移除，支持整体取消。。[示例](https://theemou.github.io/UI-Muse/component/upload#option-upload-multi)

### Form / 表单

- `form-inline-validation` — **即时校验 / Inline Validation** — Web / iOS / Android — category: capability — 校验提示紧跟字段，失焦或修正后就地反馈，不靠提交时的错误汇总。；提示词：表单字段即时校验：首次失焦展示错误、修正后立即清除、提交时聚焦第一个错误字段，错误文案显示在字段下方。。[示例](https://theemou.github.io/UI-Muse/component/form#option-form-inline-validation)
- `form-autosave` — **自动保存 / Autosave** — Web / iOS / Android — category: capability — 停止输入后自动保存草稿，用轻量状态代替显式提交。；提示词：表单自动保存草稿：停止输入 800ms 后保存，顶部显示「已保存 · 时间」，失败保留内容并可手动重试。。[示例](https://theemou.github.io/UI-Muse/component/form#option-form-autosave)

### Table / 表格

- `table-expandable` — **可展开行 / Expandable Rows** — Web — category: capability — 行内展开详情，不跳页；可与表格的任何形态共存。；提示词：表格支持行内展开：首列放展开箭头，展开区占满整行，同一时间只展开一行，展开后滚动到可视区。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-expandable)
- `table-sticky-column` — **首列冻结 / Sticky Column** — Web — category: appearance — 横向滚动时首列固定，右侧列滚动，宽表也能知道自己在看哪一行。；提示词：表格首列固定：横向滚动时首列与表头保持吸顶，滚动到边缘出现分层投影，列宽可拖拽。；不兼容变体：table-cardlist。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-sticky-column)
- `table-compact` — **紧凑密度 / Compact Density** — Web — category: appearance — 行高压到 36px、字号 12px，一屏多放 40% 的行。；提示词：表格使用紧凑密度：行高 36px、字号 12px、单元格内边距 8px，排序与筛选控件保持同密度。；不兼容变体：table-cardlist。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-compact)
- `table-zebra` — **斑马纹 / Zebra Rows** — Web — category: appearance — 行与行交替底色，横向读长表格时不串行。；提示词：表格行使用斑马纹：偶数行加 3% 中性底色，悬停整行高亮并覆盖斑马纹，选中态优先级最高。；不兼容变体：table-cardlist。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-zebra)
- `table-sortable` — **列排序 / Sortable Columns** — Web — category: capability — 表头支持升序 / 降序 / 取消三态，排序时保持分页与筛选。；提示词：表格支持列排序：点击表头在升序 / 降序 / 取消之间切换，用箭头指示当前方向，排序时保持分页与筛选。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-sortable)
- `table-filterable` — **列筛选 / Column Filters** — Web — category: capability — 表头提供筛选入口，条件以 chip 回显并可单独清除。；提示词：表格支持列筛选：表头筛选入口展开多选或搜索面板，生效条件以 chip 回显在工具栏并支持单条清除。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-filterable)
- `table-selectable` — **行勾选 / Row Selection** — Web — category: capability — 首列复选框，表头支持全选与半选，选中行可批量操作。；提示词：表格支持行勾选：首列复选框、表头全选带半选态，工具栏显示已选条数并提供批量操作与取消选择。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-selectable)
- `table-inline-edit` — **行内编辑 / Inline Edit** — Web — category: capability — 点击单元格就地进入编辑，Enter 保存、Esc 取消，不打开弹窗也不离开当前列表。；提示词：表格支持行内编辑：点击单元格进入编辑态，Enter 或失焦保存、Esc 还原，保存中锁定当前格，失败时保留输入并标红。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-inline-edit)
- `table-empty` — **空状态 / Empty State** — Web — category: state — 没有数据时保留表头与列宽，用一句原因和一个恢复动作替代空白区域。；提示词：表格支持空状态：保留表头与列宽，表体显示空态图标、原因说明和一个恢复动作；筛选无结果与真正无数据使用不同文案。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-empty)
- `table-loading` — **加载骨架 / Loading Rows** — Web — category: state — 数据未回来时保留表头与列宽，用骨架行占位，刷新时不跳高度也不闪空态。；提示词：表格支持加载骨架：保留表头与列宽，渲染 5 行灰块占位（行高与真实行一致），加载完成后原位替换，不使用整块 spinner 覆盖表格。。[示例](https://theemou.github.io/UI-Muse/component/table#option-table-loading)

### List / 列表

- `list-grouped` — **分组吸顶 / Grouped & Sticky** — iOS / Android — category: appearance — 按类型或首字母分组，组标题滚动吸顶，长列表也能保持方向感。；提示词：列表支持分组：组标题 32px 并在滚动时吸顶，右侧提供字母索引，点击索引跳到对应分组。。[示例](https://theemou.github.io/UI-Muse/component/list#option-list-grouped)

### Tabs / 标签页

- `tabs-scrollable` — **可滚动标签 / Scrollable Tabs** — Web / iOS / Android — category: appearance — 标签总宽超过一屏时横向滚动，选中项自动居中，不改变标签本身的样式。；提示词：标签栏支持横向滚动：标签不定宽、两侧渐隐，切换后自动 scrollIntoView 居中，隐藏滚动条。。[示例](https://theemou.github.io/UI-Muse/component/tabs#option-tabs-scrollable)
- `tabs-badge` — **角标 / Tab Badge** — Web / iOS / Android — category: appearance — 标签右上角显示未读红点或数字，超过 99 显示 99+。；提示词：标签支持角标：未读数以红点或数字显示在文字右上角，超过 99 显示 99+，选中项角标保留。。[示例](https://theemou.github.io/UI-Muse/component/tabs#option-tabs-badge)
- `tabs-focus-ring` — **键盘标签导航 / Keyboard Tabs** — Web — category: state — 标签组使用 roving tabindex，左右方向键切换，Home/End 跳到首尾，焦点始终可见。；提示词：标签页支持完整键盘操作：仅当前标签 tabindex="0"，左右方向键切换，Home/End 跳首尾，焦点环 2px，切换后焦点跟随选中标签。。[示例](https://theemou.github.io/UI-Muse/component/tabs#option-tabs-focus-ring)

### Breadcrumb / 面包屑

- `breadcrumb-collapsed` — **折叠路径 / Collapsed Trail** — Web — category: appearance — 层级过深时把中间层收进省略号，只留首尾，避免撑破一行。；提示词：面包屑支持折叠：层级超过 4 级时中间收进省略号，点击省略号展开全部层级且不再折叠，当前页保持高亮。。[示例](https://theemou.github.io/UI-Muse/component/breadcrumb#option-breadcrumb-collapsed)

### Modal / 对话框

- `modal-stacked` — **层叠多级 / Stacked Modals** — Web / iOS / Android — category: capability — 新弹窗叠在前一层之上并逐层收窄，关闭后回到原来的确认上下文。；提示词：弹窗支持层叠：打开子级时父级保留并后退 8px、缩放 0.96，点击遮罩只关闭最上层，关闭后焦点回到父级。。[示例](https://theemou.github.io/UI-Muse/component/modal#option-modal-stacked)

### Message / 消息提示

- `message-stack` — **多条堆叠 / Stacked Toasts** — Web / iOS / Android — category: capability — 多条提示纵向堆叠，最新的在下方，最多 3 条后顶掉最旧。；提示词：轻提示支持堆叠：最多 3 条、间距 8px，新消息从底部进入，悬停暂停计时，超出后顶部淡出。。[示例](https://theemou.github.io/UI-Muse/component/message#option-message-stack)

### Notification / 通知

- `notification-grouped` — **同类归组 / Grouped Notifications** — Web / iOS / Android — category: capability — 同一来源的连续通知合并成一条摘要，展开后才看逐条内容。；提示词：通知支持同类归组：同来源的连续通知合并显示来源与条数，默认折叠，展开后逐条显示已读状态。。[示例](https://theemou.github.io/UI-Muse/component/notification#option-notification-grouped)

### BottomTabBar / 底部标签栏

- `tabbar-auto-hide` — **滚动隐藏 / Hide on Scroll** — Web / iOS / Android — category: capability — 向下滚动收起底栏、向上回滚重新出现，贴边、胶囊、凸起三种形态都能叠加。；提示词：底栏支持滚动隐藏：向下滚动收起、向上滚动或停止 300ms 后恢复，动画 220ms，不改变底栏形态与当前选中态。。[示例](https://theemou.github.io/UI-Muse/component/bottomtabbar#option-tabbar-auto-hide)
- `tabbar-icon-only` — **纯图标 / Icons Only** — Web / iOS / Android — category: appearance — 去掉文字只留图标，用选中圆点表达状态，可叠加在贴边、胶囊或凸起形态上。；提示词：底栏使用纯图标：不显示文字标签，选中项用实心图标加 2px 圆点表达，每个图标必须带 aria-label。；不兼容变体：tabbar-center-fab。[示例](https://theemou.github.io/UI-Muse/component/bottomtabbar#option-tabbar-icon-only)
- `tabbar-badge` — **角标 / Tab Bar Badge** — Web / iOS / Android — category: appearance — 底栏图标右上角显示未读，最多 99+。；提示词：底栏图标支持角标：未读用红点或数字显示在图标右上角，最多 99+，选中项角标仍然保留。。[示例](https://theemou.github.io/UI-Muse/component/bottomtabbar#option-tabbar-badge)

### NavBar / 顶部导航栏

- `navbar-immersive` — **沉浸透明 / Immersive Header** — Web / iOS / Android — category: appearance — 导航栏透明叠在头图上，滚过首屏后补背景，可与标准或大标题布局叠加。；提示词：导航栏初始透明叠在头图之上，滚动超过 88px 后渐入背景与分隔线（200ms），状态栏图标随底色自动切换明暗。。[示例](https://theemou.github.io/UI-Muse/component/navbar#option-navbar-immersive)
- `navbar-back-gesture` — **侧滑返回 / Back Swipe** — iOS — category: capability — 从左缘右滑触发返回，动画跟手，与返回按钮行为一致。；提示词：导航栏支持侧滑返回：从屏幕左缘 20px 内右滑触发返回，动画跟随手指，行为与返回按钮一致。。[示例](https://theemou.github.io/UI-Muse/component/navbar#option-navbar-back-gesture)

### ActionSheet / 操作面板

- `actionsheet-single` — **单选即关闭 / Single Select** — Web / iOS / Android — category: capability — 每个选项前带勾选，点选即生效并关闭面板，适合一次只选一个值的场景。；提示词：操作面板作为单选器：选项前显示勾选态，点击后立即生效并关闭面板，不提供确认按钮。；不兼容变体：actionsheet-grid。[示例](https://theemou.github.io/UI-Muse/component/actionsheet#option-actionsheet-single)

## 交互模式

- `scroll-away-nav` — **滚动隐藏导航 / Scroll-away Navigation** — iOS / Android — category: scroll — 触发：内容向下滚动超过 24px；行为：底部胶囊标签栏向下收起；向上回滚任意距离立即重新出现；参数：220ms / cubic-bezier(.22,1,.36,1) / translateY(120%)；时序：时长 220ms / 曲线 cubic-bezier(.22,1,.36,1) / 阈值 24px；适用：内容沉浸浏览（信息流、视频、商品列表）; 屏幕高度紧张的设备；避免：首屏就是表单或必须常驻的导航，不要把用户锁在页面里；取消：向上滚动、聚焦导航或切换页面时立即恢复；离开页面清理滚动监听；键盘替代：Tab 可聚焦导航；PageUp/PageDown 与空格滚动，导航项始终可激活；减少动效：取消位移与透明度过渡，滚动阈值后直接切换显示。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=scroll-away-nav&scope=app)
- `pull-to-refresh` — **下拉刷新 / Pull to Refresh** — iOS / Android — category: gesture — 触发：在列表顶部继续下拉超过 64px；行为：顶部露出指示器并文案变为「松开刷新」，释放后进入加载态，完成后回弹；参数：释放阈值 64px / 回弹 300ms / 最小加载 600ms；时序：时长 300ms / 阈值 64px；适用：有时效性的列表（消息、订单、行情）；避免：静态表单页与详情页，容易误触且没有可刷新的内容；取消：未过阈值释放或手势转为滚动时归位；刷新中离页会中止请求并忽略迟到结果；键盘替代：提供可见刷新按钮，支持 Enter/Space；Web 可用 Ctrl/Cmd+R；减少动效：取消跟手与回弹，直接用加载文案和完成提示反馈。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=pull-to-refresh&scope=app)
- `swipe-to-action` — **左滑操作 / Swipe Actions** — iOS / Android — category: gesture — 触发：单行向左滑动超过 32px；行为：行内容左移，右侧露出「删除 / 更多」按钮；滑动不足时回弹归位；参数：吸附阈值 32px / 按钮宽 72px / 回弹 200ms；时序：时长 200ms / 阈值 32px；适用：消息、待办、收藏等高频治理型列表；避免：一个列表里同时出现左滑和右滑两套操作，用户记不住；取消：反向滑动、点击行内容或手势中断时回弹；删除前保留确认；键盘替代：行为行提供更多按钮；方向键进入操作，Enter 确认，Esc 收起；减少动效：取消跟手位移，改为即时展开操作按钮并保留清晰焦点。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=swipe-to-action&scope=app)
- `long-press-menu` — **长按菜单 / Long-press Menu** — iOS / Android / Web — category: gesture — 触发：按住元素 400ms 以上；行为：触觉反馈后浮出操作菜单，元素轻微放大并带投影；参数：触发 400ms / 放大 1.04 / 菜单淡入 120ms；时序：时长 120ms / 阈值 400ms 长按；适用：列表项的次级操作、图片保存、快捷预览；避免：把唯一入口藏在长按里，普通用户永远找不到；取消：提前松手、移出元素或开始滚动时取消；点击外部或 Esc 关闭菜单；键盘替代：聚焦元素后按 Shift+F10 或 ContextMenu 键打开；菜单支持方向键和 Esc；减少动效：取消长按放大和涟漪，菜单直接显示并保留焦点管理。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=long-press-menu)
- `drag-sheet` — **拖拽底部弹层 / Draggable Sheet** — iOS / Android — category: gesture — 触发：按住拖拽把手向上/向下拖动；行为：弹层跟随手指移动，释放后吸附到最近的停靠点（25% / 60% / 100%）；参数：停靠点 25/60/100 / 吸附 260ms / 阻尼 0.92；时序：时长 260ms / 阈值 25 / 60 / 100% 停靠点；适用：商品规格、评论、地图详情等需要多层级的内容；避免：弹层里再放需要上下滚动到底的长列表，两套滚动手势会打架；取消：拖出关闭区、点击遮罩或按 Esc 关闭；中断时回到最近停靠点；键盘替代：提供展开/收起按钮；Tab 浏览内容，Esc 关闭并还原触发点焦点；减少动效：取消跟手和吸附动画，停靠点改为即时切换。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=drag-sheet&scope=app)
- `sticky-header` — **吸顶表头 / Sticky Header** — Web — category: scroll — 触发：表头滚动到容器顶部；行为：表头固定在顶部并加投影区分层级，横向滚动时首列保持吸附；参数：top: 64px / 阴影 rgba(16,24,40,.08) / z-index 10；时序：阈值 top: 64px；适用：数据表格、长列表分组标题；避免：页面本身已有 sticky 导航时再叠一层，会吃掉过多首屏；取消：表头滚出容器或路由切换时取消固定；滚动位置重置时同步解除首列吸附；键盘替代：保留原生滚动和表头筛选控件；Tab 可到达操作，PageUp/PageDown 翻屏；减少动效：保留吸顶定位，移除阴影与滚动过渡，不改变表格信息层级。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=sticky-header&scope=web)
- `stagger-reveal` — **列表错峰入场 / Staggered Reveal** — Web / iOS / Android — category: transition — 触发：列表进入视口 / 数据加载完成；行为：条目按 40ms 间隔依次淡入上移，避免整块内容同时闪现；参数：间隔 40ms / 单条 320ms / translateY(8px) / ease-out；时序：时长 320ms / 曲线 ease-out / 阈值 40ms 间隔；适用：卡片网格、首屏内容、空态切换；避免：超过 12 条时不要全量错峰，只处理首屏可见部分；取消：条目离开视口、列表更新或快速切页时跳过未执行动画；只处理当前可见项；键盘替代：动画不阻塞 Tab；条目进入后按原 DOM 顺序聚焦；减少动效：取消错峰和位移，所有条目直接显示。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=stagger-reveal)
- `infinite-scroll` — **无限滚动加载 / Infinite Scroll** — Web / iOS / Android — category: scroll — 触发：滚动到距底部 200px；行为：底部出现加载行并追加数据；无更多数据时显示「没有更多了」；参数：预加载距离 200px / 加载中文案 / 失败可重试；时序：阈值 200px 预加载距离；适用：信息流、搜索结果、动态列表；避免：需要回到特定位置的表格与后台列表，请保留分页器；取消：离页、筛选变化或请求失败时停止触发；未返回前不重复加载；键盘替代：保留加载更多按钮和分页入口；失败后可用 Tab 聚焦重试；减少动效：保留自动加载，取消滚动平滑和加载行动画，用文字提示进度。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=infinite-scroll)
- `optimistic-feedback` — **乐观更新反馈 / Optimistic Update** — Web / iOS / Android — category: feedback — 触发：点击「收藏 / 点赞 / 关注」等可逆操作；行为：界面立即更新并弹出轻提示；请求失败时回滚并提示原因；参数：本地更新 0ms / 提示 1.5s / 失败回滚 + 错误提示；时序：时长 1.5s 提示停留；适用：点赞、收藏、关注等高频低风险操作；避免：支付、删除等不可逆操作，必须等接口成功再反馈；取消：请求失败回滚并提示；撤销窗口内可恢复，提示可被 Esc 关闭；键盘替代：触发按钮支持 Enter/Space；提示内撤销按钮可 Tab 聚焦并激活；减少动效：保留即时状态和错误回滚，取消提示滑入与缩放。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=optimistic-feedback)
- `double-tap-like` — **双击点赞 / Double-tap Like** — iOS / Android — category: gesture — 触发：在内容区域 300ms 内连续点击两次；行为：心形图标在点击位置放大弹出并淡出，同时点亮点赞状态；参数：连击窗口 300ms / 弹出 420ms / 缩放 0.4→1.2→1；时序：时长 420ms / 阈值 300ms 连击窗口；适用：图片流、短视频等内容消费场景；避免：把双击当唯一入口，必须同时保留可见的点赞按钮；取消：超过 300ms 或移动超过阈值按单击处理；再次点击可见点赞按钮可取消；键盘替代：点赞按钮支持 Enter/Space，并用 aria-pressed 播报状态；减少动效：取消心形弹出和缩放，仅即时更新点赞图标、数量与状态。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=double-tap-like&scope=app)
- `undo-snackbar` — **可撤销轻提示 / Undo Snackbar** — Web / iOS / Android — category: feedback — 触发：删除、移出列表或完成可逆操作；行为：底部轻提示说明结果并提供撤销；倒计时结束后操作才最终生效；参数：默认 6s / 长文本 10s / 最多 1 条主操作 / 进度更新 80ms；时序：时长 6s 默认停留 / 阈值 10s 长文本；适用：单条删除、批量移出、轻量编辑后的快速反悔；避免：支付、权限变更等高风险操作，不要用自动消失的轻提示承载确认；取消：倒计时结束或已撤销后结束；新提示不得覆盖尚未处理的撤销机会；键盘替代：提示使用 role=status，撤销按钮可 Tab 聚焦并用 Enter/Space 激活；减少动效：保留撤销按钮与剩余时间文本，取消滑入、缩放和进度动画。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=undo-snackbar)
- `async-state-transition` — **异步状态过渡 / Async State Transition** — Web / iOS / Android — category: feedback — 触发：提交表单、保存内容或发起异步请求；行为：依次呈现处理中、成功或失败；保留输入，合并重复请求并支持重试；参数：防抖 250ms / 最短加载 400ms / 超时 10s / 重试 2 次；时序：时长 400ms 最短加载 / 阈值 250ms 防抖；适用：保存、上传、登录及需要明确结果的后台操作；避免：极快的本地计算，没有必要让用户等待一个刻意延长的加载态；取消：重复提交、离页或输入失效时中止旧请求；失败保留表单并允许重试；键盘替代：提交按钮支持 Enter/Space 并标注 aria-busy；错误后可聚焦重试；减少动效：状态直接切换，加载改用文字和静态指示，不旋转或闪烁。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=async-state-transition)
- `skeleton-to-content` — **骨架屏到内容 / Skeleton to Content** — Web / iOS / Android — category: transition — 触发：首屏或局部数据开始加载；行为：用同尺寸骨架占位，数据到达后短暂交叉淡入，避免布局跳动；参数：骨架对齐 ±2px / 交叉淡入 180ms / 内容稳定 300ms；时序：时长 180ms 交叉淡入 / 阈值 ±2px 骨架对齐；适用：卡片流、商品列表、详情首屏等结构可预测的页面；避免：结构频繁变化的小块内容，骨架可能误导用户或造成闪烁；取消：请求失败切换错误态；离页或新请求到来时取消旧过渡，忽略迟到结果；键盘替代：容器标记 aria-busy；完成后保持焦点，并提供跳转到首个结果的入口；减少动效：取消淡入与位移，用同尺寸内容直接替换骨架，避免布局跳动。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=skeleton-to-content)
- `focus-trap-restore` — **焦点圈定与恢复 / Focus Trap and Restore** — Web — category: feedback — 触发：打开模态框、抽屉或全屏对话框；行为：Tab 在弹层内循环，背景不可交互；关闭后焦点回到打开前元素；参数：打开 180ms / 关闭 120ms / 焦点守卫 0ms / 背景 inert；时序：时长 180ms 打开 / 120ms 关闭 / 曲线 ease-out；适用：必须完成或明确退出的模态流程、安全确认对话框；避免：非模态浮层与可并行操作的侧栏，圈定焦点会阻断主任务；取消：Esc、关闭按钮或路由离开时释放焦点约束，并恢复到打开前元素；键盘替代：打开后聚焦首个操作；Tab/Shift+Tab 循环，Esc 关闭；背景 inert；减少动效：取消遮罩和弹层淡入缩放，焦点约束与恢复逻辑保持不变。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=focus-trap-restore&scope=web)
- `swipe-back` — **边缘滑动返回 / Swipe Back** — iOS / Android — category: gesture — 触发：从屏幕左缘向右滑动；行为：当前页面跟手右移并露出上一页；过阈值后返回，不足则回弹；参数：边缘热区 24px / 阈值 80px 或 0.5px/ms / 回弹 220ms；时序：时长 220ms / 阈值 80px 或 0.5px/ms；适用：详情页、图片浏览、层级较深的移动端页面；避免：左缘存在横向轮播、抽屉或游戏操控时，避免抢占边缘手势；取消：识别到纵向滚动、未过阈值或系统返回冲突时回弹；多指触摸取消手势；键盘替代：提供可见返回按钮；Web 支持 Alt+Left，并保证浏览器后退可用；减少动效：取消页面跟手位移，过阈值后直接返回并用文字标题提示位置。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=swipe-back&scope=app)
- `drag-reorder` — **拖拽排序 / Drag Reorder** — Web / iOS / Android — category: gesture — 触发：按住拖拽手柄并移动项目；行为：项目抬升，其他条目让位；释放后提交新顺序并读屏播报；参数：长按 160ms / 抬升 4px / 自动滚动 8px/帧 / 落位 220ms；时序：时长 220ms 落位 / 阈值 160ms 长按；适用：优先级列表、栏目排序、自定义导航与任务看板；避免：顺序不可更改或行内有复杂控件时，不要提供无效拖拽入口；取消：Esc、pointercancel 或拖出列表时恢复原顺序；落点无效不提交；键盘替代：手柄聚焦后 Space 拾取，方向键移动，Space 放下，Esc 取消；减少动效：取消抬升和位移动画，顺序即时更新并保留读屏播报。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=drag-reorder)
- `command-palette-keyboard` — **命令面板键盘流 / Command Palette Keyboard** — Web — category: feedback — 触发：按 Ctrl/Cmd+K 或点击全局搜索入口；行为：打开可搜索的命令面板；上下键选择，Enter 执行，Esc 关闭并恢复焦点；参数：打开 180ms / 搜索防抖 120ms / 最多 8 条 / 焦点环 2px；时序：时长 180ms / 阈值 120ms 防抖；适用：高频跳转、创建对象、执行跨页面命令的专业工具；避免：功能很少的移动端页面，不要用隐藏快捷键取代主导航；取消：Esc 或点击遮罩关闭并还原焦点；结果更新时取消过期导航；键盘替代：Ctrl/Cmd+K 打开，上下键选择，Enter 执行，Esc 关闭，全程可读屏；减少动效：取消浮层缩放和列表错峰，直接显示结果并保留完整键盘导航。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=command-palette-keyboard&scope=web)
- `page-transition` — **页面转场 / Page Transition** — Web / iOS / Android — category: transition — 触发：路由切换或浏览器前进后退；行为：旧页短暂停留后退出，新页淡入并轻移；各路由独立恢复滚动位置；参数：旧页停留 80ms / 新页 240ms / 位移 12px / 滚动恢复 0ms；时序：时长 240ms / 阈值 12px 位移；适用：内容层级清晰、需要保持空间连续感的页面切换；避免：表单未保存或请求未完成时，不要用转场掩盖状态丢失风险；取消：快速连续导航时取消旧动画，仅提交最终路由；后退恢复对应滚动与焦点；键盘替代：链接与按钮保持原生激活方式；路由完成后聚焦主标题并播报页面名；减少动效：取消滑动和交叉淡入，路由内容即时切换，仅保留焦点管理。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=page-transition)
- `shared-element-transition` — **共享元素转场 / Shared Element Transition** — Web / iOS / Android — category: transition — 触发：从列表卡片进入图片或内容详情；行为：卡片图片连续放大为详情主图，标题随后接入；返回时逆向还原位置；参数：几何 320ms / 遮罩 180ms / 错峰 60ms / 降级淡入 120ms；时序：时长 320ms 几何 / 180ms 遮罩 / 阈值 60ms 错峰；适用：图片流、商品卡片、媒体列表到沉浸式详情；避免：同一元素同时被多处引用或图片比例差异过大时，容易产生跳动；取消：快速返回、重复打开或源元素离屏时取消变形，回退为普通页面切换；键盘替代：卡片支持 Enter 打开；详情页聚焦标题，Esc 或返回键回到原卡片并恢复焦点；减少动效：取消几何插值和缩放，源位置与详情直接切换，不模拟元素飞行。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=shared-element-transition)
- `web-scroll-header` — **网页滚动表头 / Web Scroll Header** — Web — category: scroll — 触发：页面向下滚动超过 16px，向上滚动任意距离；行为：大标题收缩为紧凑导航，向下时收起次要信息，向上时恢复完整表头；参数：方向阈值 16px / 折叠 180ms / 标题缩放 0.72 / 顶部容差 4px；时序：时长 180ms / 阈值 16px 方向阈值；适用：文档、商品详情、长文章与带主标题的内容站；避免：首屏需要完整品牌展示或表头承载复杂筛选时，不要过度压缩；取消：回到顶部、输入框聚焦或路由变化时恢复完整表头；不隐藏关键操作；键盘替代：导航按钮始终可 Tab 聚焦；PageUp/PageDown、Home/End 保持原生滚动行为；减少动效：取消标题缩放和表头折叠动画，直接切换紧凑状态并保留导航。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=web-scroll-header&scope=web)
- `keyboard-avoidance` — **键盘避让 / Keyboard Avoidance** — Web / iOS / Android — category: gesture — 触发：输入框聚焦且软键盘遮挡当前字段；行为：收缩可视区域并上移内容，使字段和提交按钮留在键盘上方；参数：触发间距 120px / 平移 180ms / 安全区 12px / 重算 60fps；时序：时长 180ms / 阈值 120px 触发间距；适用：登录、聊天、搜索与长表单等输入密集型移动页面；避免：页面没有输入控件或使用外接键盘时，不要无故压缩布局；取消：输入框失焦、键盘收起或旋转屏幕时停止偏移；重新计算可视区域与安全区；键盘替代：Tab 切换字段，Enter 完成；外接键盘不触发避让，保留系统默认行为；减少动效：取消平滑平移，改用即时布局收缩，始终保证当前字段可见。[示例](https://theemou.github.io/UI-Muse/interactions?interaction=keyboard-avoidance)

## 组件状态

- `default` — **默认 / Default** — 组件未被操作、也未等待系统处理时的稳定形态，是其他状态的对照基线。；反馈：用清晰的边界、标签和主次层级说明「可以做什么」，不要额外添加装饰性动效。；无障碍：保留原生语义与可见标签；仅靠图标表达含义时提供无障碍名称，文本对比度至少达到 WCAG AA。；避免：不要把加载、错误或不可用信息藏进默认态，也不要用默认态冒充禁用态。。[示例](https://theemou.github.io/UI-Muse/states?state=default)
- `hover` — **悬停 / Hover** — 鼠标指针位于可交互元素上方时的预览状态，用于提示元素可点击或可查看详情。；反馈：以背景、边框或轻微投影变化表达可交互性，变化应局限在元素自身并保持布局不跳动。；无障碍：Hover 只是增强效果，不能成为显示关键信息的唯一方式；键盘聚焦与触屏点击必须有等价反馈。；避免：不要在移动端依赖 hover 展开操作，也不要让元素在悬停时大幅位移或改变尺寸。。[示例](https://theemou.github.io/UI-Muse/states?state=hover)
- `focus` — **聚焦 / Focus** — 元素通过键盘 Tab、程序调用或输入焦点获得焦点时的状态，标明当前操作落点。；反馈：显示连续、清晰且与背景分离的焦点环；输入框同时呈现聚焦边框，不能只改变文字颜色。；无障碍：焦点顺序符合视觉与阅读顺序，焦点环不能被裁切；使用 :focus-visible 保留必要的键盘提示。；避免：不要移除 outline 后没有替代焦点样式，也不要把焦点环画得与禁用边框难以区分。。[示例](https://theemou.github.io/UI-Muse/states?state=focus)
- `pressed` — **按下 / Pressed** — 鼠标、手指或空格键按住组件、尚未释放时的瞬时状态，确认操作已被接收。；反馈：通过轻微缩放、压暗背景或水波给出即时响应，释放后恢复；长按操作需另有进度或菜单反馈。；无障碍：键盘 Enter 与 Space 应触发等价状态；按压反馈不能替代提交结果，也不能阻断辅助技术朗读。；避免：不要在按下时改变布局或替换文案，也不要把长按作为删除等关键操作的唯一入口。。[示例](https://theemou.github.io/UI-Muse/states?state=pressed)
- `disabled` — **禁用 / Disabled** — 组件当前不可操作，但界面仍需解释为什么不可用，避免让用户误以为页面失灵。；反馈：降低视觉强调并阻止交互，同时在字段或操作附近用文本说明前置条件或缺失权限。；无障碍：禁用控件不进入 Tab 顺序；需要解释原因时优先使用可聚焦的只读说明或 aria-describedby。；避免：不要用禁用态掩盖表单校验失败，也不要让唯一的主要操作长期禁用而没有恢复路径。。[示例](https://theemou.github.io/UI-Muse/states?state=disabled)
- `loading` — **加载 / Loading** — 系统正在获取数据或执行操作，用户需要知道请求已生效且可以预期后续结果。；反馈：优先保留既有布局并显示骨架屏或局部指示器；文案说明正在加载什么，失败后提供重试。；无障碍：为动态区域添加 aria-busy，关键结果通过礼貌的 live region 宣告；超过数秒的等待应提供取消或进度。；避免：不要用全屏遮罩替代局部加载，也不要让多个加载动画同时争夺注意力或无限期不给出结果。。[示例](https://theemou.github.io/UI-Muse/states?state=loading)
- `error` — **错误 / Error** — 操作失败、数据异常或输入不合法，需要指出问题位置、原因与可执行的恢复方式。；反馈：在问题附近显示具体错误文案与图标，保留用户已输入内容，并提供重试、修改或返回入口。；无障碍：错误不能只靠红色表达；字段错误使用 aria-invalid 与 aria-describedby 关联，提交失败后把焦点移到错误摘要。；避免：不要只显示「操作失败」或弹出一个无法定位问题的 toast，也不要在报错时清空整个表单。。[示例](https://theemou.github.io/UI-Muse/states?state=error)
- `empty` — **空状态 / Empty** — 当前没有数据可展示，可能是首次使用、筛选无结果或内容已被清空。；反馈：说明为什么为空，并给出创建、清除筛选或查看示例等下一步；插图与文案应保持简洁。；无障碍：空状态使用普通可读文本而非图片传达原因；引导操作必须是真实可聚焦控件，不要模拟可点击插图。；避免：不要把网络错误或权限不足伪装成空状态，也不要在空页面堆叠多个同等强调的主按钮。。[示例](https://theemou.github.io/UI-Muse/states?state=empty)
- `selected` — **选中 / Selected** — 用户已从多个选项、列表行或导航目标中做出选择，当前值或范围需要被明确标识。；反馈：使用勾选标记、选中底色或标签表达当前值；批量选择时同步显示已选数量与可执行操作。；无障碍：选择控件暴露 aria-selected、aria-checked 或原生 checked；状态变化需可被屏幕阅读器感知。；避免：不要只改变透明度来表达选中，也不要把 hover 样式当作选中样式，避免用户无法判断当前值。。[示例](https://theemou.github.io/UI-Muse/states?state=selected)

## 页面范式

- `login` — **登录注册页 / Authentication** — Web / iOS / Android — 围绕单一账号凭证任务，集中呈现品牌、表单、协议与替代登录方式。；布局：单列居中卡片；Web 可拆为品牌区与表单区，App 使用顶部返回与单列表单，主按钮贴近内容底部。；组件：LoginPattern / 登录注册; Input / 输入框; Checkbox / 复选框; Button / 按钮; Form / 表单; Message / 消息提示；状态：default; focus; pressed; loading; error; disabled；适用：账号密码登录; 注册与首次设置凭证; 需要验证码或第三方登录的认证流程；避免：不要在登录页堆叠营销内容；不要在提交失败后清空已填写信息或把验证码藏在多层跳转后。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=login)
- `list` — **资源列表页 / Resource List** — Web / iOS / Android — 用筛选、数据集合与分页帮助用户快速定位、比较和批量管理同类资源。；布局：页头标题与主操作；下方为查询区、批量操作条、表格或卡片列表，最后是分页与结果统计。；组件：ListPage / 列表页; SearchBar / 搜索栏; Table / 表格; Pagination / 分页; Tag / 标签; Button / 按钮; Empty / 空状态; Loading / 加载；状态：default; focus; loading; error; empty; selected; disabled；适用：订单、用户、内容管理; 需要筛选和批量处理的数据集合; 桌面表格与移动卡片列表；避免：不要让筛选条件长期占据首屏；不要在移动端直接压缩桌面表格，也不要隐藏已选数量和批量出口。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=list)
- `detail` — **对象详情页 / Object Detail** — Web / iOS / Android — 围绕一个对象组织概览、状态、分区信息与操作记录，支持用户理解上下文后决策。；布局：对象头部包含标题、状态与主操作；主体使用描述信息、Tabs 或时间轴分区，关联内容保持次级层级。；组件：DetailPage / 详情页; Descriptions / 描述列表; Tabs / 标签页; Timeline / 时间轴; Tag / 标签; Button / 按钮; Empty / 空状态; Loading / 加载；状态：default; loading; error; empty; disabled；适用：订单与工单详情; 客户或项目档案; 需要展示变更记录的对象页；避免：不要把详情写成无层级的长表单；不要在主操作旁放置过多同级危险按钮，也不要让状态标签脱离对象标题。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=detail)
- `settings` — **设置页 / Settings** — Web / iOS / Android — 按任务分组呈现偏好、账号与安全配置，让用户明确每项设置的影响并安全保存。；布局：Web 使用左侧分组导航与右侧设置卡片；App 使用分组列表，变更后提供明确保存状态或即时生效提示。；组件：UserCenter / 个人中心; List / 列表; Switch / 开关; Radio / 单选框; Button / 按钮; Modal / 对话框; Message / 消息提示；状态：default; focus; selected; loading; error; disabled；适用：通知与外观偏好; 账号、安全与隐私设置; 工作区或设备配置；避免：不要把低频危险操作与高频偏好混在一起；不要使用含义模糊的开关标签，也不要让保存按钮长期缺失。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=settings)
- `approval` — **审批处理页 / Approval Review** — Web / iOS / Android — 让审批人快速理解申请内容、当前节点与历史意见，并完成通过、退回或补充信息。；布局：顶部突出申请人、事项与待办状态；主体展示申请摘要、进度步骤和审批时间轴，底部固定主决策操作。；组件：Steps / 步骤条; Timeline / 时间轴; Card / 卡片; Descriptions / 描述列表; Button / 按钮; Modal / 对话框; Message / 消息提示; Tag / 标签；状态：default; selected; loading; error; disabled; pressed；适用：请假、采购与费用审批; 内容发布审核; 需要留痕的企业协作流程；避免：不要把通过和拒绝做成同等视觉权重；不要在未确认不可逆后果时自动提交，也不要丢失历史审批意见。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=approval)
- `search-results` — **搜索结果页 / Search Results** — Web / iOS / Android — 保留查询上下文，通过筛选、排序与结果摘要帮助用户从大量命中项中继续收敛。；布局：顶部为可编辑搜索框；其下展示结果数量、筛选 chips 与排序，主体为结果列表，底部或顶部提供分页。；组件：SearchBar / 搜索栏; List / 列表; Tag / 标签; Empty / 空状态; Loading / 加载; Pagination / 分页; Button / 按钮；状态：default; focus; loading; error; empty; selected；适用：站内全局搜索; 商品、文档或帮助中心检索; 带多维筛选的查询结果；避免：不要在用户修改关键词后仍展示旧结果而不提示；不要用空状态代替加载失败，也不要让筛选条件无法逐个清除。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=search-results)
- `notification-center` — **通知中心 / Notification Center** — Web / iOS / Android — 聚合系统与业务通知，按重要程度和已读状态帮助用户快速处理需要关注的事项。；布局：页头包含全部已读操作与分类 Tabs；通知按时间或类型分组，每行展示来源、摘要、时间和未读标记。；组件：NavBar / 顶部导航栏; Tabs / 标签页; List / 列表; Avatar / 头像; Badge / 徽标; Empty / 空状态; Button / 按钮；状态：default; selected; empty; loading; pressed；适用：订单与系统消息; 协作待办与提及; 需要批量已读和跳转详情的消息流；避免：不要把推广通知与安全提醒混排；不要仅用红点表达未读，也不要让全部已读操作无法撤销或确认。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=notification-center)
- `onboarding` — **新手引导页 / Onboarding** — Web / iOS / Android — 用少量步骤说明核心价值并完成必要偏好，让用户尽快进入第一次成功体验。；布局：顶部显示可退出的进度；主体为单张插图或演示、短标题和说明，底部提供上一步、跳过与继续操作。；组件：Steps / 步骤条; Image / 图片; Button / 按钮; Checkbox / 复选框; NavBar / 顶部导航栏；状态：default; pressed; selected; disabled; loading；适用：首次启动与注册后引导; 权限请求前的价值说明; 三至五步的偏好选择；避免：不要一次要求过多权限；不要用无法跳过的长教程阻塞使用，也不要让继续按钮在未满足条件时毫无解释。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=onboarding)
- `permission-error` — **权限与访问异常页 / Permission Error** — Web / iOS / Android — 解释访问被拒绝的原因，区分未登录、无权限与资源不存在，并提供明确的恢复路径。；布局：页面中央或上部展示状态码、简短原因与主恢复操作；下方提供次要入口，保留返回与联系管理员方式。；组件：Result / 结果页; Empty / 空状态; Button / 按钮; Link / 链接; NavBar / 顶部导航栏；状态：default; error; loading; disabled；适用：未登录或登录态过期; 角色权限不足; 链接失效或访问资源不存在；避免：不要把所有异常都写成 404；不要暴露敏感资源信息，也不要让无权限用户反复看到同一个无效主按钮。。[示例](https://theemou.github.io/UI-Muse/patterns?pattern=permission-error)

## 实现与无障碍指南

- `aa-text-contrast` — **正文与控件文字满足 AA 对比度** — category: accessibility — platform: all — severity: high — 主归属：Typography / 排版 — 灰色正文、浅色描边和降低透明度的禁用态，在强光或低视力环境下会直接消失。；原则：普通文本至少 4.5:1，大文本与控件边界至少 3:1，并按真实背景色实测，不要只看色板。；该做：正文与背景实测对比 ≥ 4.5:1，大标题 ≥ 3:1; 控件边界、开关轨道、图表网格 ≥ 3:1; 禁用态保留可读性，不低于 3:1 并配文字说明；别做：用 #9CA3AF 做正文，放白底上只有 2.5:1; 只核对主色与白色，忽略浅色表面上的次要文字；对照：color: #475467; /* on #FFFFFF → 7.6:1 */ // color: #9CA3AF; /* on #FFFFFF → 2.5:1 */；相关组件：Typography / 排版; Button / 按钮; Input / 输入框; Tag / 标签。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=aa-text-contrast)
- `visible-keyboard-focus` — **键盘焦点始终可见** — category: accessibility — platform: all — severity: critical — 主归属：Button / 按钮 — 移除 outline、焦点环被 overflow 裁切，或鼠标点击也留焦点环，都会让键盘用户失去位置感。；原则：所有可交互元素保留高对比焦点环，用 :focus-visible 区分键盘与鼠标，弹层关闭后把焦点还给触发元素。；该做：焦点环 2px、偏移 2px，与背景对比 ≥ 3:1; 用 :focus-visible 只在键盘操作时显示; 弹层关闭后把焦点还给触发按钮；别做：全局 outline: none 却没有替代焦点样式; 把焦点环画在 overflow: hidden 的容器里，被裁掉一半；对照：.btn:focus-visible { outline: 2px solid #0f6cbd; outline-offset: 2px; } // *:focus { outline: none; }；相关组件：Button / 按钮; Input / 输入框; Modal / 对话框; Drawer / 抽屉。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=visible-keyboard-focus)
- `touch-target-size` — **触控目标足够大且留出间距** — category: accessibility — platform: app — severity: high — 主归属：Button / 按钮 — 24px 的图标按钮和相邻过密的选择项，在移动端会持续误触，也会挡住运动障碍用户。；原则：视觉尺寸可以小，热区至少 44×44pt（Android 48×48dp），相邻热区之间留 8px。；该做：图标按钮用 padding 撑到 44×44pt; 列表行内操作之间留 8px 以上间距; 热区重叠时只保留一个可点区域；别做：把 18px 的图标本身当点击区; 在一行里并排三个 24px 的图标按钮；对照：.icon-btn { width: 44px; height: 44px; } .icon-btn svg { width: 18px; } // <button style="width:24px;height:24px"><svg width="24" /></button>；相关组件：Button / 按钮; Icon / 图标; Checkbox / 复选框; FloatingActionButton / 悬浮操作按钮。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=touch-target-size)
- `announce-async-status` — **异步状态变化能被辅助技术感知** — category: accessibility — platform: all — severity: high — 主归属：Loading / 加载 — 加载、成功、失败只发生在视觉层时，读屏用户不知道任务是否结束。；原则：加载区域加 aria-busy，结果用 aria-live="polite" 宣告，错误与字段通过 aria-describedby 关联。；该做：加载容器 aria-busy="true"，结束后改回 false; 结果提示放在 role="status" 的 live region 里; 错误信息用 id 关联到对应输入框；别做：只把按钮文案从「保存」换成「保存中」; 把所有变化都塞进 aria-live="assertive"；对照：<div role="status" aria-live="polite">已保存</div> // <div class="toast">已保存</div>；相关组件：Loading / 加载; Message / 消息提示; Form / 表单; Skeleton / 骨架屏。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=announce-async-status)
- `state-needs-multiple-cues` — **状态不能只靠颜色区分** — category: accessibility — platform: all — severity: high — 主归属：Tag / 标签 — 只用红绿、深浅或透明度表达错误、选中与禁用，会同时误导色觉障碍用户和快速浏览者。；原则：每种状态至少两条线索：颜色加图标、文字、勾选或线型；选中态要显示当前值。；该做：错误态用颜色加图标加文字说明; 选中项加勾选标记或字重变化; 禁用态保留标签，不用透明度猜；别做：表格行只靠底色标出选中; 红绿两个圆点表示在线与离线；对照：<span class="err"><Icon name="alert" /> 金额格式不正确</span> // <span style="color:red">金额格式不正确</span>；相关组件：Tag / 标签; Checkbox / 复选框; Radio / 单选框; Table / 表格。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=state-needs-multiple-cues)
- `dark-surface-boundaries` — **深色界面用描边而非投影分层** — category: accessibility — platform: all — severity: medium — 主归属：Card / 卡片 — 深色界面的阴影几乎不可见，只靠投影分层会让卡片、表格和弹层糊成一片。；原则：深色下用 1px 提亮描边或表面色差建立层级，投影只作辅助；同一层级只用一种手法。；该做：卡片用 border: 1px solid 提亮色; 弹层用更亮的表面色加描边; 表格行分隔线保持可见，不低于 1px；别做：深色下继续照搬浅色的 0 8px 24px 阴影; 同一张卡片既加深描边又加投影再加模糊；对照：background: #18181b; border: 1px solid #3f3f46; // background: #18181b; box-shadow: 0 8px 24px rgba(0,0,0,.4);；相关组件：Card / 卡片; Divider / 分割线; List / 列表; Table / 表格。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=dark-surface-boundaries)
- `heading-order` — **标题层级连续且只用一个 h1** — category: accessibility — platform: web — severity: medium — 主归属：Typography / 排版 — 跳过层级或用 div 模拟标题，会让读屏的标题导航失效，页面结构也无法被索引。；原则：每页一个 h1，层级不跳级；视觉大小交给样式，不要用标签层级换字号。；该做：h1 → h2 → h3 逐级使用; 区块标题用 h2，卡片标题用 h3; 同一页面只出现一个 h1；别做：用 div class="h2" 当区块标题; 为了字小一点就把 h2 写成 h4；对照：<h2>筛选</h2><h3>时间范围</h3> // <div class="text-xl">筛选</div>；相关组件：Typography / 排版; DetailPage / 详情页; ListPage / 列表页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=heading-order)
- `accessible-icon-label` — **图标按钮要有可读名称** — category: accessibility — platform: all — severity: high — 主归属：Icon / 图标 — 只有图形的按钮在无障碍树里是空的，读屏只会念「按钮」，用户不知道会发生什么。；原则：图标按钮给 aria-label；纯装饰图标加 aria-hidden；图标与文字并存时隐藏图标。；该做：用 aria-label 描述动作而不是图形; 装饰图标 aria-hidden="true"; 图标加文字时只保留文字可读；别做：用 title 属性代替 aria-label; 把图标 SVG 直接塞进 button 不给名称；对照：<button aria-label="关闭"><X aria-hidden="true" /></button> // <button><X /></button>；相关组件：Icon / 图标; Button / 按钮; FloatingActionButton / 悬浮操作按钮。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=accessible-icon-label)
- `focus-not-obscured` — **聚焦元素不被吸顶或吸底遮挡** — category: accessibility — platform: web — severity: high — 主归属：NavBar / 顶部导航栏 — 吸顶导航、吸底操作条和浮窗会盖住刚获得焦点的字段，用户看不见自己在输入什么。；原则：用 scroll-margin-top 预留吸顶高度，聚焦元素必须完整落在可视区；浮层不要让主内容区永久变窄。；该做：锚点与表单字段加 scroll-margin-top; 聚焦时把字段滚动到吸顶条下方; 吸底操作条不覆盖最后一行内容；别做：只用 scroll-behavior: smooth 处理锚点; 吸顶导航高度改了但偏移量没改；对照：[id] { scroll-margin-top: 88px; } // html { scroll-behavior: smooth; } /* 无偏移 */；相关组件：NavBar / 顶部导航栏; Modal / 对话框; Drawer / 抽屉; Form / 表单。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=focus-not-obscured)
- `field-level-errors` — **表单错误定位到字段并保留输入** — category: form — platform: all — severity: critical — 主归属：Field / 表单字段 — 只弹一句「提交失败」或把错误集中到顶部，会让用户反复寻找问题并重填。；原则：在字段旁说明原因与修正方式，设置 aria-invalid；失败后聚焦首个错误字段，保留其他有效输入。；该做：错误文案写清原因与修正方式; 字段加 aria-invalid 与 aria-describedby; 提交失败后聚焦错误摘要或首个错误；别做：只在页顶显示「提交失败」; 把错误做成 tooltip，移开就消失；对照：<input aria-invalid="true" aria-describedby="err-1" /><p id="err-1">邮箱缺少 @ 符号</p> // <input class="border-red" />；相关组件：Field / 表单字段; Form / 表单; Input / 输入框; Message / 消息提示。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=field-level-errors)
- `label-visible-not-placeholder` — **标签常驻，placeholder 只做示例** — category: form — platform: all — severity: high — 主归属：Field / 表单字段 — 用 placeholder 当标签，一开始输入就消失，用户无法回看这个字段要填什么。；原则：每个字段有常驻 label，placeholder 只放格式示例；必填用文字或符号说明，并在提交前校验。；该做：label 与输入框用 for/id 关联; 必填项在 label 后标「必填」或星号并说明; placeholder 只写示例值；别做：placeholder="请输入手机号" 且没有 label; 必填只靠红色星号，没有文字说明；对照：<label for="email">邮箱</label><input id="email" placeholder="name@company.com" /> // <input placeholder="邮箱" />；相关组件：Field / 表单字段; Input / 输入框; Select / 选择器; Textarea / 多行文本框。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=label-visible-not-placeholder)
- `validation-timing` — **首次校验放在失焦或提交之后** — category: form — platform: all — severity: high — 主归属：Form / 表单 — 刚输入第一个字符就报格式错误，或在输入过程中反复清空错误，都会让表单显得在跟人吵架。；原则：首次校验在失焦或提交后触发；已有错误的字段在输入时实时更新，但不新增错误。；该做：失焦时校验该字段; 已有错误随输入实时更新; 提交时聚焦第一个错误字段；别做：每次按键都校验并立刻标红; 错误出现后不再随输入更新，直到再次提交；对照：input.addEventListener('blur', validate) // input.addEventListener('input', validate)；相关组件：Form / 表单; Field / 表单字段; Input / 输入框。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=validation-timing)
- `preserve-input-on-error` — **失败时保留已填内容** — category: form — platform: all — severity: high — 主归属：Form / 表单 — 提交失败后清空表单或重置选择，等于让用户从头再填一遍。；原则：失败时保留所有有效输入，只标出问题字段；不要把整个表单状态回滚到初始值。；该做：保留未出错字段的值; 保留已上传成功的文件; 只在用户确认放弃时清空；别做：失败后 form.reset(); 用整页刷新处理提交失败；相关组件：Form / 表单; Field / 表单字段; Message / 消息提示。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=preserve-input-on-error)
- `autocomplete-and-inputmode` — **按语义设置键盘与自动填充** — category: form — platform: app — severity: medium — 主归属：Input / 输入框 — 手机上填手机号、验证码、金额时弹出全键盘，输入效率和多步流程完成率都会下降。；原则：按语义设置 inputmode、autocomplete 与 enterkeyhint，让键盘和系统自动填充配合字段。；该做：手机号用 type="tel" 与 autocomplete="tel"; 验证码用 autocomplete="one-time-code"; 金额用 inputmode="decimal"；别做：所有输入都用 type="text"; 验证码框阻止粘贴；对照：<input inputmode="numeric" autocomplete="one-time-code" /> // <input type="text" />；相关组件：Input / 输入框; AutoComplete / 自动补全; InputNumber / 数字输入框。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=autocomplete-and-inputmode)
- `select-long-list-searchable` — **长选项列表要能搜索** — category: form — platform: all — severity: medium — 主归属：Select / 选择器 — 上百个选项塞进原生下拉，用户只能滚；移动端还会被系统选择器限制样式。；原则：选项超过 15 个时提供搜索或分组；移动端改用底部面板，并保留已选项可见。；该做：超过 15 项加搜索框; 按分组或最近使用排序; 移动端用底部选择面板；别做：把所有城市塞进一个原生 select; 搜索只匹配开头字符，不支持拼音或别名；相关组件：Select / 选择器; Combobox / 组合框; AutoComplete / 自动补全。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=select-long-list-searchable)
- `otp-and-password-fields` — **验证码与密码字段可用** — category: form — platform: app — severity: medium — 主归属：Input / 输入框 — 验证码不自动跳格、密码没有可见切换，会让登录流程多出不必要的失败。；原则：验证码支持整段粘贴与填满自动提交；密码提供可见切换，切换不改变字段值和光标位置。；该做：粘贴 6 位验证码自动分配; 填满后自动提交或聚焦主按钮; 密码切换可见时保留焦点；别做：逐格输入且禁用粘贴; 切换密码可见后清空输入；相关组件：Input / 输入框; Form / 表单; LoginPattern / 登录注册。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=otp-and-password-fields)
- `textarea-autosize-and-counter` — **多行输入自适应高度并显示字数** — category: form — platform: all — severity: low — 主归属：Textarea / 多行文本框 — 固定两行的多行输入会隐藏内容，没有字数提示则让用户在提交时才发现超限。；原则：多行输入随内容增高到上限再滚动，接近上限时显示计数与剩余字数。；该做：内容超过可视高度时增高，到上限后滚动; 接近上限再显示计数; 超限时禁止输入并说明原因；别做：全程隐藏计数，提交时才报超长; 用固定 height 加滚动条承载长文本；相关组件：Textarea / 多行文本框; Input / 输入框; Field / 表单字段。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=textarea-autosize-and-counter)
- `empty-is-not-error` — **区分空数据、加载失败与无权限** — category: feedback — platform: all — severity: high — 主归属：Empty / 空状态 — 三种情况都显示空白或同一张插图，会让用户误以为内容丢失，也会阻断正确的重试路径。；原则：空数据提供创建或清除筛选，加载失败提供重试，无权限说明申请方式；状态码与文案保持一致。；该做：空数据给创建入口; 筛选无结果给清除筛选; 加载失败给重试并保留筛选条件；别做：三种情况共用「暂无数据」; 把 403 显示成空列表；相关组件：Empty / 空状态; Result / 结果页; ListPage / 列表页; Button / 按钮。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=empty-is-not-error)
- `confirm-destructive-actions` — **不可逆操作先确认且默认安全** — category: feedback — platform: all — severity: critical — 主归属：Modal / 对话框 — 删除、发布、审批通过若即时执行或默认聚焦确认，容易造成不可恢复的业务结果。；原则：说明影响范围，默认聚焦取消或安全项；低风险操作用就地气泡确认，别一律弹全屏对话框。；该做：标题写清对象，例如「删除 3 个文件」; 默认焦点放在取消上; 成功后给出可验证的结果反馈；别做：默认焦点落在「删除」上; 用「确定 / 取消」这种看不出后果的文案；对照：<button autofocus>取消</button><button class="danger">删除</button> // <button class="danger" autofocus>删除</button>；相关组件：Modal / 对话框; Button / 按钮; Message / 消息提示; ActionSheet / 操作面板。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=confirm-destructive-actions)
- `loading-preserves-layout` — **加载与状态切换不引起布局跳动** — category: feedback — platform: all — severity: high — 主归属：Skeleton / 骨架屏 — 加载完成后内容突然撑开、按钮文案变长或错误信息挤动字段，会中断视觉追踪并造成误点。；原则：为加载与错误区域预留空间，固定主操作尺寸，优先原地更新内容。；该做：骨架屏与最终内容同尺寸; 按钮 loading 时宽度不变，只换左侧图标; 错误文案预留一行高度；别做：loading 时把按钮文案换成「加载中…」导致宽度跳变; 内容加载后把列表整体下推；对照：<button style="min-width:120px" aria-busy="true">保存</button> // <button>加载中，请稍候…</button>；相关组件：Skeleton / 骨架屏; Loading / 加载; Button / 按钮; Card / 卡片。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=loading-preserves-layout)
- `toast-needs-action` — **一次性提示要能撤销或重试** — category: feedback — platform: all — severity: medium — 主归属：Message / 消息提示 — 提示消失后，用户既无法撤销也无法重试，只能自己回想刚才发生了什么。；原则：可逆操作带「撤销」，失败操作提供「重试」，重要结果留在页面里而不是只飘一下。；该做：删除后给 5–8 秒撤销窗口; 失败提示带重试按钮; 关键结果同时写入页面状态；别做：「已删除」飘 2 秒就消失; 把登录失败只做成 toast；相关组件：Message / 消息提示; Notification / 通知; Alert / 警告提示。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=toast-needs-action)
- `explain-disabled-actions` — **禁用操作要说明原因** — category: feedback — platform: all — severity: medium — 主归属：Button / 按钮 — 灰色按钮能表达不可点，却无法解释是缺权限、未保存还是前置条件不满足。；原则：在操作附近用短文案说明缺失条件并提供解决入口；只读说明需可聚焦或被辅助技术读取。；该做：按钮旁写「需先选择 2 项」; 用 aria-describedby 关联原因; 给出直达条件的链接；别做：只把按钮置灰，不写任何原因; 把原因藏进 hover tooltip；相关组件：Button / 按钮; Tooltip / 文字提示; FormPage / 表单页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=explain-disabled-actions)
- `progress-for-long-tasks` — **超过一秒的任务给出进度** — category: feedback — platform: all — severity: medium — 主归属：Progress / 进度条 — 长任务只显示转圈，用户无法判断是卡住还是在进行，也不知道要不要等。；原则：可估算时给百分比，不可估算时给阶段文案；超过 10 秒提供取消入口。；该做：用 role="progressbar" 暴露当前值; 不可估算时写「正在解析第 3 个文件」; 提供取消并说明取消后的状态；别做：上传 200MB 文件只转圈; 进度条走完却停在 99% 不动；对照：<div role="progressbar" aria-valuenow="42" aria-valuemin="0" aria-valuemax="100"> // <div class="spinner" />；相关组件：Progress / 进度条; Loading / 加载; Upload / 上传。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=progress-for-long-tasks)
- `error-message-actionable` — **错误说明发生了什么和下一步** — category: feedback — platform: all — severity: high — 主归属：Result / 结果页 — 「操作失败，请稍后重试」既没说原因也没给下一步，用户只能反复点同一个按钮。；原则：说明发生了什么、影响范围和下一步动作；不可恢复时给替代路径或联系方式。；该做：写清是网络、权限还是数据问题; 给出重试或返回的具体入口; 不可恢复时给人工通道；别做：只显示错误码 500; 用「系统繁忙」覆盖所有失败原因；相关组件：Result / 结果页; Alert / 警告提示; Message / 消息提示; Empty / 空状态。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=error-message-actionable)
- `platform-back-semantics` — **尊重平台返回与页面层级** — category: navigation — platform: app — severity: high — 主归属：NavBar / 顶部导航栏 — Web 浏览器返回、Android 系统返回与 iOS 边缘返回对弹层和临时页面的预期并不相同。；原则：先关闭最上层弹层或临时视图，再退出当前流程；不要在未保存时静默跳出。；该做：返回先关弹层，再退页面; 未保存时提示并保留草稿; iOS 保留边缘返回手势；别做：用自定义手势覆盖系统返回; 返回直接跳出登录或审批流程；相关组件：NavBar / 顶部导航栏; Modal / 对话框; Drawer / 抽屉; BottomSheet / 底部弹层。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=platform-back-semantics)
- `nav-active-state` — **主导航始终标出当前位置** — category: navigation — platform: app — severity: medium — 主归属：BottomTabBar / 底部标签栏 — 底部标签栏或侧栏没有明确的当前项，用户在多层级页面里会失去位置。；原则：当前项同时用颜色、字重与图标填充表达；二级页面保持所属一级项高亮。；该做：图标填充 + 文字加粗 + 主色; 二级页仍高亮所属一级项; 角标与选中态互不遮挡；别做：只换文字颜色; 进入详情后所有标签都变灰；相关组件：BottomTabBar / 底部标签栏; Menu / 导航菜单; Breadcrumb / 面包屑; Tabs / 标签页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=nav-active-state)
- `tab-overflow` — **标签溢出时可滚动且可键盘切换** — category: navigation — platform: web — severity: medium — 主归属：Tabs / 标签页 — 标签超过容器宽度时被压缩或换行，文字全部截断，方向键也无法切换。；原则：标签横向滚动并保留渐隐边缘；键盘用左右方向键切换，焦点跟随选中项。；该做：容器 overflow-x: auto 且隐藏滚动条; roving tabindex + 左右方向键; 当前标签滚入可视区；别做：把 8 个标签压成等宽小字; Tab 键遍历每个标签；相关组件：Tabs / 标签页; SegmentedControl / 分段控件; Menu / 导航菜单。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=tab-overflow)
- `breadcrumb-depth` — **深层级面包屑要折叠中间层** — category: navigation — platform: web — severity: low — 主归属：Breadcrumb / 面包屑 — 层级深的页面显示完整面包屑会挤掉标题，只显示省略号又看不出自己在哪。；原则：中间层级折叠，首尾保留；移动端只显示上一级与当前页。；该做：保留首页、上一级、当前页; 中间层折叠为可展开菜单; 当前页不加链接；别做：把所有层级平铺，末尾被裁切; 当前页也做成可点击链接；相关组件：Breadcrumb / 面包屑; NavBar / 顶部导航栏; Pagination / 分页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=breadcrumb-depth)
- `pagination-vs-infinite` — **按任务选分页或无限滚动** — category: navigation — platform: all — severity: medium — 主归属：Pagination / 分页 — 无限滚动用在需要回看、对比或分享位置的列表上，用户很难回到刚才那一条。；原则：浏览为主用无限滚动并记住位置，查找与对比为主用分页；两种都要能回到顶部。；该做：无限滚动保留滚动位置与已加载数据; 分页把页码写进 URL; 加载更多显示剩余数量；别做：后台表格用无限滚动; 返回列表后回到顶部；相关组件：Pagination / 分页; List / 列表; Table / 表格。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=pagination-vs-infinite)
- `command-palette-focus-restore` — **命令面板关闭后归还焦点** — category: navigation — platform: web — severity: medium — 主归属：CommandPalette / 命令面板 — 命令面板关闭后焦点丢回 body，键盘用户要重新 Tab 一整轮才能回到原处。；原则：打开时焦点进入搜索框，关闭时还给触发元素；Esc 关闭且不执行。；该做：记住打开前的 activeElement; Esc 只关闭不提交; 方向键移动选中项并滚动到可见；别做：关闭后 focus() 到 body; Enter 同时执行默认项和当前项；相关组件：CommandPalette / 命令面板; Dropdown / 下拉菜单; Modal / 对话框。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=command-palette-focus-restore)
- `responsive-information-density` — **桌面密度不能直接压到移动端** — category: layout — platform: all — severity: high — 主归属：Table / 表格 — 多列表格、紧凑筛选和悬停提示依赖大屏与指针，直接缩小会让内容不可读、不可点。；原则：桌面保留表格与批量操作，移动端改为卡片列表、抽屉筛选和底部操作；按优先级重排而非整体缩放。；该做：移动端每行只留 3–4 个关键字段; 筛选收进底部抽屉; 批量操作移到底部操作条；别做：把 9 列表格横向滚动当移动方案; 用 transform: scale 缩小整页；相关组件：Table / 表格; ListPage / 列表页; Drawer / 抽屉; Tooltip / 文字提示。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=responsive-information-density)
- `respect-safe-areas` — **App 底部与顶部避让系统安全区** — category: layout — platform: app — severity: high — 主归属：BottomTabBar / 底部标签栏 — 底部标签栏、悬浮按钮和输入框紧贴屏幕边缘，会被 Home Indicator、刘海或键盘遮挡。；原则：用 env(safe-area-inset-*) 调整固定栏内边距，键盘弹出时确保输入框与主操作可见。；该做：固定底栏 padding-bottom 加安全区; 悬浮按钮避开 Home Indicator; 横屏与小屏各验一次；别做：底栏写死 56px 高度; 悬浮按钮固定在 bottom: 16px；对照：.tabbar { padding-bottom: calc(8px + env(safe-area-inset-bottom)); } // .tabbar { height: 56px; }；相关组件：BottomTabBar / 底部标签栏; FloatingActionButton / 悬浮操作按钮; NavBar / 顶部导航栏; Form / 表单。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=respect-safe-areas)
- `sticky-header-offset` — **吸顶导航不遮挡锚点目标** — category: layout — platform: web — severity: medium — 主归属：NavBar / 顶部导航栏 — 吸顶导航盖住锚点目标或首行内容，点击目录后看到的是「半行标题」。；原则：锚点目标加 scroll-margin-top，吸顶高度变化时同步更新偏移量。；该做：给锚点目标设置 scroll-margin-top; 吸顶高度变化时同步改偏移; 滚动时导航不闪动高度；别做：只用 scroll-behavior: smooth; 大标题折叠后偏移仍按展开高度算；相关组件：NavBar / 顶部导航栏; Anchor / 锚点; Tabs / 标签页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=sticky-header-offset)
- `grid-min-width` — **网格子项要给 min-width: 0** — category: layout — platform: web — severity: medium — 主归属：Grid / 栅格 — 网格子项内容比轨道宽时会把整页撑出横向滚动，移动端尤其明显。；原则：子项加 min-width: 0，长文本用截断或换行，横向滚动只发生在明确的容器里。；该做：grid 子项统一 min-width: 0; 长标题用 line-clamp 或 break-words; 横向滚动容器加 overflow-x: auto；别做：靠 body overflow-x: hidden 掩盖问题; 在网格里放固定宽度的表格；对照：.grid > * { min-width: 0; } // .grid { overflow-x: hidden; }；相关组件：Grid / 栅格; Card / 卡片; Table / 表格。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=grid-min-width)
- `content-measure` — **正文栏宽控制在 60–75 字符** — category: layout — platform: web — severity: medium — 主归属：Typography / 排版 — 正文铺满宽屏后每行超过 100 个字符，眼睛回行时容易串行。；原则：正文栏宽 60–75ch，宽屏用栏宽或分栏限制，不要靠放大字号解决。；该做：正文容器 max-width: 68ch; 宽屏改双栏或加侧栏; 表格与正文分别控制宽度；别做：正文跟着 1440px 容器铺满; 用 20px 字号掩盖行长问题；对照：article { max-width: 68ch; } // article { width: 100%; }；相关组件：Typography / 排版; Card / 卡片; DetailPage / 详情页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=content-measure)
- `form-width-and-columns` — **表单限制宽度，短字段才并排** — category: layout — platform: web — severity: low — 主归属：Form / 表单 — 字段横跨 1600px，标签和输入框隔得太远，填写时视线来回跳。；原则：单列表单限制在 480–640px；只有成组的短字段才并排，并把相关字段放在同一行。；该做：表单容器 max-width: 640px; 省/市/区这类短字段并排; 长文本字段独占一行；别做：所有字段两栏平铺; 标签左对齐、输入框贴右边；相关组件：Form / 表单; Field / 表单字段; Grid / 栅格。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=form-width-and-columns)
- `respect-reduced-motion` — **为减弱动效偏好提供降级** — category: motion — platform: all — severity: high — 主归属：Carousel / 轮播图 — 无限轮播、视差和大距离位移动画可能引发不适，也会拖慢低性能设备。；原则：响应 prefers-reduced-motion，关闭非必要循环与视差，用透明度或即时切换替代。；该做：减弱动效下停止自动轮播; 用淡入替代位移; 动效不是信息出现的唯一线索；别做：用 JS 定时器轮播且无视系统偏好; 把 400ms 位移原样保留；对照：@media (prefers-reduced-motion: reduce) { .carousel { animation: none; scroll-behavior: auto; } } // setInterval(next, 3000)；相关组件：Carousel / 轮播图; Progress / 进度条; Notification / 通知; Skeleton / 骨架屏。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=respect-reduced-motion)
- `exit-faster-than-enter` — **退场比入场快一半** — category: motion — platform: all — severity: low — 主归属：Modal / 对话框 — 关闭弹层比打开还慢，连续操作时会被上一层的退场动画挡住。；原则：退场时长约为入场的一半，退场期间不阻塞下一次点击。；该做：入场 240ms、退场 120ms; 退场时 pointer-events: none; 同一层级只用一种缓动；别做：关闭也播 400ms 弹性动画; 退场期间还拦截点击；相关组件：Modal / 对话框; Drawer / 抽屉; Popover / 气泡卡片; Dropdown / 下拉菜单。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=exit-faster-than-enter)
- `no-hover-only-actions` — **移动端不能把操作藏在 hover** — category: motion — platform: app — severity: high — 主归属：Dropdown / 下拉菜单 — 触屏没有稳定的指针悬停，依赖 hover 展开的菜单、提示和次级按钮会变得不可发现。；原则：移动端提供可见入口或长按提示；hover 只作桌面增强，并保留点击与键盘等价路径。；该做：行内操作常驻或用「更多」按钮; 长按给出可发现的提示; hover 效果有 focus 等价；别做：桌面靠 hover 显示删除按钮，移动端直接消失; 只给 :hover 写样式；相关组件：Dropdown / 下拉菜单; Button / 按钮; ActionSheet / 操作面板; List / 列表。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=no-hover-only-actions)
- `animate-transform-not-layout` — **动效只动 transform 与 opacity** — category: motion — platform: web — severity: medium — 主归属：Collapse / 折叠面板 — 用 height、top、width 做展开动画会触发整页重排，长列表上明显掉帧。；原则：优先动画 transform 与 opacity；高度变化用 grid-template-rows 或 max-height 配合，必要时用 FLIP。；该做：位移用 translate，缩放用 scale; 展开用 grid-template-rows: 0fr → 1fr; 给动画元素加 will-change 要克制；别做：transition: height 400ms 展开大列表; 同时动 top 与 margin；对照：.panel { transition: transform 180ms ease-out; } // .panel { transition: height 400ms ease; }；相关组件：Collapse / 折叠面板; Drawer / 抽屉; List / 列表。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=animate-transform-not-layout)
- `drag-needs-alternative` — **手势操作要有非手势替代** — category: motion — platform: app — severity: medium — 主归属：PullToRefresh / 下拉刷新 — 下拉刷新、左滑删除只提供手势，运动障碍用户和键盘用户无法完成同一操作。；原则：每个手势操作都有按钮或菜单替代，手势只作为加速路径。；该做：左滑删除同时提供行内菜单; 下拉刷新同时提供顶部按钮; 拖拽排序提供上移/下移；别做：只有左滑能删除; 只有长按能多选；相关组件：PullToRefresh / 下拉刷新; SwipeCell / 滑动单元格; Table / 表格。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=drag-needs-alternative)
- `ios-android-conventions` — **动作面板与确认框按平台习惯** — category: platform — platform: app — severity: medium — 主归属：ActionSheet / 操作面板 — 把 iOS 的底部动作面板直接搬到 Android，或用系统 Alert 承载多选项，都会让用户找不到熟悉的取消位置。；原则：选项列表用平台原生动作面板，确认用平台对话框，取消固定在可预期位置且不具破坏性。；该做：iOS 用 Action Sheet，Android 用 Bottom Sheet; 取消项固定在底部或最左; 破坏性选项标红并二次确认；别做：用 Alert 放五个选项; Android 上照搬 iOS 的取消胶囊；相关组件：ActionSheet / 操作面板; BottomSheet / 底部弹层; Modal / 对话框; Alert / 警告提示。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=ios-android-conventions)
- `keyboard-obscures-input` — **键盘弹出时输入框保持可见** — category: platform — platform: app — severity: high — 主归属：Form / 表单 — 键盘弹出后输入框被遮住，用户看不到输入内容，也看不到错误提示。；原则：聚焦时把字段滚到键盘上方，底部操作条随键盘上移，同时计算安全区高度。；该做：监听键盘高度并调整滚动位置; 底部主按钮随键盘上移; 切换字段时重新计算可见区；别做：只给页面加 padding-bottom; 用固定 300px 估算键盘高度；相关组件：Form / 表单; Input / 输入框; Textarea / 多行文本框; BottomTabBar / 底部标签栏。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=keyboard-obscures-input)
- `web-scroll-restoration` — **返回列表时恢复滚动位置** — category: platform — platform: web — severity: medium — 主归属：ListPage / 列表页 — 从列表进入详情再返回，列表回到顶部，用户丢失浏览位置和筛选条件。；原则：返回时恢复滚动位置与筛选状态，用 history state 或缓存列表数据。；该做：筛选与页码写进 URL; 返回时恢复 scrollTop; 缓存已加载的分页数据；别做：每次进入列表都重新请求第一页; 返回后重置所有筛选；相关组件：ListPage / 列表页; Pagination / 分页; Tabs / 标签页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=web-scroll-restoration)
- `desktop-hover-is-enhancement` — **悬停只是增强，不是唯一入口** — category: platform — platform: web — severity: medium — 主归属：Card / 卡片 — 编辑、删除只放在 hover 出现的浮层里，触屏和键盘用户根本发现不了。；原则：操作入口常驻或可通过聚焦展开，hover 只负责视觉提示。；该做：卡片操作常驻或聚焦可见; hover 提升对比度而非显示新元素; 触屏设备用媒体查询降级；别做：hover 才显示删除按钮; 用 opacity: 0 隐藏操作；相关组件：Card / 卡片; Table / 表格; Menu / 导航菜单。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=desktop-hover-is-enhancement)
- `mobile-input-font-size` — **输入框字号不小于 16px** — category: platform — platform: app — severity: low — 主归属：Input / 输入框 — iOS 上小于 16px 的输入框获得焦点时会自动放大页面，布局跟着跳。；原则：输入框字号不小于 16px；不要用 viewport 禁用缩放来绕过，那会伤害可访问性。；该做：input / textarea / select 字号 ≥ 16px; 需要小字号时用缩放后的设计稿核对; 保留用户缩放能力；别做：用 user-scalable=no 阻止放大; 把 14px 输入框直接放到移动端；对照：input, textarea, select { font-size: 16px; } // <meta name="viewport" content="user-scalable=no" />；相关组件：Input / 输入框; Typography / 排版; DetailPage / 详情页。[示例](https://theemou.github.io/UI-Muse/guidelines?guide=mobile-input-font-size)

