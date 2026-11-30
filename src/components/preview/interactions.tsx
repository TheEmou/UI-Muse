import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bell,
  Check,
  CheckCircle2,
  Command,
  CornerDownLeft,
  FileText,
  GripVertical,
  Heart,
  Home,
  Keyboard,
  Loader2,
  MessageCircle,
  Search,
  Trash2,
  Undo2,
  User,
  X,
} from 'lucide-react'

const row = (i: number) => (
  <div key={i} className="flex items-center gap-1.5 px-1.5 py-1" style={{ borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)' }}>
    <div className="h-4 w-4 rounded-full" style={{ background: 'var(--pv-primary-soft)' }} />
    <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
    <span className="text-[7px] pv-muted">›</span>
  </div>
)

/** 交互演示：循环播放的动效，用案例代替描述 */
export const interactionPreviews: Record<string, () => JSX.Element> = {
  'scroll-away-nav': () => (
    <div
      className="relative w-[200px] overflow-hidden"
      style={{
        height: 154,
        background: 'var(--pv-surface)',
        border: '1px solid var(--pv-line)',
        borderRadius: 'var(--pv-radius-lg)',
      }}
    >
      <div className="pv-demo-scroll space-y-1.5 p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[8.5px] font-semibold">发现</span>
          <span className="text-[7px] pv-muted">向下滚动 ↓</span>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex gap-1.5 p-1.5"
            style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <div className="h-7 w-7 shrink-0" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
            <div className="flex-1 space-y-1 pt-0.5">
              <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
              <div className="h-1 w-[45%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
            </div>
          </div>
        ))}
      </div>
      <div
        className="pv-demo-tab-hide absolute inset-x-3 bottom-2 flex items-center justify-around px-3 py-1.5"
        style={{
          borderRadius: 999,
          background: 'var(--pv-surface)',
          border: '1px solid var(--pv-line)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        {[Home, Search, Bell, User].map((Icon, i) => (
          <Icon key={i} size={10} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
        ))}
      </div>
    </div>
  ),

  'pull-to-refresh': () => (
    <div
      className="relative w-[194px] overflow-hidden"
      style={{
        height: 150,
        background: 'var(--pv-surface)',
        border: '1px solid var(--pv-line)',
        borderRadius: 'var(--pv-radius-lg)',
      }}
    >
      <div className="absolute inset-x-0 top-0 flex h-10 flex-col items-center justify-center gap-0.5">
        <ArrowDown size={9} style={{ color: 'var(--pv-primary)' }} />
        <span className="text-[7px]" style={{ color: 'var(--pv-primary)' }}>
          松开刷新
        </span>
      </div>
      <div className="pv-demo-pull absolute inset-x-0 top-8 space-y-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 p-1.5"
            style={{ background: 'var(--pv-surface)', borderTop: '1px solid var(--pv-line)' }}
          >
            <div className="h-5 w-5 rounded" style={{ background: 'var(--pv-surface-2)' }} />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-[64%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
              <div className="h-1 w-[36%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  'swipe-to-action': () => (
    <div className="w-[200px] space-y-1.5">
      <div
        className="relative h-9 overflow-hidden"
        style={{ borderRadius: 'var(--pv-radius)', border: '1px solid var(--pv-line)' }}
      >
        <div
          className="absolute inset-y-0 right-0 flex w-[62px] items-center justify-center gap-1"
          style={{ background: 'var(--pv-fg)', color: 'var(--pv-surface)' }}
        >
          <Trash2 size={9} />
          <span className="text-[8px] font-semibold">删除</span>
        </div>
        <div
          className="pv-demo-swipe absolute inset-y-0 left-0 right-0 flex items-center gap-1.5 px-2"
          style={{ background: 'var(--pv-surface)' }}
        >
          <MessageCircle size={11} style={{ color: 'var(--pv-primary)' }} />
          <span className="text-[9px] font-medium">订单提醒</span>
          <span className="ml-auto text-[7px] pv-muted">左滑</span>
        </div>
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          className="flex items-center gap-1.5 px-2 py-2 opacity-55"
          style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
        >
          <MessageCircle size={10} style={{ color: 'var(--pv-muted)' }} />
          <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
        </div>
      ))}
    </div>
  ),

  'long-press-menu': () => (
    <div className="relative w-[190px]">
      <div
        className="pv-demo-press relative overflow-hidden p-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        <div className="flex items-center gap-2">
          <div className="h-8 w-8" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-[62%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
            <div className="h-1 w-[40%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        </div>
        <span
          className="pv-demo-ripple absolute left-6 top-5 h-6 w-6 rounded-full"
          style={{ background: 'var(--pv-primary)', opacity: 0.3 }}
        />
      </div>
      <div className="pv-demo-menu pv-pop absolute right-1 top-11 w-[86px] p-1">
        {['置顶', '标记已读', '删除'].map((item) => (
          <div key={item} className="px-1.5 py-0.5 text-[8px]" style={{ color: 'var(--pv-fg)' }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  ),

  'drag-sheet': () => (
    <div
      className="relative w-[192px] overflow-hidden"
      style={{ height: 152, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="space-y-1.5 p-2 opacity-60">
        {row(0)}
        {row(1)}
        {row(2)}
      </div>
      <div className="pv-overlay absolute inset-0" />
      <div
        className="pv-demo-sheet absolute inset-x-0 bottom-0 h-[136px] p-2"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'var(--pv-radius-lg)',
          borderTopRightRadius: 'var(--pv-radius-lg)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        <div className="mx-auto h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-2 space-y-1.5">
          <span className="text-[8.5px] font-semibold">拖拽我 ↑↓</span>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-primary)', opacity: 0.6 }} />
              <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'sticky-header': () => (
    <div
      className="relative w-[196px] overflow-hidden"
      style={{ height: 150, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div
        className="flex items-center gap-2 px-2 py-1.5 text-[8px] font-semibold"
        style={{ background: 'var(--pv-surface-2)', boxShadow: 'var(--pv-shadow)' }}
      >
        <span className="flex-1">组件</span>
        <span className="w-9">端</span>
        <span className="w-7 text-right">状态</span>
      </div>
      <div className="overflow-hidden">
        <div className="pv-demo-sticky">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-2 py-1.5 text-[7.5px]"
              style={{ borderBottom: '1px solid var(--pv-line)' }}
            >
              <span className="flex-1">{['Button', 'Input', 'Table', 'Modal', 'Tabs', 'Menu'][i]}</span>
              <span className="w-9 pv-muted">Web</span>
              <span className="w-7 text-right" style={{ color: 'var(--pv-primary)' }}>
                稳定
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'stagger-reveal': () => (
    <div className="pv-demo-stagger w-[190px] space-y-1.5">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-center gap-2 p-1.5"
          style={{
            background: 'var(--pv-surface)',
            border: '1px solid var(--pv-line)',
            borderRadius: 'var(--pv-radius-sm)',
            animationDelay: `${i * 0.12}s`,
          }}
        >
          <div className="h-6 w-6" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-[66%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
            <div className="h-1 w-[40%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        </div>
      ))}
    </div>
  ),

  'infinite-scroll': () => (
    <div
      className="w-[190px] overflow-hidden"
      style={{ height: 148, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="pv-demo-endless space-y-1 px-2 py-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-primary)', opacity: 0.5 }} />
            <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
            <span className="text-[6.5px] pv-muted">↑</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-1 py-1.5" style={{ borderTop: '1px solid var(--pv-line)' }}>
        <span
          className="pv-spin h-2.5 w-2.5 rounded-full"
          style={{ border: '1.5px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
        />
        <span className="text-[7px] pv-muted">加载更多…</span>
      </div>
    </div>
  ),

  'optimistic-feedback': () => (
    <div className="relative w-[180px] space-y-3">
      <div
        className="flex items-center justify-between p-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        <span className="text-[9px] font-medium">UI Muse 组件库</span>
        <span className="flex items-center gap-1 text-[8px]" style={{ color: 'var(--pv-primary)' }}>
          <Heart size={10} fill="currentColor" /> 128
        </span>
      </div>
      <div className="flex justify-center">
        <div
          className="pv-demo-toast flex items-center gap-1 px-2.5 py-1 text-[8px] font-medium"
          style={{ background: 'var(--pv-fg)', color: 'var(--pv-surface)', borderRadius: 999 }}
        >
          <Check size={8} /> 已收藏，无需等待
        </div>
      </div>
    </div>
  ),

  'double-tap-like': () => (
    <div
      className="relative w-[150px] overflow-hidden"
      style={{ height: 148, background: 'linear-gradient(135deg, var(--pv-primary-soft), var(--pv-surface-2))', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <Heart
          className="pv-demo-heart"
          size={34}
          style={{ color: 'var(--pv-primary)' }}
          fill="var(--pv-primary)"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-2 py-1.5">
        <span className="text-[7.5px] pv-muted">双击点赞</span>
        <span className="flex items-center gap-1 text-[8px]" style={{ color: 'var(--pv-primary)' }}>
          <Heart size={9} fill="currentColor" /> 双击
        </span>
      </div>
    </div>
  ),

  'undo-snackbar': () => (
    <div className="w-[204px] space-y-2">
      <div className="pv-surface-box space-y-1 p-1.5">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-1.5 px-1 py-1.5 opacity-45">
            <div className="h-5 w-5 rounded" style={{ background: 'var(--pv-surface-2)' }} />
            <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
            {i === 0 && <span className="text-[7px] pv-muted line-through">已移除</span>}
          </div>
        ))}
      </div>
      <div className="pv-demo-toast pv-pop flex items-center gap-1.5 px-2 py-1.5">
        <CheckCircle2 size={10} style={{ color: 'var(--pv-primary)' }} />
        <span className="text-[8px] font-medium">已移除 1 项</span>
        <span className="ml-auto flex items-center gap-0.5 text-[8px] font-semibold" style={{ color: 'var(--pv-primary)' }}>
          <Undo2 size={9} /> 撤销
        </span>
      </div>
      <div className="pv-track h-0.5">
        <div className="pv-demo-seg h-full w-1/2" style={{ background: 'var(--pv-primary)' }} />
      </div>
    </div>
  ),

  'async-state-transition': () => (
    <div className="relative h-[154px] w-[196px]">
      <div className="pv-panel space-y-2 p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-semibold">编辑资料</span>
          <span className="pv-chip text-[7px]">草稿</span>
        </div>
        <div className="pv-field text-[8px]">designer@ui-muse.dev</div>
        <button
          type="button"
          className="pv-demo-press flex w-full items-center justify-center gap-1 py-1.5 text-[8px] font-semibold"
          style={{ background: 'var(--pv-btn-bg)', color: 'var(--pv-btn-fg)', borderRadius: 'var(--pv-radius)' }}
        >
          保存更改
        </button>
      </div>
      <div className="pv-demo-stack pv-pop absolute inset-x-2 bottom-1 flex items-center justify-center gap-1.5 py-1.5 text-[8px] font-medium">
        <CheckCircle2 size={10} style={{ color: 'var(--pv-primary)' }} /> 已保存
      </div>
      <div
        className="pv-demo-stack pv-pop absolute inset-x-2 bottom-1 flex items-center justify-center gap-1.5 py-1.5 text-[8px] font-medium"
        style={{ animationDelay: '2.5s' }}
      >
        <Loader2 className="pv-spin" size={10} style={{ color: 'var(--pv-primary)' }} /> 正在同步…
      </div>
    </div>
  ),

  'skeleton-to-content': () => (
    <div
      className="pv-panel relative h-[150px] w-[200px] overflow-hidden"
    >
      <div className="pv-pulse absolute inset-0 space-y-2 p-2.5">
        <div className="pv-skel h-12 w-full" />
        <div className="pv-skel h-2 w-[72%]" />
        <div className="pv-skel h-2 w-[48%]" />
        <div className="pv-skel h-7 w-full" />
      </div>
      <div
        className="pv-demo-stack absolute inset-0 space-y-2 p-2.5"
        style={{ background: 'var(--pv-surface)' }}
      >
        <div
          className="flex h-12 items-center justify-center"
          style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
        >
          <FileText size={18} style={{ color: 'var(--pv-primary)' }} />
        </div>
        <div className="text-[9px] font-semibold">内容已就绪</div>
        <div className="pv-skel h-2 w-[62%]" />
        <div className="pv-skel h-2 w-[42%]" />
      </div>
    </div>
  ),

  'focus-trap-restore': () => (
    <div className="relative h-[160px] w-[204px]">
      <div className="pv-field absolute inset-x-2 top-2 text-[8px]">背景内容不可交互</div>
      <div className="pv-demo-menu pv-panel absolute inset-x-2 top-7 p-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[9px] font-semibold">编辑偏好</span>
          <X size={10} className="pv-muted" />
        </div>
        <div className="relative h-7 w-[152px]">
          <div
            className="pv-demo-seg absolute inset-y-0 left-0 w-1/2"
            style={{ border: '1.5px solid var(--pv-primary)', borderRadius: 'var(--pv-radius-sm)' }}
          />
          <div className="relative flex h-full">
            {['取消', '确认'].map((label, i) => (
              <span
                key={label}
                className="flex w-1/2 items-center justify-center text-[8px] font-medium"
                style={{ color: i === 0 ? 'var(--pv-muted)' : 'var(--pv-primary)' }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-2 text-center text-[7px] pv-muted">Tab / Shift+Tab 循环</div>
      </div>
      <button
        type="button"
        className="pv-btn pv-btn--ghost relative mt-[126px] ml-2 px-2 py-1 text-[8px]"
      >
        打开设置
        <span
          className="pv-demo-ripple pointer-events-none absolute -left-1 -top-1 h-5 w-5 rounded-full"
          style={{ border: '1.5px solid var(--pv-primary)' }}
        />
      </button>
    </div>
  ),

  'swipe-back': () => (
    <div
      className="relative w-[200px] overflow-hidden"
      style={{ height: 154, background: 'var(--pv-primary-soft)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="absolute inset-y-0 left-0 flex w-9 items-center justify-center">
        <ArrowLeft size={14} style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div
        className="pv-demo-hscroll absolute inset-0 p-2"
        style={{ background: 'var(--pv-surface)', borderLeft: '1px solid var(--pv-line)' }}
      >
        <div className="mb-2 flex items-center gap-1.5 text-[8px] pv-muted">
          <ArrowLeft size={9} /> 详情
        </div>
        <div className="mb-2 h-16" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }} />
        <div className="space-y-1.5">
          <div className="h-2 w-[72%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          <div className="h-2 w-[48%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        </div>
        <span className="absolute bottom-2 left-2 text-[7px] pv-muted">左缘右滑返回</span>
      </div>
    </div>
  ),

  'drag-reorder': () => (
    <div className="pv-panel relative h-[150px] w-[196px] overflow-hidden p-1.5">
      {['设计系统', '交互模式', '组件参考'].map((label) => (
        <div key={label} className="pv-surface-box mb-1 flex h-7 items-center gap-1.5 px-1.5 opacity-30">
          <GripVertical size={9} className="pv-muted" />
          <span className="text-[8px]">{label}</span>
        </div>
      ))}
      <div
        className="pv-demo-pull absolute inset-x-1.5 top-1.5 z-10 flex h-7 items-center gap-1.5 px-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-primary)', borderRadius: 'var(--pv-radius-sm)', boxShadow: 'var(--pv-shadow-lg)' }}
      >
        <GripVertical size={10} style={{ color: 'var(--pv-primary)' }} />
        <span className="text-[8px] font-semibold">设计系统</span>
        <span className="ml-auto text-[7px]" style={{ color: 'var(--pv-primary)' }}>移动中</span>
      </div>
      <span className="absolute bottom-1 right-2 text-[6.5px] pv-muted">Space 拾取 · 方向键移动</span>
    </div>
  ),

  'command-palette-keyboard': () => (
    <div className="relative h-[158px] w-[216px]">
      <div className="pv-overlay absolute -inset-2" />
      <div className="pv-demo-menu pv-panel absolute inset-0 p-1.5">
        <div className="mb-1.5 flex items-center gap-1.5 text-[8px] font-semibold">
          <Command size={10} style={{ color: 'var(--pv-primary)' }} />
          <span className="flex-1">命令面板</span>
          <span className="pv-chip text-[6.5px]">⌘ K</span>
        </div>
        <div className="pv-field pv-field--focus mb-1.5 text-[8px]">
          <Search size={9} /> 搜索页面或命令…
        </div>
        <div className="pv-demo-stagger space-y-0.5">
          {[
            ['打开交互库', '页面'],
            ['新建组件', '命令'],
            ['切换设计风格', '命令'],
          ].map(([label, kind], i) => (
            <div
              key={label}
              className="flex items-center gap-1.5 px-1.5 py-1 text-[8px]"
              style={{
                background: i === 0 ? 'var(--pv-primary-soft)' : 'transparent',
                color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-fg)',
                borderRadius: 'var(--pv-radius-sm)',
                animationDelay: `${i * 0.08}s`,
              }}
            >
              <span className="flex-1">{label}</span>
              <span className="text-[6.5px] pv-muted">{kind}</span>
              {i === 0 && <CornerDownLeft size={8} />}
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-center gap-1 border-t pt-1 text-[6.5px] pv-muted" style={{ borderColor: 'var(--pv-line)' }}>
          <Keyboard size={8} /> ↑ ↓ 选择 · Enter 执行 · Esc 关闭
        </div>
      </div>
    </div>
  ),

  'page-transition': () => (
    <div
      className="relative w-[196px] overflow-hidden"
      style={{ height: 150, background: 'var(--pv-surface-2)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="pv-demo-stack absolute inset-0 p-2.5">
        <span className="pv-chip text-[7px]">Page A</span>
        <div className="mt-3 h-16" style={{ background: 'var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }} />
        <div className="mt-2 h-2 w-[62%] rounded" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div
        className="pv-demo-stack absolute inset-0 p-2.5"
        style={{ background: 'var(--pv-surface)', animationDelay: '0.25s' }}
      >
        <span className="pv-chip text-[7px]">Page B</span>
        <div className="mt-2 text-[10px] font-semibold">组件详情</div>
        <div className="mt-2 h-12" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
        <div className="mt-2 h-2 w-[74%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  'shared-element-transition': () => (
    <div className="pv-panel relative h-[154px] w-[198px] overflow-hidden p-1.5">
      <div className="absolute inset-x-1.5 bottom-1.5 flex items-center gap-1.5 opacity-45">
        <div className="h-5 w-5" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
        <span className="text-[7px] pv-muted">列表卡片</span>
      </div>
      <div className="relative h-full overflow-hidden" style={{ borderRadius: 'var(--pv-radius-sm)' }}>
        <div
          className="pv-demo-expand flex items-center justify-center overflow-hidden"
          style={{ background: 'var(--pv-primary-soft)' }}
        >
          <FileText size={24} style={{ color: 'var(--pv-primary)' }} />
        </div>
        <div className="pv-demo-stack absolute inset-x-0 bottom-0 p-1.5" style={{ background: 'var(--pv-surface)', animationDelay: '0.2s' }}>
          <span className="text-[8.5px] font-semibold">共享主图展开</span>
          <div className="mt-1 h-1.5 w-[58%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        </div>
      </div>
    </div>
  ),

  'web-scroll-header': () => (
    <div
      className="relative w-[200px] overflow-hidden"
      style={{ height: 158, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="absolute inset-x-0 top-0 z-10 px-2 pb-1.5 pt-1" style={{ background: 'var(--pv-surface)', borderBottom: '1px solid var(--pv-line)' }}>
        <div className="flex items-center justify-between text-[7px] pv-muted">
          <span>UI Muse</span>
          <span>文档 · 组件 · 配方</span>
        </div>
        <div className="pv-demo-large-title mt-1 origin-left text-[12px] font-semibold">滚动表头</div>
      </div>
      <div className="pv-demo-scroll space-y-1.5 px-2 pb-2 pt-12">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="pv-surface-box flex items-center gap-1.5 p-1.5">
            <div className="h-5 w-5" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-[66%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
              <div className="h-1 w-[40%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  'keyboard-avoidance': () => (
    <div
      className="relative w-[194px] overflow-hidden"
      style={{ height: 166, background: 'var(--pv-surface-2)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="pv-demo-pull absolute inset-x-2 top-3 space-y-1.5 p-2" style={{ background: 'var(--pv-surface)', borderRadius: 'var(--pv-radius)' }}>
        <span className="text-[8px] font-semibold">发送消息</span>
        <div className="pv-field pv-field--focus text-[8px]">输入内容…</div>
        <div className="flex items-center justify-between text-[7px] pv-muted">
          <span className="flex items-center gap-1"><Keyboard size={8} /> 键盘已弹出</span>
          <span className="pv-chip text-[6.5px]">完成</span>
        </div>
      </div>
      <div
        className="pv-demo-sheet absolute inset-x-0 bottom-0 h-[54px] px-2 pb-1.5 pt-1"
        style={{ background: 'var(--pv-surface)', borderTop: '1px solid var(--pv-line)', boxShadow: 'var(--pv-shadow-lg)' }}
      >
        <div className="grid grid-cols-10 gap-0.5">
          {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'].map((key) => (
            <span key={key} className="flex h-4 items-center justify-center text-[6px]" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }}>
              {key}
            </span>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-center gap-1 text-[6.5px] pv-muted">
          <ArrowUp size={7} /> 字段保持在键盘上方 <ArrowDown size={7} />
        </div>
      </div>
    </div>
  ),
}
