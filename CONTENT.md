# UI Muse 内容目录

> 更新日期：2026-12-03
> 数据基线：85 个组件、57 个变体、46 个可选项、21 个交互、20 种风格、52 组配色、9 种状态、9 个页面范式、46 条指南。

本文档用于快速了解当前已收录内容。完整字段、预览与复制能力以站点页面为准；内容扩展流程见 [HANDOFF.md](./HANDOFF.md)。

## 总览

| 维度 | 数量 |
| --- | ---: |
| 组件 | 85 |
| 形态变体 | 57 |
| 可选项 | 46 |
| 交互模式 | 21 |
| 设计风格 | 20 |
| 风格配色组 | 52 |
| 组件状态 | 9 |
| 页面范式 | 9 |
| 避坑指南 | 46 |
| 组件语义（键盘 / ARIA） | 16 |

组件的风格预览由「组件 × 风格」自动组合，不计为独立内容条目。

语义层只覆盖有明确交互模式的组件（按钮、表单控件、弹层、表格、日期选择等）；纯展示组件不编造键盘行为。字段定义与扩展方式见 [DEVELOPMENT-PLAN.md](./DEVELOPMENT-PLAN.md)。

## 一、组件

### general · 通用组件（5）

构成页面最基本的原子元素，任何产品都绕不开。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `Button` / `button` | 按钮 | Web / iOS / Android | 基础组件 | Btn、操作按钮、基础按钮、Action Button | 表单提交；对话框确认；页面主行动点 |
| `Icon` / `icon` | 图标 | Web / iOS / Android | 基础组件 | 图标、Glyph、Symbol、SVG Icon | 导航项标识；操作按钮内嵌；状态提示 |
| `Typography` / `typography` | 排版 | Web | 基础组件 | Text、文字、Heading、Paragraph | 页面标题体系；长文正文；辅助说明文字 |
| `Link` / `link` | 链接 | Web / iOS / Android | 基础组件 | Anchor Text、超链接、文字链接 | 正文内跳转；协议与帮助文档；次级操作入口 |
| `Divider` / `divider` | 分割线 | Web | 基础组件 | Separator、分隔线、横线 | 列表项分隔；表单分组；内容章节切换 |

### layout · 布局组件（6）

负责页面骨架与元素之间的空间关系。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `Grid` / `grid` | 栅格 | Web | 基础组件 | Row/Col、栅格系统、Columns、Layout Grid | 响应式页面骨架；卡片瀑布流；表单两栏布局 |
| `Layout` / `layout` | 布局 | Web / iOS / Android | 复合组件 | Scaffold、页面框架、Shell | 中后台主框架；移动端页面骨架；文档站结构 |
| `Space` / `space` | 间距 | Web | 基础组件 | Spacing、Gap、Stack、间隔 | 按钮组排列；表单项纵向堆叠；行内标签间隔 |
| `Container` / `container` | 容器 | Web | 基础组件 | Wrapper、内容容器、Max Width | 官网内容区；文档正文；活动页 |
| `Card` / `card` | 卡片 | Web / iOS / Android | 复合组件 | Panel、Tile、卡片容器、Surface | 商品卡片；统计卡片；内容预览 |
| `Collapse` / `collapse` | 折叠面板 | Web / iOS / Android | 复合组件 | Accordion、折叠容器、Expandable Panel、手风琴 | FAQ 问答；表单分区；详情分组 |

### form · 表单组件（19）

采集与校验用户输入，是业务落地的主战场。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `Input` / `input` | 输入框 | Web / iOS / Android | 基础组件 | TextField、Text Input、文本框、单行输入 | 登录表单；搜索框；数值录入 |
| `Select` / `select` | 选择器 | Web / iOS / Android | 复合组件 | Dropdown Select、下拉选择、ComboBox、Picker | 地区选择；标签多选；筛选条件 |
| `Radio` / `radio` | 单选框 | Web / Android | 基础组件 | 单选、Radio Button、单选项 | 性别/类型选择；支付方式；单选问卷 |
| `Checkbox` / `checkbox` | 复选框 | Web / Android | 基础组件 | 多选、Check Box、勾选框 | 权限配置；多选筛选；协议同意 |
| `Switch` / `switch` | 开关 | Web / iOS / Android | 基础组件 | Toggle、开关按钮、Toggle Switch | 设置项开关；暗黑模式切换；功能启停 |
| `DatePicker` / `datepicker` | 日期选择器 | Web / iOS / Android | 复合组件 | Calendar Picker、日期选择、Date Picker | 时间范围筛选；预约日期；生日录入 |
| `TimePicker` / `timepicker` | 时间选择器 | Web / iOS / Android | 复合组件 | Time Select、时间选择、Clock Picker | 会议时间；营业时段；任务截止时间 |
| `Upload` / `upload` | 上传 | Web | 复合组件 | File Upload、文件上传、Dragger、Attachment | 头像上传；批量导入；附件提交 |
| `Form` / `form` | 表单 | Web | 复合组件 | Form Layout、表单容器、Field Group | 登录注册；信息编辑；条件配置 |
| `Slider` / `slider` | 滑块 | Web / iOS / Android | 基础组件 | Range、滑动条、拖动选择 | 音量/亮度；价格区间；阈值设置 |
| `Rate` / `rate` | 评分 | Web / iOS | 基础组件 | Rating、星级评分、Stars | 商品评价；满意度打分；内容收藏分级 |
| `ColorPicker` / `colorpicker` | 颜色选择器 | Web | 复合组件 | Color Picker、取色器、调色板 | 主题配色；图表配色；设计工具 |
| `InputNumber` / `inputnumber` | 数字输入框 | Web / iOS / Android | 基础组件 | Number Input、数值输入、数字步进器、Numeric Field | 商品数量；价格与预算；参数配置 |
| `Combobox` / `combobox` | 组合框 | Web | 复合组件 | Autocomplete、可搜索选择器、Editable Select、自动补全 | 搜索表单字段；标签快速选择；城市自动补全 |
| `TreeSelect` / `treeselect` | 树选择器 | Web | 复合组件 | Tree Select、层级选择、树形下拉、Hierarchy Picker | 部门选择；资源目录选择；多级权限配置 |
| `Cascader` / `cascader` | 级联选择器 | Web / iOS / Android | 复合组件 | Cascade Select、联动选择、多级联动、Nested Picker | 省市区选择；商品分类；组织与项目路径 |
| `Field` / `field` | 表单字段 | Web / iOS / Android | 基础组件 | FormField、Form Item、字段容器、Label Wrapper | 登录与注册表单；设置项字段组；带校验提示的业务表单 |
| `Textarea` / `textarea` | 多行文本框 | Web / iOS / Android | 基础组件 | Text Area、多行输入、长文本输入、Multiline Input | 订单备注；内容描述；意见反馈 |
| `AutoComplete` / `autocomplete` | 自动补全 | Web / iOS / Android | 复合组件 | Typeahead、Suggest、输入建议、自动完成 | 城市与地址补全；标签快速录入；命令与搜索建议 |

### data · 数据展示（16）

把结构化数据翻译成可读的视觉结构。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `Table` / `table` | 表格 | Web | 复合组件 | Data Grid、DataTable、数据表格、列表格 | 后台列表；报表数据；批量操作 |
| `List` / `list` | 列表 | Web / iOS / Android | 复合组件 | Item List、ListView、列表视图 | 消息列表；设置项；搜索结果 |
| `Descriptions` / `descriptions` | 描述列表 | Web | 复合组件 | Definition List、键值对、详情信息 | 订单详情；用户资料；设备信息 |
| `Tag` / `tag` | 标签 | Web / iOS / Android | 基础组件 | Chip、Badge Tag、标记、标签块 | 状态标注；分类筛选；关键词展示 |
| `Badge` / `badge` | 徽标 | Web / iOS / Android | 基础组件 | Badge Number、角标、红点、Notification Dot | 消息未读数；新功能提示；订单状态 |
| `Avatar` / `avatar` | 头像 | Web / iOS / Android | 基础组件 | User Avatar、用户头像、Profile Image | 用户资料；评论区；协作在线状态 |
| `Image` / `image` | 图片 | Web / iOS / Android | 基础组件 | Picture、Img、图片容器、Thumbnail | 商品图；相册；文章封面 |
| `Progress` / `progress` | 进度条 | Web / iOS / Android | 基础组件 | Progress Bar、进度指示器、Loading Bar | 文件上传；任务完成度；容量占用 |
| `Skeleton` / `skeleton` | 骨架屏 | Web / iOS / Android | 基础组件 | Skeleton Screen、占位图、Placeholder | 列表首屏；详情页加载；卡片占位 |
| `Statistic` / `statistic` | 统计数值 | Web | 复合组件 | Number Card、指标卡、KPI | GMV 看板；活跃用户；同比环比 |
| `Calendar` / `calendar` | 日历 | Web / iOS / Android | 复合组件 | Date Calendar、月历、日程视图 | 日程管理；排班表；内容日历 |
| `Timeline` / `timeline` | 时间轴 | Web | 复合组件 | Activity Feed、动态流、时间线 | 审批记录；物流跟踪；版本日志 |
| `Tree` / `tree` | 树形控件 | Web / iOS / Android | 复合组件 | Tree View、层级列表、目录树、Hierarchical List | 文件目录；组织架构；权限与资源浏览 |
| `Carousel` / `carousel` | 轮播图 | Web / iOS / Android | 复合组件 | Slideshow、轮播容器、Slide、Banner Carousel | 首页活动横幅；作品与商品展示；功能推荐 |
| `Transfer` / `transfer` | 穿梭框 | Web | 复合组件 | Shuttle、Transfer List、穿梭选择、双栏选择 | 角色权限分配；项目成员添加；字段映射配置 |
| `ImageViewer` / `imageviewer` | 图片查看器 | Web / iOS / Android | 复合组件 | Lightbox、Image Preview、大图预览、图片灯箱 | 商品图放大；相册与作品浏览；凭证与票据查看 |

### navigation · 导航组件（9）

告诉用户「我在哪」「能去哪」。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `Menu` / `menu` | 导航菜单 | Web / iOS / Android | 复合组件 | Nav、Sidebar Menu、Navigation、菜单栏 | 中后台侧边栏；官网顶部导航；移动端抽屉导航 |
| `Tabs` / `tabs` | 标签页 | Web / iOS / Android | 复合组件 | Tab、Segmented Tabs、页签、选项卡 | 详情页分栏；设置分组；数据视图切换 |
| `Breadcrumb` / `breadcrumb` | 面包屑 | Web | 基础组件 | Breadcrumbs、路径导航、面包屑导航 | 多层级详情页；文件目录；帮助中心 |
| `Pagination` / `pagination` | 分页 | Web | 复合组件 | Pager、Page Navigation、页码 | 表格分页；搜索结果翻页；文章归档 |
| `Steps` / `steps` | 步骤条 | Web / iOS | 复合组件 | Stepper、Wizard、流程条 | 下单流程；注册引导；审批流 |
| `Dropdown` / `dropdown` | 下拉菜单 | Web / iOS / Android | 复合组件 | Menu Overlay、下拉框、Context Menu、Action Menu | 行内更多操作；头像菜单；右键菜单 |
| `Anchor` / `anchor` | 锚点 | Web | 复合组件 | AnchorLink、TOC、目录导航、Scrollspy | 长文目录；设置页章节；API 文档 |
| `CommandPalette` / `commandpalette` | 命令面板 | Web | 复合组件 | Command Menu、快捷命令、全局搜索面板、Spotlight | 全局快速跳转；执行快捷命令；搜索组件与文档 |
| `Toolbar` / `toolbar` | 工具栏 | Web / iOS / Android | 复合组件 | Action Bar、操作栏、Top App Bar、Command Bar | 列表页批量操作；编辑器顶部动作；详情页返回与分享 |

### feedback · 反馈组件（13）

