import { ArrowDown, Bell, Check, Heart, Home, MessageCircle, Search, Trash2, User } from 'lucide-react'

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
        <div className="absolute inset-y-0 right-0 flex w-[62px] items-center justify-center gap-1" style={{ background: '#ef4444' }}>
          <Trash2 size={9} style={{ color: '#fff' }} />
          <span className="text-[8px] font-semibold" style={{ color: '#fff' }}>
            删除
          </span>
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
      <div
        className="pv-demo-menu pv-pop absolute right-1 top-11 w-[86px] p-1"
      >
        {['置顶', '标记已读', '删除'].map((item, i) => (
          <div key={item} className="px-1.5 py-0.5 text-[8px]" style={{ color: i === 2 ? '#ef4444' : 'var(--pv-fg)' }}>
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
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.22)' }} />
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
      <div className="flex items-center justify-center gap-1 border-t border-line py-1.5" style={{ borderColor: 'var(--pv-line)' }}>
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
}