系统状态的即时表达，决定用户的安全感。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `Modal` / `modal` | 对话框 | Web / iOS / Android | 复合组件 | Dialog、弹窗、Popup、Alert Dialog | 删除确认；表单弹窗；详情预览 |
| `Drawer` / `drawer` | 抽屉 | Web / iOS | 复合组件 | Side Panel、Sheet、侧滑面板、侧边栏 | 筛选面板；详情侧栏；移动端菜单 |
| `Message` / `message` | 消息提示 | Web / iOS / Android | 基础组件 | Toast、Snackbar、全局提示、轻提示 | 保存成功；复制提示；网络异常 |
| `Notification` / `notification` | 通知 | Web / iOS / Android | 复合组件 | Toast Notification、通知提醒、Banner Alert | 系统公告；审批提醒；版本更新 |
| `Popover` / `popover` | 气泡卡片 | Web | 复合组件 | Popover Card、气泡框、浮层卡片 | 快捷操作；用户信息卡；颜色设置 |
| `Tooltip` / `tooltip` | 文字提示 | Web | 基础组件 | Hint、Title、气泡提示、悬停提示 | 图标释义；截断文本展开；快捷键说明 |
| `Loading` / `loading` | 加载 | Web / iOS / Android | 基础组件 | Spinner、Loader、Loading Indicator、加载中 | 按钮提交中；页面级加载；列表下拉刷新 |
| `Result` / `result` | 结果页 | Web / iOS | 复合组件 | Result Page、操作结果、Feedback Page | 支付成功；提交失败；404 页面 |
| `Empty` / `empty` | 空状态 | Web / iOS / Android | 基础组件 | Empty State、No Data、空数据、缺省页 | 搜索无结果；暂无消息；未建任务 |
| `ConfigProvider` / `configprovider` | 全局配置 | Web | 复合组件 | ThemeProvider、App Config、全局配置器、Provider | 暗黑模式切换；多语言；品牌主题定制 |
| `Alert` / `alert` | 警告提示 | Web / iOS / Android | 基础组件 | Inline Alert、页面提示、状态横幅、Callout | 表单提交结果；版本更新提醒；权限与服务异常 |
| `Popconfirm` / `popconfirm` | 气泡确认框 | Web | 复合组件 | Confirm Popover、操作确认、轻量二次确认、Popover Confirm | 列表项删除；取消发布；撤销配置 |
| `Tour` / `tour` | 漫游式引导 | Web | 复合组件 | Product Tour、新手引导、功能导览、Onboarding Tour | 新用户 onboarding；新功能发布；复杂工作台首次配置 |

### business · 业务模块（6）

由组件拼装而成的完整页面范式。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `LoginPattern` / `login` | 登录注册 | Web | 业务模块 | Auth Page、Sign In、登录页、注册页 | 后台登录；SaaS 注册；扫码登录 |
| `Dashboard` / `dashboard` | 数据看板 | Web | 业务模块 | Analytics、Overview、概览页、仪表盘 | 运营看板；销售概览；监控大屏 |
| `FormPage` / `formpage` | 表单页 | Web | 业务模块 | Edit Page、表单详情、新建页、配置页 | 新建商品；系统设置；活动配置 |
| `ListPage` / `listpage` | 列表页 | Web | 业务模块 | CRUD Page、管理列表、查询页、Index Page | 订单管理；用户管理；内容审核 |
| `DetailPage` / `detailpage` | 详情页 | Web | 业务模块 | View Page、Profile Page、信息详情、Show Page | 订单详情；客户档案；工单详情 |
| `UserCenter` / `usercenter` | 个人中心 | Web / iOS / Android | 业务模块 | Account Page、Profile、我的、账户设置 | 账号设置；App「我的」；会员中心 |

### mobile · 移动端专属（11）

只在 App 里成立的原生组件：底部标签栏、操作面板、手势交互。

| 标准名 / ID | 中文 | 平台 | 复杂度 | 别名 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `BottomTabBar` / `bottomtabbar` | 底部标签栏 | iOS / Android | 复合组件 | TabBar、底部导航、Bottom Navigation、Tab 栏 | App 主导航；内容分区切换；带角标的消息入口 |
| `NavBar` / `navbar` | 顶部导航栏 | iOS / Android | 复合组件 | NavigationBar、AppBar、标题栏、Top Bar | 二级页返回；页面标题；右上角操作 |
| `SegmentedControl` / `segmented` | 分段控件 | iOS / Android / Web | 基础组件 | Segmented、分段选择器、Tab 切换、Segment | 列表排序切换；消息分类；视图模式切换 |
| `ActionSheet` / `actionsheet` | 操作面板 | iOS / Android | 复合组件 | 动作面板、底部操作菜单、Action Menu、Sheet Menu | 图片保存/分享；列表项更多操作；二次确认 |
| `BottomSheet` / `bottomsheet` | 底部弹层 | iOS / Android | 复合组件 | 底部抽屉、Sheet、Half Modal、Bottom Drawer | 商品规格选择；评论列表；筛选面板 |
| `FloatingActionButton` / `fab` | 悬浮操作按钮 | Android / iOS | 基础组件 | FAB、悬浮按钮、Float Button、加号按钮 | 新建内容；快速记账；发布动态 |
| `PullToRefresh` / `pullrefresh` | 下拉刷新 | iOS / Android | 复合组件 | 下拉加载、Pull Refresh、Refresh Control、刷新控件 | 信息流刷新；消息列表；订单列表 |
| `SwipeCell` / `swipecell` | 滑动单元格 | iOS / Android | 复合组件 | 左滑删除、Swipe Action、滑动操作、Swipeable Row | 消息删除；待办完成；收藏移除 |
| `NoticeBar` / `noticebar` | 通告栏 | iOS / Android / Web | 基础组件 | 滚动通知、Notice、Marquee、公告栏 | 活动公告；网络异常提示；版本更新 |
| `Stepper` / `stepper` | 步进器 | iOS / Android / Web | 基础组件 | 数量选择、Number Stepper、加减器、InputNumber | 购买数量；人数选择；参数微调 |
| `SearchBar` / `searchbar` | 搜索栏 | iOS / Android | 复合组件 | 搜索框、Search Field、Search Input、顶部搜索 | 全局搜索；站内检索；扫一扫入口 |

## 二、设计风格

| 风格 / ID | 分类 | 气质 | 主色 | 平台 | 无障碍 | 动效 | 适合 | 避免 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 简约商务风 / `business` | 设计体系 | 克制、中性、信息优先的 toB 底色 | `#0f6cbd` | Web / iOS / Android | WCAG AA | 细微 | 企业中后台；数据密集型工作台；表单与审批流程 | 强品牌叙事页面、需要大面积留白的内容型首页。 |
| Material 质感风 / `material` | 设计体系 | 层级分明，投影与表面会“呼吸” | `#6750a4` | Web / iOS / Android | WCAG AA | 细微 | Android 应用；需要明确层级的移动端产品；设置与内容卡片 | 极度扁平的无层级页面、依赖阴影表达唯一边界的场景。 |
| 极简扁平风 / `minimal` | 视觉美学 | 大面积留白，弱化一切装饰 | `#111111` | Web / iOS / Android | WCAG AA | 极简 | 作品集；内容型落地页；高端工具产品 | 需要强视觉刺激的促销页面、信息密度极高的后台。 |
| 玻璃拟态风 / `glass` | 视觉美学 | 毛玻璃、半透明与光的透叠 | `#6366f1` | Web / iOS / Android | 需对比度复核 | 细微 | 音乐与媒体 hero；轻量工具面板；有明确底图的沉浸式页面 | 长文阅读、低对比背景、必须依赖 backdrop-filter 的旧浏览器。 |
| 新拟态风 / `neumorphism` | 视觉美学 | 同色系的浮雕，光从左上打来 | `#4a5b7d` | Web / iOS / Android | 需对比度复核 | 极简 | 智能家居控制面板；低复杂度个人工具；强调触感的展示界面 | 数据密集表单、以颜色或阴影作为唯一状态提示的产品。 |
| 暗黑赛博风 / `cyber` | 产品调性 | 深空底色 + 霓虹描边 + 网格 | `#22d3ee` | Web / iOS / Android | 需对比度复核 | 表现力 | 开发者工具；游戏活动页；实时数据与 AI 产品 | 普通长文阅读、严肃金融场景、需要长时间低刺激工作的界面。 |
| 国潮新中式 / `chinese` | 视觉美学 | 宣纸底色，朱砂点睛，宋体骨架 | `#9e2b25` | Web / iOS / Android | WCAG AA | 极简 | 文化品牌；茶饮与礼赠；节庆活动页面 | 高频数据工具、追求极致效率的年轻化产品。 |
| Brutalism 粗野主义 / `brutal` | 产品调性 | 粗黑边、硬投影、大字不客气 | `#111111` | Web | WCAG AA | 细微 | 创意作品集；活动落地页；独立品牌与实验项目 | 严肃医疗、金融表单、需要长时间阅读的产品。 |
| Fluent 2 / `fluent` | 设计体系 | 清晰、轻盈、跨端的微软设计语言 | `#0f6cbd` | Web / iOS / Android | WCAG AA | 细微 | Windows 桌面应用；企业协作工具；跨平台效率产品 | 依赖夸张材质或强动效的品牌活动、低性能 WebView。 |
| Apple HIG / `apple` | 设计体系 | 内容优先、清晰克制、遵循平台习惯 | `#0066cc` | Web / iOS / Android | WCAG AA | 细微 | iOS 与 macOS 应用；高端消费产品；内容与媒体体验 | 密集企业表单、与平台导航习惯冲突的自定义手势。 |
| Swiss Editorial / `swiss` | 视觉美学 | 网格、留白与无衬线字体的秩序感 | `#e30613` | Web | WCAG AA | 极简 | 编辑与杂志网站；建筑与设计事务所；文化项目展示 | 圆润可爱的消费界面、需要丰富材质暗示层级的产品。 |
| Soft Organic / `organic` | 视觉美学 | 自然色彩、柔和轮廓与呼吸感 | `#356148` | Web / iOS / Android | WCAG AA | 细微 | 健康与冥想产品；可持续品牌；生活方式与教育内容 | 高频交易与数据看板、需要锐利专业感的工具。 |
| Playful Pop / `playful` | 产品调性 | 高饱和色块、硬阴影与轻快反馈 | `#6c4cff` | Web / iOS / Android | WCAG AA | 表现力 | 游戏化学习；社交与娱乐；年轻消费品牌 | 严肃金融、医疗决策、需要长时间安静阅读的界面。 |
| Neutral Dark / `dark-neutral` | 产品调性 | 克制的暗色层级，让内容自己发光 | `#e4e4e7` | Web / iOS / Android | WCAG AA | 极简 | 开发者工具；文档与代码编辑器；媒体与监控工作台 | 需要高饱和品牌色的活动页、以浅色作为唯一选中提示的界面。 |
| High Contrast / `high-contrast` | 产品调性 | 明确边界与高对比，不让任何状态靠猜 | `#000000` | Web / iOS / Android | WCAG AA | 极简 | 公共服务与政务；无障碍优先产品；老年及工业操作界面 | 低对比灰阶、装饰性渐变、仅靠颜色区分的状态。 |
| M3 Expressive / `m3-expressive` | 设计体系 | 动态色、强调字阶与大胆形状，让界面有情绪 | `#6750a4` | Web / iOS / Android | WCAG AA | 表现力 | Android 与 Material 产品；需要表达活力的工具首页；内容与社交类 App | 极度克制的高密度后台、不能接受弹性动效的工业控制界面。 |
| Editorial Serif / `editorial` | 视觉美学 | 暖纸底、衬线大标题与克制的编辑秩序 | `#1f3a5f` | Web | WCAG AA | 极简 | 杂志与专题报道；文化机构与出版品牌；长文阅读与品牌叙事 | 高密度数据后台、需要强动效与高饱和品牌色的活动页。 |
| 黏土拟态风 / `claymorphism` | 视觉美学 | 像捏出来的软块，光从正面打来 | `#6f52e8` | Web / iOS / Android | WCAG AA | 细微 | 儿童与教育产品；轻量待办与习惯养成；需要亲和力的营销页 | 数据密集后台、需要锐利专业感的金融工具。 |
| Bauhaus 包豪斯 / `bauhaus` | 视觉美学 | 三原色、几何形与黑描边的构成 | `#d92b2b` | Web | WCAG AA | 极简 | 展览与文化活动；设计工作室站点；教育与出版内容 | 需要柔和层级的企业后台、以暗色与影像为主的媒体界面。 |
| Terminal 终端风 / `terminal` | 产品调性 | 黑底荧光、等宽字体与光标节奏 | `#57e389` | Web | 需对比度复核 | 极简 | 开发者工具与 CLI 产品；日志与监控界面；极简工具站 | 消费级电商、依赖图像与高饱和品牌色的页面。 |

> 17 个风格另带 2–4 组配色（`src/data/stylePalettes.ts`），只替换强调色，圆角 / 描边 / 投影 / 字阶不变。向导第 3 步单选一种风格后，在卡片内底部选配色组。

每个风格还含 4 个语义色（成功 / 警告 / 危险 / 信息），但只存基准色；悬停、按下、浅底、描边四个派生态由 `src/lib/semanticColor.ts` 用 `color-mix` 现算，不落到数据里：

| 派生态 | 公式 | 用途 |
| --- | --- | --- |
| `hover` | `color-mix(in srgb, 基准色 88%, #000000)`，深底风格改 84% + `#ffffff` | 悬停底 |
| `active` | 同上，浅底 76% / 深底 72% | 按下底 |
| `soft` | `color-mix(in srgb, 基准色 12%, var(--pv-surface))` | 提示条底色 |
| `border` | `color-mix(in srgb, 基准色 32%, var(--pv-line))` | 提示条描边 |

方向由表面色亮度判定（`isDarkSurface`，阈值 0.42）：浅底压黑、深底提白，避免暗色风格悬停反而变暗。派生结果同时出现在 `CSS Variables` 导出（`--pv-success-hover` 等）与 `Tailwind` 导出的 `colors.style.success.{hover,soft,border}` 里。

| 风格 | 配色组（主色） |
| --- | --- |
| `business` | 深青 `#0f766e` · 石墨 `#3f4b5b` · 酒红 `#9f1239` |
| `material` | 青碧 `#00696d` · 琥珀 `#8b5000` · 珊瑚 `#984061` |
| `minimal` | 砖红 `#b23a1f` · 墨蓝 `#1f3a5f` |
| `glass` | 湖蓝 `#0ea5e9` · 薄荷 `#10b981` · 玫瑰 `#f43f5e` |
| `neumorphism` | 暖砂 `#6b5b45` · 藕紫 `#6d5b7a` |
| `cyber` | 品红 `#ff2d95` · 酸绿 `#a3e635` · 电紫 `#a855f7` |
| `chinese` | 黛青 `#2f4f6f` · 松绿 `#2f6b52` · 赭石 `#8a5a2b` |
| `brutal` | 电蓝 `#2563eb` · 亮粉 `#ff2e88` · 荧光绿 `#8fd400` |
| `fluent` | 湖青 `#038387` · 紫 `#5b2d90` · 赭橙 `#ca5010` |
| `apple` | 薄荷绿 `#248a3d` · 橙 `#c93400` · 玫红 `#c11a4d` |
| `swiss` | 纯黑 `#111111` · 钴蓝 `#1d4ed8` |
| `organic` | 陶土 `#a4552f` · 雾蓝 `#5b7c99` · 麦黄 `#a8812b` |
| `playful` | 蜜橘 `#ff7a1a` · 樱桃 `#ff4d6d` · 电青 `#00a8c0` |
| `dark-neutral` | 冷蓝 `#93c5fd` · 暖橙 `#fdba74` · 薄荷 `#86efac` |
| `high-contrast` | 黑蓝 · 黑品红 · 黑绿（主色同为 `#000000`，差异在浅底与按钮色） |
| `m3-expressive` | 珊瑚 `#984061` · 青碧 `#00696d` |
| `editorial` | 酒红 `#7f1d1d` · 松绿 `#2f5d50` |
| `claymorphism` | 抹茶 `#4f7a3a` · 蜜桃 `#d9644a` |
| `bauhaus` | 钴蓝 `#0057b8` · 赭黄 `#b06a00` |
| `terminal` | 琥珀 `#f5a524` · 冰蓝 `#5cc8ff` |

## 三、形态变体

> 变体是互斥的整体形态，同一时刻只能选一种；能与任意变体叠加的能力开关归下一节「可选项」。

### shape · 形态与位置（14）

> Shape & placement

| 变体 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 关联交互 |
| --- | --- | --- | --- | --- | --- |
| 标准贴边横条 / `tabbar-standard` | `bottomtabbar` | Docked Bar | 最常见的一级导航：贴底、全宽、顶部一条 1px 分割线。 | iOS / Android | — |
| 悬浮胶囊 / `tabbar-capsule` | `bottomtabbar` | Floating Capsule | 底栏脱离屏幕边缘，做成悬浮胶囊，浮在内容之上，更轻、更现代。 | iOS / Android | — |
| 中心凸起按钮 / `tabbar-center-fab` | `bottomtabbar` | Center Action | 底栏中间留出缺口，放一个凸起的圆形主操作，把「发布」做成永远可达。 | iOS / Android | — |
| 标准标题栏 / `navbar-standard` | `navbar` | Standard Bar | 固定高度 44pt，左侧返回、居中标题、右侧操作，最稳妥的做法。 | iOS / Android | — |
| 悬浮卡片 / `card-floating` | `card` | Elevated Card | 用投影与 12px 圆角把卡片从背景中抬起，适合可点击的信息聚合。 | Web / iOS / Android | — |
| 图文叠层 / `card-media-overlay` | `card` | Media Overlay | 文字压在图片上，用底部渐变蒙层保证可读性，一屏能放更多内容。 | Web / iOS / Android | — |
| 居中胶囊 / `toast-center` | `message` | Center Capsule | 居中显示的深色胶囊，1.5s 自动消失，不阻挡任何操作。 | iOS / Android / Web | — |
| 环形进度 / `progress-ring` | `progress` | Ring Progress | 用圆环表达单个指标完成度，比横条更省宽度，适合卡片角落。 | Web / iOS / Android | — |
| 分段进度 / `progress-steps` | `progress` | Segmented Steps | 把总进度切成几段，段与段之间留白，既有整体感又能看出阶段。 | Web / iOS / Android | — |
| 收起式侧栏 / `menu-rail` | `menu` | Collapsed Rail | 默认只留 56px 图标轨道，悬停或点击后展开文字，兼顾空间与可发现性。 | Web | — |
| 分裂按钮 / `button-split` | `button` | Split Button | 主操作与「更多方式」并排，中间用分割线隔开，兼顾效率与扩展。 | Web | — |
| 头像上传 / `upload-avatar` | `upload` | Avatar Upload | 圆形预览 + 相机角标，上传后可就地裁剪，是资料页最常见的形态。 | Web / iOS / Android | — |
| 胶囊步进器 / `stepper-pill` | `stepper` | Pill Stepper | 整体做成一个胶囊，加减在两端、数值居中，比方框更轻、更适合卡片内。 | iOS / Android / Web | — |
| 侧边导航轨 / `tabbar-rail` | `bottomtabbar` | Navigation Rail | 平板和桌面上把底栏折成左侧窄轨，图标与选中指示纵向排列，窄屏再回到底部横条。 | Web / iOS | — |

### container · 承载方式（21）

> Container

| 变体 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 关联交互 |
| --- | --- | --- | --- | --- | --- |
| 双行吸顶 / `navbar-tabs` | `navbar` | Sticky Tabs | 第一行标题，第二行频道标签，滚动时整块吸顶，切换频道不跳页。 | iOS / Android | — |
| 列表式 / `actionsheet-list` | `actionsheet` | List Sheet | 纵向排列 3–6 个动作，取消按钮独立分组，最通用的做法。 | iOS / Android | — |
| 宫格式 / `actionsheet-grid` | `actionsheet` | Grid Sheet | 把动作排成 3–4 列的图标网格，适合分享、导出这类并列选项。 | iOS / Android | — |
| 半屏弹层 / `sheet-half` | `bottomsheet` | Half Sheet | 固定停在半屏高度的底部容器，用来放规格选择、筛选等次级内容。 | iOS / Android | — |
| 多段拖拽 / `sheet-detents` | `bottomsheet` | Multi-detents | 在 25% / 60% / 100% 三个停靠点之间拖拽，用高度表达内容层级。 | iOS / Android | `drag-sheet` |
| 接近全屏 / `sheet-full` | `bottomsheet` | Full Sheet | 弹层升到 92% 高，只留一条顶部缝隙，兼顾「不离开上下文」和「够大」。 | iOS / Android | — |
| 底部滚轮 / `select-wheel` | `select` | Wheel Picker | 点击后在底部升起的滚轮，一次只选一个值，是移动端选择的标准答案。 | iOS / Android | — |
| 区间选择 / `datepicker-range` | `datepicker` | Range Picker | 一次选开始与结束两个日期，中间范围用浅色块连起来，常配「近 7 天」快捷项。 | Web / iOS / Android | — |
| 移动端底部弹窗 / `modal-sheet` | `modal` | Bottom Modal | 把确认弹窗改成底部升起，拇指更容易够到操作区。 | iOS / Android | — |
| 全屏页面 / `modal-fullscreen` | `modal` | Full Screen | 把弹窗拉满全屏，用页面式导航承载复杂任务，退出时才回到原上下文。 | iOS / Android / Web | — |
| 顶部横幅 / `toast-banner` | `message` | Top Banner | 从顶部滑入的横幅，可带一个操作按钮，适合需要用户处理的通知。 | iOS / Android / Web | — |
| 超级菜单 / `menu-mega` | `menu` | Mega Menu | 一级项悬停后展开整块面板，按列铺开二级入口，替代层层下钻。 | Web | — |
| 拖拽上传区 / `upload-drag` | `upload` | Dropzone | 整块区域接受拖拽与点击，文件列表实时追加，适合批量导入。 | Web | — |
| 底部筛选抽屉 / `drawer-bottom` | `drawer` | Bottom Filter | 移动端把筛选条件放进底部抽屉，不遮住列表结果，改完即时生效。 | iOS / Android | — |
| 竖向步骤 / `steps-vertical` | `steps` | Vertical Steps | 步骤纵向排列，每一步下方能承载说明与时间，适合审批与物流。 | Web / iOS / Android | — |
| 全屏搜索页 / `searchbar-expanded` | `searchbar` | Expanded Search | 点击搜索框后整屏进入搜索态，承载历史、热搜与实时建议。 | iOS / Android | — |
| 侧滑推开页面 / `drawer-push` | `drawer` | Push Drawer | 抽屉从侧边推开主内容而非覆盖，保留原页面层级和空间连续感。 | Web / iOS / Android | — |
| Bento 便当格 / `card-bento` | `card` | Bento Grid | 用 2×2、3×2 等不等宽格网拼合多张卡片，重点卡占两格，形成有节奏的仪表盘首页。 | Web / iOS / Android | — |
| 底部选择面板 / `select-sheet` | `select` | Sheet Picker | 移动端点击选择器后从底部升起面板，选项多时仍可搜索，选中后即时回填。 | iOS / Android | — |
| 盒式标签 / `tabs-boxed` | `tabs` | Boxed Tabs | 每个标签是一枚独立按钮，选中项用底色与描边凸显，适合并列关系强的设置页。 | Web / iOS / Android | — |
| 上浮标签 / `tabs-lift` | `tabs` | Lifted Tabs | 选中标签向上抬起并与内容面板连成一体，像文件夹标签，适合内容为主的详情页。 | Web | — |

### content · 信息承载（11）

> Content Load

> 这一族改的是「一屏装多少信息」，与控件尺寸无关；尺寸刻度统一由可选项的 `density` 字段表达（见第四节）。

| 变体 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 关联交互 |
| --- | --- | --- | --- | --- | --- |
| 融合搜索栏 / `navbar-search` | `navbar` | Search-in-Nav | 标题位置直接放搜索框，把「去哪找」变成第一屏唯一的行动。 | iOS / Android | — |
| 横向滑动 / `card-horizontal` | `card` | Horizontal Rail | 卡片横向排布，露出下一张的边缘暗示可滑，纵向空间占用只有一行。 | iOS / Android / Web | — |
| 表格转卡片 / `table-cardlist` | `table` | Card List | 移动端把表格的每一行拆成一张卡片，列名变成键值对，避免横向滚动。 | iOS / Android | — |
| 分段验证码 / `input-otp` | `input` | OTP Input | 把验证码拆成固定格数，逐格输入、自动跳转，粘贴可一次填满。 | iOS / Android / Web | — |
| 浮动标签 / `input-floating-label` | `input` | Floating Label | 标签在聚焦时缩到输入框上方，既省空间又不丢字段名。 | Web / iOS / Android | — |
| 两栏表单 / `form-two-column` | `form` | Two Column Form | 把短字段两两并排、长字段整行，桌面端一屏能填完的字段量翻倍。 | Web | — |
| 左滑双操作 / `swipecell-double` | `swipecell` | Two Actions | 左滑露出两个操作按钮，把「已读 / 删除」这类组合一次给全。 | iOS / Android | — |
| 图文标签 / `tabs-icon` | `tabs` | Icon Tabs | 图标在上、文字在下，用图形加速识别，适合 3–5 个并列视图。 | iOS / Android / Web | — |
| 加载更多按钮 / `pagination-load-more` | `pagination` | Load More | 列表底部放一个显式按钮，把「要不要继续看」的决定权交回用户。 | Web / iOS / Android | — |
| 内容结构占位 / `skeleton-content-match` | `skeleton` | Content-matched Skeleton | 占位块精确复刻真实内容的头像、图文比例与按钮位置，加载完成时几乎不产生布局跳动。 | Web / iOS / Android | — |
| 指标卡 / `card-stat` | `card` | Stat Card | 大数字占据视觉中心，上方放指标名、下方放同比与辅助说明，让一张卡只回答一个问题。 | Web / iOS / Android | — |

### motion · 动态行为（5）

> Motion

| 变体 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 关联交互 |
| --- | --- | --- | --- | --- | --- |
| 大标题折叠 / `navbar-large-title` | `navbar` | Collapsing Large Title | 首页用大标题，向下滚动时收缩为小标题并吸顶。 | iOS | — |
| 上拉加载更多 / `pagination-infinite` | `pagination` | Infinite Scroll | 用滚到底部自动加载替代页码，移动端几乎不再出现分页器。 | iOS / Android / Web | `infinite-scroll` |
| 滚动跑马灯 / `noticebar-marquee` | `noticebar` | Marquee | 单行文案持续横向滚动，一条位置播报多条信息，点击可跳详情。 | iOS / Android / Web | — |
| 放射式展开 / `fab-radial` | `fab` | Radial Actions | 点击主按钮后，快捷操作沿弧线展开，收起时只占一个圆点。 | iOS / Android | — |
| 滑块指示 / `segmented-indicator` | `segmented` | Sliding Indicator | 用一块会滑动的底板表示选中，切换有方向感，比逐个变色更连贯。 | iOS / Android / Web | — |

### context · 使用语境（6）

> Context

| 变体 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 关联交互 |
| --- | --- | --- | --- | --- | --- |
| 右键语境菜单 / `dropdown-context` | `dropdown` | Context Menu | 在鼠标位置弹出的操作菜单，把「对这个对象能做什么」放在指针旁。 | Web | — |
| 确认对话框 / `modal-confirm` | `modal` | Confirm Dialog | 窄弹窗 + 图标 + 两枚按钮，用于删除这类不可逆操作的最后一道确认。 | Web / iOS / Android | — |
| 轻量确认气泡 / `modal-popconfirm` | `modal` | Popconfirm | 在触发按钮旁弹出带箭头的小气泡，只问一句并给两枚按钮，不遮挡整页，适合低风险即时确认。 | Web | — |
| 空态恢复操作 / `empty-recovery-action` | `empty` | Recovery Empty State | 在空内容中说明原因，并给出清除筛选、重新加载或创建内容等明确恢复动作。 | Web / iOS / Android | — |
| 消息带操作 / `message-action` | `message` | Action Toast | 在轻提示右侧放一个明确动作，例如“撤销”“重试”“查看”，把一次性提示变成可补救的反馈。 | Web / iOS / Android | — |
| 设置列表 / `list-settings` | `list` | Settings List | 按语义分组，每行左侧标题、右侧当前值或开关，用箭头表达可进入下一级。 | Web / iOS / Android | — |

## 四、可选项

> 可选项 = 叠加在变体之上的能力开关，只改「有没有这个能力」，不改组件骨架与位置；与变体互斥用 `excludesVariantIds`，选项之间互斥用 `conflictsWith`。

> 分类按「改的是什么」分三轴：形态 18 / 状态 7 / 能力 21。

> 两个后置字段：`requires`（适用前提，17 条有）与 `density`（密度档位，4 条有）。前提只写能被一句话判定的事实，向导会在已选列表下方汇总提示；密度全站只有紧凑 / 标准 / 宽松三档，同一组件最多一个可选项改密度，提示词输出「密度：紧凑（行高 36px / 控件 32px / 字号 12px / 间距 6px）」。

| 密度档位 | 行高 | 控件高 | 字号 | 间距 |
| --- | ---: | ---: | ---: | ---: |
| 紧凑 `compact` | 36px | 32px | 12px | 6px |
| 标准 `standard` | 44px | 40px | 13px | 8px |
| 宽松 `comfortable` | 56px | 48px | 14px | 12px |

| 适用前提 | 命中可选项 |
| --- | --- |
| `overflow-x` 内容宽度超出视口 | `tabs-scrollable`、`table-sticky-column` |
| `scrollable-page` 页面可滚动 | `tabbar-auto-hide` |
| `async-data` 数据来自接口 | `table-empty`、`table-loading` |
| `remote-options` 候选来自远端 | `select-async-search` |
| `multi-value` 允许多个值 | `select-multi`、`upload-multi` |
| `nested-flow` 有二级确认 | `modal-stacked` |
| `detail-content` 条目背后有详情 | `card-expandable`、`table-expandable` |
| `hero-media` 顶部有大图 | `navbar-immersive` |
| `deep-hierarchy` 层级 ≥ 4 | `breadcrumb-collapsed` |
| `groupable-data` 有可分组维度 | `list-grouped`、`notification-grouped` |
| `editable-fields` 字段可编辑且有权限 | `table-inline-edit` |
| `draft-storage` 跨会话保留草稿 | `form-autosave` |

### appearance · 形态（18）

> 只改外观、几何与排布，不新增行为路径；尺寸密度统一由 `density` 字段表达，不再单独造「紧凑 XX」概念。

| 可选项 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 默认 |
| --- | --- | --- | --- | --- | --- |
| 纯图标 / `tabbar-icon-only` | `bottomtabbar` | Icons Only | 去掉文字只留图标，用选中圆点表达状态，可叠加在贴边、胶囊或凸起形态上。 | Web / iOS / Android | — |
| 沉浸透明 / `navbar-immersive` | `navbar` | Immersive Header | 导航栏透明叠在头图上，滚过首屏后补背景，可与标准或大标题布局叠加。 | Web / iOS / Android | — |
| 分组吸顶 / `list-grouped` | `list` | Grouped & Sticky | 按类型或首字母分组，组标题滚动吸顶，长列表也能保持方向感。 | iOS / Android | — |
| 可滚动标签 / `tabs-scrollable` | `tabs` | Scrollable Tabs | 标签总宽超过一屏时横向滚动，选中项自动居中，不改变标签本身的样式。 | Web / iOS / Android | — |
| 首列冻结 / `table-sticky-column` | `table` | Sticky Column | 横向滚动时首列固定，右侧列滚动，宽表也能知道自己在看哪一行。 | Web | — |
| 紧凑密度 / `table-compact` | `table` | Compact Density | 行高压到 36px、字号 12px，一屏多放 40% 的行。 | Web | — |
| 斑马纹 / `table-zebra` | `table` | Zebra Rows | 行与行交替底色，横向读长表格时不串行。 | Web | — |
| 状态文字 / `switch-labeled` | `switch` | Labeled Switch | 轨道内直接写「开 / 关」，降低第一次使用时的理解成本。 | Web / iOS / Android | — |
| 折叠路径 / `breadcrumb-collapsed` | `breadcrumb` | Collapsed Trail | 层级过深时把中间层收进省略号，只留首尾，避免撑破一行。 | Web | — |
| 分组选项 / `select-grouped` | `select` | Grouped Options | 下拉里用分组标题组织选项，组标题吸顶，键盘可跨组移动。 | Web / iOS / Android | — |
| 角标 / `tabs-badge` | `tabs` | Tab Badge | 标签右上角显示未读红点或数字，超过 99 显示 99+。 | Web / iOS / Android | — |
| 角标 / `tabbar-badge` | `bottomtabbar` | Tab Bar Badge | 底栏图标右上角显示未读，最多 99+。 | Web / iOS / Android | — |
| 紧凑尺寸 / `button-compact` | `button` | Compact Size | 高度压到 28–32px、水平内边距收窄，适合工具栏、表格行与筛选条。 | Web / iOS / Android | — |
| 紧凑输入 / `input-compact` | `input` | Compact Input | 输入框高度压到 30–32px，用于筛选条和字段较多的编辑页，不改变字号可读性。 | Web / iOS / Android | — |
| 紧凑卡片 / `card-compact` | `card` | Compact Card | 缩小内边距与标题字号，保留卡片边界与信息层级，让一屏容纳更多条目。 | Web / iOS / Android | — |
| 触控热区 / `icon-touch-target` | `icon` | Touch Target | 图标视觉尺寸保持 16–20px，但可点击热区扩到至少 44×44px，移动端不必“点得准”。 | Web / iOS / Android | — |
| 全宽按钮 / `button-block` | `button` | Block Button | 按钮撑满容器宽度，主操作在移动端更易点中，适合表单底部、登录页与底部操作栏。 | Web / iOS / Android | — |
| 全宽输入 / `input-block` | `input` | Block Input | 输入框撑满容器宽度，与标签、帮助文本左对齐，适合移动端表单与单列设置页。 | Web / iOS / Android | — |

### state · 状态（7）

> 描述某一时刻的表现：加载、错误、空、焦点、计数。

| 可选项 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 默认 |
| --- | --- | --- | --- | --- | --- |
| 字数计数 / `input-counter` | `input` | Character Counter | 右下角显示当前字数与上限，接近上限时变色提示。 | Web / iOS / Android | — |
| 加载中 / `button-loading` | `button` | Loading | 提交后立即进入加载态，保留原按钮宽度与位置，防止重复点击并播报忙碌状态。 | Web / iOS / Android | — |
| 错误态 / `input-error` | `input` | Error State | 校验失败时输入框转为错误边界，并在下方给出可执行的修正提示，而不是只说“输入有误”。 | Web / iOS / Android | — |
| 空状态 / `table-empty` | `table` | Empty State | 没有数据时保留表头与列宽，用一句原因和一个恢复动作替代空白区域。 | Web | — |
| 键盘焦点环 / `button-focus-ring` | `button` | Focus Ring | 只在键盘导航时显示 2px 焦点环与 2px 偏移，鼠标点击不出现，兼顾可见性与干净。 | Web | — |
| 键盘标签导航 / `tabs-focus-ring` | `tabs` | Keyboard Tabs | 标签组使用 roving tabindex，左右方向键切换，Home/End 跳到首尾，焦点始终可见。 | Web | — |
| 加载骨架 / `table-loading` | `table` | Loading Rows | 数据未回来时保留表头与列宽，用骨架行占位，刷新时不跳高度也不闪空态。 | Web | — |

### capability · 能力（21）

> 新增一条可执行的行为路径：搜索、多选、保存、展开、堆叠。

| 可选项 / ID | 所属组件 | 英文名 | 摘要 | 平台 | 默认 |
| --- | --- | --- | --- | --- | --- |
| 滚动隐藏 / `tabbar-auto-hide` | `bottomtabbar` | Hide on Scroll | 向下滚动收起底栏、向上回滚重新出现，贴边、胶囊、凸起三种形态都能叠加。 | Web / iOS / Android | — |
| 单选即关闭 / `actionsheet-single` | `actionsheet` | Single Select | 每个选项前带勾选，点选即生效并关闭面板，适合一次只选一个值的场景。 | Web / iOS / Android | — |
| 卡内展开 / `card-expandable` | `card` | Expand in Place | 卡片默认只露摘要，点击在卡内展开详情，不跳页也不弹层。 | Web / iOS / Android | — |
| 可展开行 / `table-expandable` | `table` | Expandable Rows | 行内展开详情，不跳页；可与表格的任何形态共存。 | Web | — |
| 多选标签 / `select-multi` | `select` | Multi Tags | 选中的值以标签形式堆在输入框内，随时可删，适合 3–8 个的有限多选。 | Web / iOS / Android | — |
| 远程搜索 / `select-async-search` | `select` | Async Search | 在选项内输入关键词异步拉取候选，替代一次展开全部选项。 | Web / iOS / Android | — |
| 预设快捷范围 / `datepicker-presets` | `datepicker` | Preset Ranges | 把「今天 / 近 7 天 / 近 30 天」放在日历前，先快捷选再微调。 | Web / iOS / Android | — |
| 层叠多级 / `modal-stacked` | `modal` | Stacked Modals | 新弹窗叠在前一层之上并逐层收窄，关闭后回到原来的确认上下文。 | Web / iOS / Android | — |
| 多条堆叠 / `message-stack` | `message` | Stacked Toasts | 多条提示纵向堆叠，最新的在下方，最多 3 条后顶掉最旧。 | Web / iOS / Android | — |
| 即时校验 / `form-inline-validation` | `form` | Inline Validation | 校验提示紧跟字段，失焦或修正后就地反馈，不靠提交时的错误汇总。 | Web / iOS / Android | 默认开启 |
| 自动保存 / `form-autosave` | `form` | Autosave | 停止输入后自动保存草稿，用轻量状态代替显式提交。 | Web / iOS / Android | — |
| 同类归组 / `notification-grouped` | `notification` | Grouped Notifications | 同一来源的连续通知合并成一条摘要，展开后才看逐条内容。 | Web / iOS / Android | — |
| 一键清空 / `input-clearable` | `input` | Clear Button | 有值时右侧出现清除按钮，点击清空并保持聚焦，空值时不占位。 | Web / iOS / Android | 默认开启 |
| 密码可见切换 / `input-password-toggle` | `input` | Password Toggle | 密码框右侧提供显示 / 隐藏切换，切换时保持光标位置。 | Web / iOS / Android | — |
| 可清空 / `select-clearable` | `select` | Clearable Select | 有选中值时悬停显示清除入口，点击清空但不打开下拉。 | Web / iOS / Android | — |
| 列排序 / `table-sortable` | `table` | Sortable Columns | 表头支持升序 / 降序 / 取消三态，排序时保持分页与筛选。 | Web | — |
| 列筛选 / `table-filterable` | `table` | Column Filters | 表头提供筛选入口，条件以 chip 回显并可单独清除。 | Web | — |
| 行勾选 / `table-selectable` | `table` | Row Selection | 首列复选框，表头支持全选与半选，选中行可批量操作。 | Web | — |
| 行内编辑 / `table-inline-edit` | `table` | Inline Edit | 点击单元格就地进入编辑，Enter 保存、Esc 取消，不打开弹窗也不离开当前列表。 | Web | — |
| 多文件 / `upload-multi` | `upload` | Multiple Files | 一次选择多个文件，列表逐项显示进度与重试。 | Web / iOS / Android | — |
| 侧滑返回 / `navbar-back-gesture` | `navbar` | Back Swipe | 从左缘右滑触发返回，动画跟手，与返回按钮行为一致。 | iOS | — |

## 五、交互模式

> 每条交互除「参数」整句外，还有结构化的 `timing`：`duration`（时长）、`easing`（曲线）、`threshold`（阈值）。交互页以三枚标签展示，提示词输出「时序：时长 …；曲线 …；阈值 …」；`reducedMotion` 保持叙述字段，说明怎么降级而不是多久。

| 交互 / ID | 分类 | 触发 | 反馈 | 参数 | 平台 |
| --- | --- | --- | --- | --- | --- |
| 滚动隐藏导航 / `scroll-away-nav` | 滚动 | 内容向下滚动超过 24px | 底部胶囊标签栏向下收起；向上回滚任意距离立即重新出现 | 220ms / cubic-bezier(.22,1,.36,1) / translateY(120%) | iOS / Android |
| 下拉刷新 / `pull-to-refresh` | 手势 | 在列表顶部继续下拉超过 64px | 顶部露出指示器并文案变为「松开刷新」，释放后进入加载态，完成后回弹 | 释放阈值 64px / 回弹 300ms / 最小加载 600ms | iOS / Android |
| 左滑操作 / `swipe-to-action` | 手势 | 单行向左滑动超过 32px | 行内容左移，右侧露出「删除 / 更多」按钮；滑动不足时回弹归位 | 吸附阈值 32px / 按钮宽 72px / 回弹 200ms | iOS / Android |
| 长按菜单 / `long-press-menu` | 手势 | 按住元素 400ms 以上 | 触觉反馈后浮出操作菜单，元素轻微放大并带投影 | 触发 400ms / 放大 1.04 / 菜单淡入 120ms | iOS / Android / Web |
| 拖拽底部弹层 / `drag-sheet` | 手势 | 按住拖拽把手向上/向下拖动 | 弹层跟随手指移动，释放后吸附到最近的停靠点（25% / 60% / 100%） | 停靠点 25/60/100 / 吸附 260ms / 阻尼 0.92 | iOS / Android |
| 吸顶表头 / `sticky-header` | 滚动 | 表头滚动到容器顶部 | 表头固定在顶部并加投影区分层级，横向滚动时首列保持吸附 | top: 64px / 阴影 rgba(16,24,40,.08) / z-index 10 | Web |
| 列表错峰入场 / `stagger-reveal` | 转场 | 列表进入视口 / 数据加载完成 | 条目按 40ms 间隔依次淡入上移，避免整块内容同时闪现 | 间隔 40ms / 单条 320ms / translateY(8px) / ease-out | Web / iOS / Android |
| 无限滚动加载 / `infinite-scroll` | 滚动 | 滚动到距底部 200px | 底部出现加载行并追加数据；无更多数据时显示「没有更多了」 | 预加载距离 200px / 加载中文案 / 失败可重试 | Web / iOS / Android |
| 乐观更新反馈 / `optimistic-feedback` | 反馈 | 点击「收藏 / 点赞 / 关注」等可逆操作 | 界面立即更新并弹出轻提示；请求失败时回滚并提示原因 | 本地更新 0ms / 提示 1.5s / 失败回滚 + 错误提示 | Web / iOS / Android |
| 双击点赞 / `double-tap-like` | 手势 | 在内容区域 300ms 内连续点击两次 | 心形图标在点击位置放大弹出并淡出，同时点亮点赞状态 | 连击窗口 300ms / 弹出 420ms / 缩放 0.4→1.2→1 | iOS / Android |
| 可撤销轻提示 / `undo-snackbar` | 反馈 | 删除、移出列表或完成可逆操作 | 底部轻提示说明结果并提供撤销；倒计时结束后操作才最终生效 | 默认 6s / 长文本 10s / 最多 1 条主操作 / 进度更新 80ms | Web / iOS / Android |
| 异步状态过渡 / `async-state-transition` | 反馈 | 提交表单、保存内容或发起异步请求 | 依次呈现处理中、成功或失败；保留输入，合并重复请求并支持重试 | 防抖 250ms / 最短加载 400ms / 超时 10s / 重试 2 次 | Web / iOS / Android |
| 骨架屏到内容 / `skeleton-to-content` | 转场 | 首屏或局部数据开始加载 | 用同尺寸骨架占位，数据到达后短暂交叉淡入，避免布局跳动 | 骨架对齐 ±2px / 交叉淡入 180ms / 内容稳定 300ms | Web / iOS / Android |
| 焦点圈定与恢复 / `focus-trap-restore` | 反馈 | 打开模态框、抽屉或全屏对话框 | Tab 在弹层内循环，背景不可交互；关闭后焦点回到打开前元素 | 打开 180ms / 关闭 120ms / 焦点守卫 0ms / 背景 inert | Web |
| 边缘滑动返回 / `swipe-back` | 手势 | 从屏幕左缘向右滑动 | 当前页面跟手右移并露出上一页；过阈值后返回，不足则回弹 | 边缘热区 24px / 阈值 80px 或 0.5px/ms / 回弹 220ms | iOS / Android |
| 拖拽排序 / `drag-reorder` | 手势 | 按住拖拽手柄并移动项目 | 项目抬升，其他条目让位；释放后提交新顺序并读屏播报 | 长按 160ms / 抬升 4px / 自动滚动 8px/帧 / 落位 220ms | Web / iOS / Android |
| 命令面板键盘流 / `command-palette-keyboard` | 反馈 | 按 Ctrl/Cmd+K 或点击全局搜索入口 | 打开可搜索的命令面板；上下键选择，Enter 执行，Esc 关闭并恢复焦点 | 打开 180ms / 搜索防抖 120ms / 最多 8 条 / 焦点环 2px | Web |
| 页面转场 / `page-transition` | 转场 | 路由切换或浏览器前进后退 | 旧页短暂停留后退出，新页淡入并轻移；各路由独立恢复滚动位置 | 旧页停留 80ms / 新页 240ms / 位移 12px / 滚动恢复 0ms | Web / iOS / Android |
| 共享元素转场 / `shared-element-transition` | 转场 | 从列表卡片进入图片或内容详情 | 卡片图片连续放大为详情主图，标题随后接入；返回时逆向还原位置 | 几何 320ms / 遮罩 180ms / 错峰 60ms / 降级淡入 120ms | Web / iOS / Android |
| 网页滚动表头 / `web-scroll-header` | 滚动 | 页面向下滚动超过 16px，向上滚动任意距离 | 大标题收缩为紧凑导航，向下时收起次要信息，向上时恢复完整表头 | 方向阈值 16px / 折叠 180ms / 标题缩放 0.72 / 顶部容差 4px | Web |
| 键盘避让 / `keyboard-avoidance` | 手势 | 输入框聚焦且软键盘遮挡当前字段 | 收缩可视区域并上移内容，使字段和提交按钮留在键盘上方 | 触发间距 120px / 平移 180ms / 安全区 12px / 重算 60fps | Web / iOS / Android |

## 六、组件状态

| 状态 / ID | 英文 | 说明 | 反馈要求 | 无障碍要求 |
| --- | --- | --- | --- | --- |
| 默认 / `default` | Default | 组件未被操作、也未等待系统处理时的稳定形态，是其他状态的对照基线。 | 用清晰的边界、标签和主次层级说明「可以做什么」，不要额外添加装饰性动效。 | 保留原生语义与可见标签；仅靠图标表达含义时提供无障碍名称，文本对比度至少达到 WCAG AA。 |
| 悬停 / `hover` | Hover | 鼠标指针位于可交互元素上方时的预览状态，用于提示元素可点击或可查看详情。 | 以背景、边框或轻微投影变化表达可交互性，变化应局限在元素自身并保持布局不跳动。 | Hover 只是增强效果，不能成为显示关键信息的唯一方式；键盘聚焦与触屏点击必须有等价反馈。 |
| 聚焦 / `focus` | Focus | 元素通过键盘 Tab、程序调用或输入焦点获得焦点时的状态，标明当前操作落点。 | 显示连续、清晰且与背景分离的焦点环；输入框同时呈现聚焦边框，不能只改变文字颜色。 | 焦点顺序符合视觉与阅读顺序，焦点环不能被裁切；使用 :focus-visible 保留必要的键盘提示。 |
| 按下 / `pressed` | Pressed | 鼠标、手指或空格键按住组件、尚未释放时的瞬时状态，确认操作已被接收。 | 通过轻微缩放、压暗背景或水波给出即时响应，释放后恢复；长按操作需另有进度或菜单反馈。 | 键盘 Enter 与 Space 应触发等价状态；按压反馈不能替代提交结果，也不能阻断辅助技术朗读。 |
| 禁用 / `disabled` | Disabled | 组件当前不可操作，但界面仍需解释为什么不可用，避免让用户误以为页面失灵。 | 降低视觉强调并阻止交互，同时在字段或操作附近用文本说明前置条件或缺失权限。 | 禁用控件不进入 Tab 顺序；需要解释原因时优先使用可聚焦的只读说明或 aria-describedby。 |
| 加载 / `loading` | Loading | 系统正在获取数据或执行操作，用户需要知道请求已生效且可以预期后续结果。 | 优先保留既有布局并显示骨架屏或局部指示器；文案说明正在加载什么，失败后提供重试。 | 为动态区域添加 aria-busy，关键结果通过礼貌的 live region 宣告；超过数秒的等待应提供取消或进度。 |
| 错误 / `error` | Error | 操作失败、数据异常或输入不合法，需要指出问题位置、原因与可执行的恢复方式。 | 在问题附近显示具体错误文案与图标，保留用户已输入内容，并提供重试、修改或返回入口。 | 错误不能只靠红色表达；字段错误使用 aria-invalid 与 aria-describedby 关联，提交失败后把焦点移到错误摘要。 |
| 空状态 / `empty` | Empty | 当前没有数据可展示，可能是首次使用、筛选无结果或内容已被清空。 | 说明为什么为空，并给出创建、清除筛选或查看示例等下一步；插图与文案应保持简洁。 | 空状态使用普通可读文本而非图片传达原因；引导操作必须是真实可聚焦控件，不要模拟可点击插图。 |
| 选中 / `selected` | Selected | 用户已从多个选项、列表行或导航目标中做出选择，当前值或范围需要被明确标识。 | 使用勾选标记、选中底色或标签表达当前值；批量选择时同步显示已选数量与可执行操作。 | 选择控件暴露 aria-selected、aria-checked 或原生 checked；状态变化需可被屏幕阅读器感知。 |

## 七、页面范式

| 页面 / ID | 英文 | 布局 | 组件 | 状态 | 平台 |
| --- | --- | --- | --- | --- | --- |
| 登录注册页 / `login` | Authentication | 单列居中卡片；Web 可拆为品牌区与表单区，App 使用顶部返回与单列表单，主按钮贴近内容底部。 | LoginPattern、Input、Checkbox、Button、Form、Message | 默认、聚焦、按下、加载、错误、禁用 | Web / iOS / Android |
| 资源列表页 / `list` | Resource List | 页头标题与主操作；下方为查询区、批量操作条、表格或卡片列表，最后是分页与结果统计。 | ListPage、SearchBar、Table、Pagination、Tag、Button、Empty、Loading | 默认、聚焦、加载、错误、空状态、选中、禁用 | Web / iOS / Android |
| 对象详情页 / `detail` | Object Detail | 对象头部包含标题、状态与主操作；主体使用描述信息、Tabs 或时间轴分区，关联内容保持次级层级。 | DetailPage、Descriptions、Tabs、Timeline、Tag、Button、Empty、Loading | 默认、加载、错误、空状态、禁用 | Web / iOS / Android |
| 设置页 / `settings` | Settings | Web 使用左侧分组导航与右侧设置卡片；App 使用分组列表，变更后提供明确保存状态或即时生效提示。 | UserCenter、List、Switch、Radio、Button、Modal、Message | 默认、聚焦、选中、加载、错误、禁用 | Web / iOS / Android |
| 审批处理页 / `approval` | Approval Review | 顶部突出申请人、事项与待办状态；主体展示申请摘要、进度步骤和审批时间轴，底部固定主决策操作。 | Steps、Timeline、Card、Descriptions、Button、Modal、Message、Tag | 默认、选中、加载、错误、禁用、按下 | Web / iOS / Android |
| 搜索结果页 / `search-results` | Search Results | 顶部为可编辑搜索框；其下展示结果数量、筛选 chips 与排序，主体为结果列表，底部或顶部提供分页。 | SearchBar、List、Tag、Empty、Loading、Pagination、Button | 默认、聚焦、加载、错误、空状态、选中 | Web / iOS / Android |
| 通知中心 / `notification-center` | Notification Center | 页头包含全部已读操作与分类 Tabs；通知按时间或类型分组，每行展示来源、摘要、时间和未读标记。 | NavBar、Tabs、List、Avatar、Badge、Empty、Button | 默认、选中、空状态、加载、按下 | Web / iOS / Android |
| 新手引导页 / `onboarding` | Onboarding | 顶部显示可退出的进度；主体为单张插图或演示、短标题和说明，底部提供上一步、跳过与继续操作。 | Steps、Image、Button、Checkbox、NavBar | 默认、按下、选中、禁用、加载 | Web / iOS / Android |
| 权限与访问异常页 / `permission-error` | Permission Error | 页面中央或上部展示状态码、简短原因与主恢复操作；下方提供次要入口，保留返回与联系管理员方式。 | Result、Empty、Button、Link、NavBar | 默认、错误、加载、禁用 | Web / iOS / Android |

## 八、避坑与无障碍指南

共 46 条，每条都挂在具体组件上（`componentId`），组件详情页会直接列出该组件的条目。字段含义：分类回答「管的是哪一段」，平台回答「哪个端必须管」，严重级别表示不遵守时对任务完成的阻碍程度（严重 > 高 > 中 > 低）。

<!-- 无障碍 · 9 条 -->

### 正文与控件文字满足 AA 对比度

- 分类：无障碍 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`typography`
- 问题：灰色正文、浅色描边和降低透明度的禁用态，在强光或低视力环境下会直接消失。
- 建议：普通文本至少 4.5:1，大文本与控件边界至少 3:1，并按真实背景色实测，不要只看色板。
- 该做：正文与背景实测对比 ≥ 4.5:1，大标题 ≥ 3:1；控件边界、开关轨道、图表网格 ≥ 3:1；禁用态保留可读性，不低于 3:1 并配文字说明
- 别做：用 #9CA3AF 做正文，放白底上只有 2.5:1；只核对主色与白色，忽略浅色表面上的次要文字
- 最小对照：✓ `color: #475467; /* on #FFFFFF → 7.6:1 */` ／ ✗ `color: #9CA3AF; /* on #FFFFFF → 2.5:1 */`
- 关联组件：`typography`、`button`、`input`、`tag`

### 键盘焦点始终可见

- 分类：无障碍 ｜ 平台：全端 ｜ 严重级别：严重
- 主归属：`button`
- 问题：移除 outline、焦点环被 overflow 裁切，或鼠标点击也留焦点环，都会让键盘用户失去位置感。
- 建议：所有可交互元素保留高对比焦点环，用 :focus-visible 区分键盘与鼠标，弹层关闭后把焦点还给触发元素。
- 该做：焦点环 2px、偏移 2px，与背景对比 ≥ 3:1；用 :focus-visible 只在键盘操作时显示；弹层关闭后把焦点还给触发按钮
- 别做：全局 outline: none 却没有替代焦点样式；把焦点环画在 overflow: hidden 的容器里，被裁掉一半
- 最小对照：✓ `.btn:focus-visible { outline: 2px solid #0f6cbd; outline-offset: 2px; }` ／ ✗ `*:focus { outline: none; }`
- 关联组件：`button`、`input`、`modal`、`drawer`

### 触控目标足够大且留出间距

- 分类：无障碍 ｜ 平台：App ｜ 严重级别：高
- 主归属：`button`
- 问题：24px 的图标按钮和相邻过密的选择项，在移动端会持续误触，也会挡住运动障碍用户。
- 建议：视觉尺寸可以小，热区至少 44×44pt（Android 48×48dp），相邻热区之间留 8px。
- 该做：图标按钮用 padding 撑到 44×44pt；列表行内操作之间留 8px 以上间距；热区重叠时只保留一个可点区域
- 别做：把 18px 的图标本身当点击区；在一行里并排三个 24px 的图标按钮
- 最小对照：✓ `.icon-btn { width: 44px; height: 44px; } .icon-btn svg { width: 18px; }` ／ ✗ `<button style="width:24px;height:24px"><svg width="24" /></button>`
- 关联组件：`button`、`icon`、`checkbox`、`fab`

### 异步状态变化能被辅助技术感知

- 分类：无障碍 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`loading`
- 问题：加载、成功、失败只发生在视觉层时，读屏用户不知道任务是否结束。
- 建议：加载区域加 aria-busy，结果用 aria-live="polite" 宣告，错误与字段通过 aria-describedby 关联。
- 该做：加载容器 aria-busy="true"，结束后改回 false；结果提示放在 role="status" 的 live region 里；错误信息用 id 关联到对应输入框
- 别做：只把按钮文案从「保存」换成「保存中」；把所有变化都塞进 aria-live="assertive"
- 最小对照：✓ `<div role="status" aria-live="polite">已保存</div>` ／ ✗ `<div class="toast">已保存</div>`
- 关联组件：`loading`、`message`、`form`、`skeleton`

### 状态不能只靠颜色区分

- 分类：无障碍 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`tag`
- 问题：只用红绿、深浅或透明度表达错误、选中与禁用，会同时误导色觉障碍用户和快速浏览者。
- 建议：每种状态至少两条线索：颜色加图标、文字、勾选或线型；选中态要显示当前值。
- 该做：错误态用颜色加图标加文字说明；选中项加勾选标记或字重变化；禁用态保留标签，不用透明度猜
- 别做：表格行只靠底色标出选中；红绿两个圆点表示在线与离线
- 最小对照：✓ `<span class="err"><Icon name="alert" /> 金额格式不正确</span>` ／ ✗ `<span style="color:red">金额格式不正确</span>`
- 关联组件：`tag`、`checkbox`、`radio`、`table`

### 深色界面用描边而非投影分层

- 分类：无障碍 ｜ 平台：全端 ｜ 严重级别：中
- 主归属：`card`
- 问题：深色界面的阴影几乎不可见，只靠投影分层会让卡片、表格和弹层糊成一片。
- 建议：深色下用 1px 提亮描边或表面色差建立层级，投影只作辅助；同一层级只用一种手法。
- 该做：卡片用 border: 1px solid 提亮色；弹层用更亮的表面色加描边；表格行分隔线保持可见，不低于 1px
- 别做：深色下继续照搬浅色的 0 8px 24px 阴影；同一张卡片既加深描边又加投影再加模糊
- 最小对照：✓ `background: #18181b; border: 1px solid #3f3f46;` ／ ✗ `background: #18181b; box-shadow: 0 8px 24px rgba(0,0,0,.4);`
- 关联组件：`card`、`divider`、`list`、`table`

### 标题层级连续且只用一个 h1

- 分类：无障碍 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`typography`
- 问题：跳过层级或用 div 模拟标题，会让读屏的标题导航失效，页面结构也无法被索引。
- 建议：每页一个 h1，层级不跳级；视觉大小交给样式，不要用标签层级换字号。
- 该做：h1 → h2 → h3 逐级使用；区块标题用 h2，卡片标题用 h3；同一页面只出现一个 h1
- 别做：用 div class="h2" 当区块标题；为了字小一点就把 h2 写成 h4
- 最小对照：✓ `<h2>筛选</h2><h3>时间范围</h3>` ／ ✗ `<div class="text-xl">筛选</div>`
- 关联组件：`typography`、`detailpage`、`listpage`

### 图标按钮要有可读名称

- 分类：无障碍 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`icon`
- 问题：只有图形的按钮在无障碍树里是空的，读屏只会念「按钮」，用户不知道会发生什么。
- 建议：图标按钮给 aria-label；纯装饰图标加 aria-hidden；图标与文字并存时隐藏图标。
- 该做：用 aria-label 描述动作而不是图形；装饰图标 aria-hidden="true"；图标加文字时只保留文字可读
- 别做：用 title 属性代替 aria-label；把图标 SVG 直接塞进 button 不给名称
- 最小对照：✓ `<button aria-label="关闭"><X aria-hidden="true" /></button>` ／ ✗ `<button><X /></button>`
- 关联组件：`icon`、`button`、`fab`

### 聚焦元素不被吸顶或吸底遮挡

- 分类：无障碍 ｜ 平台：Web ｜ 严重级别：高
- 主归属：`navbar`
- 问题：吸顶导航、吸底操作条和浮窗会盖住刚获得焦点的字段，用户看不见自己在输入什么。
- 建议：用 scroll-margin-top 预留吸顶高度，聚焦元素必须完整落在可视区；浮层不要让主内容区永久变窄。
- 该做：锚点与表单字段加 scroll-margin-top；聚焦时把字段滚动到吸顶条下方；吸底操作条不覆盖最后一行内容
- 别做：只用 scroll-behavior: smooth 处理锚点；吸顶导航高度改了但偏移量没改
- 最小对照：✓ `[id] { scroll-margin-top: 88px; }` ／ ✗ `html { scroll-behavior: smooth; } /* 无偏移 */`
- 关联组件：`navbar`、`modal`、`drawer`、`form`

<!-- 表单 · 8 条 -->

### 表单错误定位到字段并保留输入

- 分类：表单 ｜ 平台：全端 ｜ 严重级别：严重
- 主归属：`field`
- 问题：只弹一句「提交失败」或把错误集中到顶部，会让用户反复寻找问题并重填。
- 建议：在字段旁说明原因与修正方式，设置 aria-invalid；失败后聚焦首个错误字段，保留其他有效输入。
- 该做：错误文案写清原因与修正方式；字段加 aria-invalid 与 aria-describedby；提交失败后聚焦错误摘要或首个错误
- 别做：只在页顶显示「提交失败」；把错误做成 tooltip，移开就消失
- 最小对照：✓ `<input aria-invalid="true" aria-describedby="err-1" /><p id="err-1">邮箱缺少 @ 符号</p>` ／ ✗ `<input class="border-red" />`
- 关联组件：`field`、`form`、`input`、`message`

### 标签常驻，placeholder 只做示例

- 分类：表单 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`field`
- 问题：用 placeholder 当标签，一开始输入就消失，用户无法回看这个字段要填什么。
- 建议：每个字段有常驻 label，placeholder 只放格式示例；必填用文字或符号说明，并在提交前校验。
- 该做：label 与输入框用 for/id 关联；必填项在 label 后标「必填」或星号并说明；placeholder 只写示例值
- 别做：placeholder="请输入手机号" 且没有 label；必填只靠红色星号，没有文字说明
- 最小对照：✓ `<label for="email">邮箱</label><input id="email" placeholder="name@company.com" />` ／ ✗ `<input placeholder="邮箱" />`
- 关联组件：`field`、`input`、`select`、`textarea`

### 首次校验放在失焦或提交之后

- 分类：表单 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`form`
- 问题：刚输入第一个字符就报格式错误，或在输入过程中反复清空错误，都会让表单显得在跟人吵架。
- 建议：首次校验在失焦或提交后触发；已有错误的字段在输入时实时更新，但不新增错误。
- 该做：失焦时校验该字段；已有错误随输入实时更新；提交时聚焦第一个错误字段
- 别做：每次按键都校验并立刻标红；错误出现后不再随输入更新，直到再次提交
- 最小对照：✓ `input.addEventListener('blur', validate)` ／ ✗ `input.addEventListener('input', validate)`
- 关联组件：`form`、`field`、`input`

### 失败时保留已填内容

- 分类：表单 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`form`
- 问题：提交失败后清空表单或重置选择，等于让用户从头再填一遍。
- 建议：失败时保留所有有效输入，只标出问题字段；不要把整个表单状态回滚到初始值。
- 该做：保留未出错字段的值；保留已上传成功的文件；只在用户确认放弃时清空
- 别做：失败后 form.reset()；用整页刷新处理提交失败
- 关联组件：`form`、`field`、`message`

### 按语义设置键盘与自动填充

- 分类：表单 ｜ 平台：App ｜ 严重级别：中
- 主归属：`input`
- 问题：手机上填手机号、验证码、金额时弹出全键盘，输入效率和多步流程完成率都会下降。
- 建议：按语义设置 inputmode、autocomplete 与 enterkeyhint，让键盘和系统自动填充配合字段。
- 该做：手机号用 type="tel" 与 autocomplete="tel"；验证码用 autocomplete="one-time-code"；金额用 inputmode="decimal"
- 别做：所有输入都用 type="text"；验证码框阻止粘贴
- 最小对照：✓ `<input inputmode="numeric" autocomplete="one-time-code" />` ／ ✗ `<input type="text" />`
- 关联组件：`input`、`autocomplete`、`inputnumber`

### 长选项列表要能搜索

- 分类：表单 ｜ 平台：全端 ｜ 严重级别：中
- 主归属：`select`
- 问题：上百个选项塞进原生下拉，用户只能滚；移动端还会被系统选择器限制样式。
- 建议：选项超过 15 个时提供搜索或分组；移动端改用底部面板，并保留已选项可见。
- 该做：超过 15 项加搜索框；按分组或最近使用排序；移动端用底部选择面板
- 别做：把所有城市塞进一个原生 select；搜索只匹配开头字符，不支持拼音或别名
- 关联组件：`select`、`combobox`、`autocomplete`

### 验证码与密码字段可用

- 分类：表单 ｜ 平台：App ｜ 严重级别：中
- 主归属：`input`
- 问题：验证码不自动跳格、密码没有可见切换，会让登录流程多出不必要的失败。
- 建议：验证码支持整段粘贴与填满自动提交；密码提供可见切换，切换不改变字段值和光标位置。
- 该做：粘贴 6 位验证码自动分配；填满后自动提交或聚焦主按钮；密码切换可见时保留焦点
- 别做：逐格输入且禁用粘贴；切换密码可见后清空输入
- 关联组件：`input`、`form`、`login`

### 多行输入自适应高度并显示字数

- 分类：表单 ｜ 平台：全端 ｜ 严重级别：低
- 主归属：`textarea`
- 问题：固定两行的多行输入会隐藏内容，没有字数提示则让用户在提交时才发现超限。
- 建议：多行输入随内容增高到上限再滚动，接近上限时显示计数与剩余字数。
- 该做：内容超过可视高度时增高，到上限后滚动；接近上限再显示计数；超限时禁止输入并说明原因
- 别做：全程隐藏计数，提交时才报超长；用固定 height 加滚动条承载长文本
- 关联组件：`textarea`、`input`、`field`

<!-- 反馈与状态 · 7 条 -->

### 区分空数据、加载失败与无权限

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`empty`
- 问题：三种情况都显示空白或同一张插图，会让用户误以为内容丢失，也会阻断正确的重试路径。
- 建议：空数据提供创建或清除筛选，加载失败提供重试，无权限说明申请方式；状态码与文案保持一致。
- 该做：空数据给创建入口；筛选无结果给清除筛选；加载失败给重试并保留筛选条件
- 别做：三种情况共用「暂无数据」；把 403 显示成空列表
- 关联组件：`empty`、`result`、`listpage`、`button`

### 不可逆操作先确认且默认安全

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：严重
- 主归属：`modal`
- 问题：删除、发布、审批通过若即时执行或默认聚焦确认，容易造成不可恢复的业务结果。
- 建议：说明影响范围，默认聚焦取消或安全项；低风险操作用就地气泡确认，别一律弹全屏对话框。
- 该做：标题写清对象，例如「删除 3 个文件」；默认焦点放在取消上；成功后给出可验证的结果反馈
- 别做：默认焦点落在「删除」上；用「确定 / 取消」这种看不出后果的文案
- 最小对照：✓ `<button autofocus>取消</button><button class="danger">删除</button>` ／ ✗ `<button class="danger" autofocus>删除</button>`
- 关联组件：`modal`、`button`、`message`、`actionsheet`

### 加载与状态切换不引起布局跳动

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`skeleton`
- 问题：加载完成后内容突然撑开、按钮文案变长或错误信息挤动字段，会中断视觉追踪并造成误点。
- 建议：为加载与错误区域预留空间，固定主操作尺寸，优先原地更新内容。
- 该做：骨架屏与最终内容同尺寸；按钮 loading 时宽度不变，只换左侧图标；错误文案预留一行高度
- 别做：loading 时把按钮文案换成「加载中…」导致宽度跳变；内容加载后把列表整体下推
- 最小对照：✓ `<button style="min-width:120px" aria-busy="true">保存</button>` ／ ✗ `<button>加载中，请稍候…</button>`
- 关联组件：`skeleton`、`loading`、`button`、`card`

### 一次性提示要能撤销或重试

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：中
- 主归属：`message`
- 问题：提示消失后，用户既无法撤销也无法重试，只能自己回想刚才发生了什么。
- 建议：可逆操作带「撤销」，失败操作提供「重试」，重要结果留在页面里而不是只飘一下。
- 该做：删除后给 5–8 秒撤销窗口；失败提示带重试按钮；关键结果同时写入页面状态
- 别做：「已删除」飘 2 秒就消失；把登录失败只做成 toast
- 关联组件：`message`、`notification`、`alert`

### 禁用操作要说明原因

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：中
- 主归属：`button`
- 问题：灰色按钮能表达不可点，却无法解释是缺权限、未保存还是前置条件不满足。
- 建议：在操作附近用短文案说明缺失条件并提供解决入口；只读说明需可聚焦或被辅助技术读取。
- 该做：按钮旁写「需先选择 2 项」；用 aria-describedby 关联原因；给出直达条件的链接
- 别做：只把按钮置灰，不写任何原因；把原因藏进 hover tooltip
- 关联组件：`button`、`tooltip`、`formpage`

### 超过一秒的任务给出进度

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：中
- 主归属：`progress`
- 问题：长任务只显示转圈，用户无法判断是卡住还是在进行，也不知道要不要等。
- 建议：可估算时给百分比，不可估算时给阶段文案；超过 10 秒提供取消入口。
- 该做：用 role="progressbar" 暴露当前值；不可估算时写「正在解析第 3 个文件」；提供取消并说明取消后的状态
- 别做：上传 200MB 文件只转圈；进度条走完却停在 99% 不动
- 最小对照：✓ `<div role="progressbar" aria-valuenow="42" aria-valuemin="0" aria-valuemax="100">` ／ ✗ `<div class="spinner" />`
- 关联组件：`progress`、`loading`、`upload`

### 错误说明发生了什么和下一步

- 分类：反馈与状态 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`result`
- 问题：「操作失败，请稍后重试」既没说原因也没给下一步，用户只能反复点同一个按钮。
- 建议：说明发生了什么、影响范围和下一步动作；不可恢复时给替代路径或联系方式。
- 该做：写清是网络、权限还是数据问题；给出重试或返回的具体入口；不可恢复时给人工通道
- 别做：只显示错误码 500；用「系统繁忙」覆盖所有失败原因
- 关联组件：`result`、`alert`、`message`、`empty`

<!-- 导航与层级 · 6 条 -->

### 尊重平台返回与页面层级

- 分类：导航与层级 ｜ 平台：App ｜ 严重级别：高
- 主归属：`navbar`
- 问题：Web 浏览器返回、Android 系统返回与 iOS 边缘返回对弹层和临时页面的预期并不相同。
- 建议：先关闭最上层弹层或临时视图，再退出当前流程；不要在未保存时静默跳出。
- 该做：返回先关弹层，再退页面；未保存时提示并保留草稿；iOS 保留边缘返回手势
- 别做：用自定义手势覆盖系统返回；返回直接跳出登录或审批流程
- 关联组件：`navbar`、`modal`、`drawer`、`bottomsheet`

### 主导航始终标出当前位置

- 分类：导航与层级 ｜ 平台：App ｜ 严重级别：中
- 主归属：`bottomtabbar`
- 问题：底部标签栏或侧栏没有明确的当前项，用户在多层级页面里会失去位置。
- 建议：当前项同时用颜色、字重与图标填充表达；二级页面保持所属一级项高亮。
- 该做：图标填充 + 文字加粗 + 主色；二级页仍高亮所属一级项；角标与选中态互不遮挡
- 别做：只换文字颜色；进入详情后所有标签都变灰
- 关联组件：`bottomtabbar`、`menu`、`breadcrumb`、`tabs`

### 标签溢出时可滚动且可键盘切换

- 分类：导航与层级 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`tabs`
- 问题：标签超过容器宽度时被压缩或换行，文字全部截断，方向键也无法切换。
- 建议：标签横向滚动并保留渐隐边缘；键盘用左右方向键切换，焦点跟随选中项。
- 该做：容器 overflow-x: auto 且隐藏滚动条；roving tabindex + 左右方向键；当前标签滚入可视区
- 别做：把 8 个标签压成等宽小字；Tab 键遍历每个标签
- 关联组件：`tabs`、`segmented`、`menu`

### 深层级面包屑要折叠中间层

- 分类：导航与层级 ｜ 平台：Web ｜ 严重级别：低
- 主归属：`breadcrumb`
- 问题：层级深的页面显示完整面包屑会挤掉标题，只显示省略号又看不出自己在哪。
- 建议：中间层级折叠，首尾保留；移动端只显示上一级与当前页。
- 该做：保留首页、上一级、当前页；中间层折叠为可展开菜单；当前页不加链接
- 别做：把所有层级平铺，末尾被裁切；当前页也做成可点击链接
- 关联组件：`breadcrumb`、`navbar`、`pagination`

### 按任务选分页或无限滚动

- 分类：导航与层级 ｜ 平台：全端 ｜ 严重级别：中
- 主归属：`pagination`
- 问题：无限滚动用在需要回看、对比或分享位置的列表上，用户很难回到刚才那一条。
- 建议：浏览为主用无限滚动并记住位置，查找与对比为主用分页；两种都要能回到顶部。
- 该做：无限滚动保留滚动位置与已加载数据；分页把页码写进 URL；加载更多显示剩余数量
- 别做：后台表格用无限滚动；返回列表后回到顶部
- 关联组件：`pagination`、`list`、`table`

### 命令面板关闭后归还焦点

- 分类：导航与层级 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`commandpalette`
- 问题：命令面板关闭后焦点丢回 body，键盘用户要重新 Tab 一整轮才能回到原处。
- 建议：打开时焦点进入搜索框，关闭时还给触发元素；Esc 关闭且不执行。
- 该做：记住打开前的 activeElement；Esc 只关闭不提交；方向键移动选中项并滚动到可见
- 别做：关闭后 focus() 到 body；Enter 同时执行默认项和当前项
- 关联组件：`commandpalette`、`dropdown`、`modal`

<!-- 布局与响应式 · 6 条 -->

### 桌面密度不能直接压到移动端

- 分类：布局与响应式 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`table`
- 问题：多列表格、紧凑筛选和悬停提示依赖大屏与指针，直接缩小会让内容不可读、不可点。
- 建议：桌面保留表格与批量操作，移动端改为卡片列表、抽屉筛选和底部操作；按优先级重排而非整体缩放。
- 该做：移动端每行只留 3–4 个关键字段；筛选收进底部抽屉；批量操作移到底部操作条
- 别做：把 9 列表格横向滚动当移动方案；用 transform: scale 缩小整页
- 关联组件：`table`、`listpage`、`drawer`、`tooltip`

### App 底部与顶部避让系统安全区

- 分类：布局与响应式 ｜ 平台：App ｜ 严重级别：高
- 主归属：`bottomtabbar`
- 问题：底部标签栏、悬浮按钮和输入框紧贴屏幕边缘，会被 Home Indicator、刘海或键盘遮挡。
- 建议：用 env(safe-area-inset-*) 调整固定栏内边距，键盘弹出时确保输入框与主操作可见。
- 该做：固定底栏 padding-bottom 加安全区；悬浮按钮避开 Home Indicator；横屏与小屏各验一次
- 别做：底栏写死 56px 高度；悬浮按钮固定在 bottom: 16px
- 最小对照：✓ `.tabbar { padding-bottom: calc(8px + env(safe-area-inset-bottom)); }` ／ ✗ `.tabbar { height: 56px; }`
- 关联组件：`bottomtabbar`、`fab`、`navbar`、`form`

### 吸顶导航不遮挡锚点目标

- 分类：布局与响应式 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`navbar`
- 问题：吸顶导航盖住锚点目标或首行内容，点击目录后看到的是「半行标题」。
- 建议：锚点目标加 scroll-margin-top，吸顶高度变化时同步更新偏移量。
- 该做：给锚点目标设置 scroll-margin-top；吸顶高度变化时同步改偏移；滚动时导航不闪动高度
- 别做：只用 scroll-behavior: smooth；大标题折叠后偏移仍按展开高度算
- 关联组件：`navbar`、`anchor`、`tabs`

### 网格子项要给 min-width: 0

- 分类：布局与响应式 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`grid`
- 问题：网格子项内容比轨道宽时会把整页撑出横向滚动，移动端尤其明显。
- 建议：子项加 min-width: 0，长文本用截断或换行，横向滚动只发生在明确的容器里。
- 该做：grid 子项统一 min-width: 0；长标题用 line-clamp 或 break-words；横向滚动容器加 overflow-x: auto
- 别做：靠 body overflow-x: hidden 掩盖问题；在网格里放固定宽度的表格
- 最小对照：✓ `.grid > * { min-width: 0; }` ／ ✗ `.grid { overflow-x: hidden; }`
- 关联组件：`grid`、`card`、`table`

### 正文栏宽控制在 60–75 字符

- 分类：布局与响应式 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`typography`
- 问题：正文铺满宽屏后每行超过 100 个字符，眼睛回行时容易串行。
- 建议：正文栏宽 60–75ch，宽屏用栏宽或分栏限制，不要靠放大字号解决。
- 该做：正文容器 max-width: 68ch；宽屏改双栏或加侧栏；表格与正文分别控制宽度
- 别做：正文跟着 1440px 容器铺满；用 20px 字号掩盖行长问题
- 最小对照：✓ `article { max-width: 68ch; }` ／ ✗ `article { width: 100%; }`
- 关联组件：`typography`、`card`、`detailpage`

### 表单限制宽度，短字段才并排

- 分类：布局与响应式 ｜ 平台：Web ｜ 严重级别：低
- 主归属：`form`
- 问题：字段横跨 1600px，标签和输入框隔得太远，填写时视线来回跳。
- 建议：单列表单限制在 480–640px；只有成组的短字段才并排，并把相关字段放在同一行。
- 该做：表单容器 max-width: 640px；省/市/区这类短字段并排；长文本字段独占一行
- 别做：所有字段两栏平铺；标签左对齐、输入框贴右边
- 关联组件：`form`、`field`、`grid`

<!-- 动效 · 5 条 -->

### 为减弱动效偏好提供降级

- 分类：动效 ｜ 平台：全端 ｜ 严重级别：高
- 主归属：`carousel`
- 问题：无限轮播、视差和大距离位移动画可能引发不适，也会拖慢低性能设备。
- 建议：响应 prefers-reduced-motion，关闭非必要循环与视差，用透明度或即时切换替代。
- 该做：减弱动效下停止自动轮播；用淡入替代位移；动效不是信息出现的唯一线索
- 别做：用 JS 定时器轮播且无视系统偏好；把 400ms 位移原样保留
- 最小对照：✓ `@media (prefers-reduced-motion: reduce) { .carousel { animation: none; scroll-behavior: auto; } }` ／ ✗ `setInterval(next, 3000)`
- 关联组件：`carousel`、`progress`、`notification`、`skeleton`

### 退场比入场快一半

- 分类：动效 ｜ 平台：全端 ｜ 严重级别：低
- 主归属：`modal`
- 问题：关闭弹层比打开还慢，连续操作时会被上一层的退场动画挡住。
- 建议：退场时长约为入场的一半，退场期间不阻塞下一次点击。
- 该做：入场 240ms、退场 120ms；退场时 pointer-events: none；同一层级只用一种缓动
- 别做：关闭也播 400ms 弹性动画；退场期间还拦截点击
- 关联组件：`modal`、`drawer`、`popover`、`dropdown`

### 移动端不能把操作藏在 hover

- 分类：动效 ｜ 平台：App ｜ 严重级别：高
- 主归属：`dropdown`
- 问题：触屏没有稳定的指针悬停，依赖 hover 展开的菜单、提示和次级按钮会变得不可发现。
- 建议：移动端提供可见入口或长按提示；hover 只作桌面增强，并保留点击与键盘等价路径。
- 该做：行内操作常驻或用「更多」按钮；长按给出可发现的提示；hover 效果有 focus 等价
- 别做：桌面靠 hover 显示删除按钮，移动端直接消失；只给 :hover 写样式
- 关联组件：`dropdown`、`button`、`actionsheet`、`list`

### 动效只动 transform 与 opacity

- 分类：动效 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`collapse`
- 问题：用 height、top、width 做展开动画会触发整页重排，长列表上明显掉帧。
- 建议：优先动画 transform 与 opacity；高度变化用 grid-template-rows 或 max-height 配合，必要时用 FLIP。
- 该做：位移用 translate，缩放用 scale；展开用 grid-template-rows: 0fr → 1fr；给动画元素加 will-change 要克制
- 别做：transition: height 400ms 展开大列表；同时动 top 与 margin
- 最小对照：✓ `.panel { transition: transform 180ms ease-out; }` ／ ✗ `.panel { transition: height 400ms ease; }`
- 关联组件：`collapse`、`drawer`、`list`

### 手势操作要有非手势替代

- 分类：动效 ｜ 平台：App ｜ 严重级别：中
- 主归属：`pullrefresh`
- 问题：下拉刷新、左滑删除只提供手势，运动障碍用户和键盘用户无法完成同一操作。
- 建议：每个手势操作都有按钮或菜单替代，手势只作为加速路径。
- 该做：左滑删除同时提供行内菜单；下拉刷新同时提供顶部按钮；拖拽排序提供上移/下移
- 别做：只有左滑能删除；只有长按能多选
- 关联组件：`pullrefresh`、`swipecell`、`table`

<!-- 平台边界 · 5 条 -->

### 动作面板与确认框按平台习惯

- 分类：平台边界 ｜ 平台：App ｜ 严重级别：中
- 主归属：`actionsheet`
- 问题：把 iOS 的底部动作面板直接搬到 Android，或用系统 Alert 承载多选项，都会让用户找不到熟悉的取消位置。
- 建议：选项列表用平台原生动作面板，确认用平台对话框，取消固定在可预期位置且不具破坏性。
- 该做：iOS 用 Action Sheet，Android 用 Bottom Sheet；取消项固定在底部或最左；破坏性选项标红并二次确认
- 别做：用 Alert 放五个选项；Android 上照搬 iOS 的取消胶囊
- 关联组件：`actionsheet`、`bottomsheet`、`modal`、`alert`

### 键盘弹出时输入框保持可见

- 分类：平台边界 ｜ 平台：App ｜ 严重级别：高
- 主归属：`form`
- 问题：键盘弹出后输入框被遮住，用户看不到输入内容，也看不到错误提示。
- 建议：聚焦时把字段滚到键盘上方，底部操作条随键盘上移，同时计算安全区高度。
- 该做：监听键盘高度并调整滚动位置；底部主按钮随键盘上移；切换字段时重新计算可见区
- 别做：只给页面加 padding-bottom；用固定 300px 估算键盘高度
- 关联组件：`form`、`input`、`textarea`、`bottomtabbar`

### 返回列表时恢复滚动位置

- 分类：平台边界 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`listpage`
- 问题：从列表进入详情再返回，列表回到顶部，用户丢失浏览位置和筛选条件。
- 建议：返回时恢复滚动位置与筛选状态，用 history state 或缓存列表数据。
- 该做：筛选与页码写进 URL；返回时恢复 scrollTop；缓存已加载的分页数据
- 别做：每次进入列表都重新请求第一页；返回后重置所有筛选
- 关联组件：`listpage`、`pagination`、`tabs`

### 悬停只是增强，不是唯一入口

- 分类：平台边界 ｜ 平台：Web ｜ 严重级别：中
- 主归属：`card`
- 问题：编辑、删除只放在 hover 出现的浮层里，触屏和键盘用户根本发现不了。
- 建议：操作入口常驻或可通过聚焦展开，hover 只负责视觉提示。
- 该做：卡片操作常驻或聚焦可见；hover 提升对比度而非显示新元素；触屏设备用媒体查询降级
- 别做：hover 才显示删除按钮；用 opacity: 0 隐藏操作
- 关联组件：`card`、`table`、`menu`

### 输入框字号不小于 16px

- 分类：平台边界 ｜ 平台：App ｜ 严重级别：低
- 主归属：`input`
- 问题：iOS 上小于 16px 的输入框获得焦点时会自动放大页面，布局跟着跳。
- 建议：输入框字号不小于 16px；不要用 viewport 禁用缩放来绕过，那会伤害可访问性。
- 该做：input / textarea / select 字号 ≥ 16px；需要小字号时用缩放后的设计稿核对；保留用户缩放能力
- 别做：用 user-scalable=no 阻止放大；把 14px 输入框直接放到移动端
- 最小对照：✓ `input, textarea, select { font-size: 16px; }` ／ ✗ `<meta name="viewport" content="user-scalable=no" />`
- 关联组件：`input`、`typography`、`detailpage`

## 九、命名对照体系

当前命名对照覆盖：Ant Design、Element Plus、Material Design 3、Arco Design、TDesign、Apple HIG。

命名状态分为「已核验」「无对应」「待核验」。待核验项不代表该体系没有对应组件，也不代表与标准名一致。

## 十、维护说明

- 新增内容时同步更新数据文件、预览注册表和本文档。
- 修改后运行 `npm test` 与 `npm run check`。
- 不要手动维护第二套内容计数；以数据文件和校验脚本输出为准。
