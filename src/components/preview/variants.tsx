import {
  Bell,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Home,
  Info,
  LayoutDashboard,
  LayoutGrid,
  ListChecks,
  Minus,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  Undo2,
  UploadCloud,
  User,
  X,
} from 'lucide-react'
import { designStyles } from '@/data/styles'
import { designVariants } from '@/data/variants'
import { m } from '@/i18n/mockCopy'

const lines = (count = 3) =>
  Array.from({ length: count }).map((_, i) => (
    <div
      key={i}
      className="h-1.5 rounded"
      style={{ background: 'var(--pv-surface-2)', width: `${100 - i * 12}%` }}
    />
  ))

const phoneScreen = 'relative overflow-hidden'

/** 形态变体示意：每个都是「做法」而非配色差异，部分带循环动效 */
export const variantPreviews: Record<string, () => JSX.Element> = {
  'tabbar-standard': () => (
    <div className="w-[222px] space-y-1.5">
      <div className="space-y-1.5 px-1 opacity-70">{lines(2)}</div>
      <div
        className="flex items-center justify-around px-2 py-2"
        style={{
          background: 'var(--pv-surface)',
          borderTop: '1px solid var(--pv-line)',
          borderRadius: 'var(--pv-radius-sm)',
        }}
      >
        {[
          { icon: Home, label: '首页' },
          { icon: Search, label: '发现' },
          { icon: Bell, label: '消息' },
          { icon: User, label: '我的' },
        ].map((tab, i) => (
          <div key={tab.label} className="flex flex-col items-center gap-0.5">
            <tab.icon size={13} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
            <span
              className="text-[7px]"
              style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}
            >
              {tab.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-center text-[8px] pv-muted">100% width · docked</p>
    </div>
  ),

  'tabbar-capsule': () => (
    <div className="w-[224px] space-y-3">
      <div className="space-y-1.5 px-2 opacity-60">{lines(3)}</div>
      <div
        className="mx-auto flex w-[184px] items-center justify-around px-3 py-2"
        style={{
          borderRadius: 999,
          background: 'var(--pv-surface)',
          border: '1px solid var(--pv-line)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        {[Home, Search, Bell, User].map((Icon, i) => (
          <span
            key={i}
            className="flex h-6 w-6 items-center justify-center"
            style={{
              borderRadius: 999,
              background: i === 0 ? 'var(--pv-primary-soft)' : 'transparent',
            }}
          >
            <Icon size={12} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
          </span>
        ))}
      </div>
      <p className="text-center text-[8px] pv-muted">floating · 16px inset</p>
    </div>
  ),

  'navbar-standard': () => (
    <div className="w-[212px] space-y-2">
      <div
        className="flex items-center justify-between px-2 py-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <ChevronLeft size={13} />
        <span className="text-[9.5px] font-semibold">组件详情</span>
        <MoreHorizontal size={13} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="space-y-1.5 px-1">{lines(3)}</div>
    </div>
  ),

  'navbar-large-title': () => (
    <div
      className={`${phoneScreen} w-[204px]`}
      style={{
        height: 154,
        background: 'var(--pv-surface)',
        border: '1px solid var(--pv-line)',
        borderRadius: 'var(--pv-radius-lg)',
      }}
    >
      <div
        className="flex items-center justify-between px-2 py-1.5"
        style={{ borderBottom: '1px solid var(--pv-line)' }}
      >
        <ChevronLeft size={11} />
        <span className="text-[8px] pv-muted">组件库</span>
        <MoreHorizontal size={11} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="pv-demo-large-title px-2.5 pt-1.5 text-[17px] font-bold leading-tight">发现</div>
      <div className="mt-1.5 space-y-1.5 px-2.5">
        <div className="h-9" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
        {lines(3)}
      </div>
    </div>
  ),

  'actionsheet-list': () => (
    <div
      className={`${phoneScreen} w-[216px]`}
      style={{ height: 150, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-45">{lines(2)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.3)' }} />
      <div className="absolute inset-x-2 bottom-2 space-y-1.5">
        <div className="pv-pop overflow-hidden">
          {['保存到相册', '分享给好友', '复制链接'].map((label, i) => (
            <div
              key={label}
              className="px-2 py-1.5 text-center text-[9px]"
              style={{ borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)', color: i === 2 ? 'var(--pv-primary)' : 'var(--pv-fg)' }}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="pv-pop py-1.5 text-center text-[9px] font-semibold">取消</div>
      </div>
    </div>
  ),

  'actionsheet-grid': () => (
    <div
      className={`${phoneScreen} w-[216px]`}
      style={{ height: 150, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-45">{lines(2)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.3)' }} />
      <div className="absolute inset-x-2 bottom-2 space-y-1.5">
        <div className="pv-pop p-2">
          <div className="grid grid-cols-4 gap-1">
            {[
              { icon: Share2, label: '分享' },
              { icon: Heart, label: '收藏' },
              { icon: Search, label: '找同款' },
              { icon: Bell, label: '提醒' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-1">
                <span
                  className="flex h-6 w-6 items-center justify-center"
                  style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
                >
                  <item.icon size={10} style={{ color: 'var(--pv-primary)' }} />
                </span>
                <span className="text-[7px] pv-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="pv-pop py-1.5 text-center text-[9px] font-semibold">取消</div>
      </div>
    </div>
  ),

  'sheet-half': () => (
    <div
      className={`${phoneScreen} w-[212px]`}
      style={{ height: 150, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-50">{lines(3)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.22)' }} />
      <div
        className="absolute inset-x-0 bottom-0 h-[76px] p-2"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'var(--pv-radius-lg)',
          borderTopRightRadius: 'var(--pv-radius-lg)',
        }}
      >
        <div className="mx-auto h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[9px] font-semibold">筛选</span>
          <X size={9} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="mt-1.5 flex gap-1">
          {['全部', '进行中', '已完成'].map((s, i) => (
            <span
              key={s}
              className="px-1.5 py-0.5 text-[7.5px]"
              style={{
                borderRadius: 'var(--pv-radius-sm)',
                border: '1px solid ' + (i === 0 ? 'var(--pv-primary)' : 'var(--pv-line)'),
                color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  ),

  'sheet-detents': () => (
    <div
      className={`${phoneScreen} w-[204px]`}
      style={{ height: 158, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="space-y-1.5 p-2 opacity-60">{lines(4)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.26)' }} />
      <div
        className="pv-demo-sheet absolute inset-x-0 bottom-0 h-[132px] p-2"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'var(--pv-radius-lg)',
          borderTopRightRadius: 'var(--pv-radius-lg)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        <div className="mx-auto h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-2 space-y-2">
          <div className="text-[9px] font-semibold">商品详情</div>
          {lines(4)}
        </div>
      </div>
      <span className="absolute left-2 top-2 text-[7px]" style={{ color: 'var(--pv-muted)' }}>
        25% / 60% / 100%
      </span>
    </div>
  ),

  'card-floating': () => (
    <div className="w-[212px] space-y-2">
      {[0, 1].map((i) => (
        <div
          key={i}
          className="flex gap-2 p-2"
          style={{
            background: 'var(--pv-surface)',
            borderRadius: 'var(--pv-radius)',
            boxShadow: 'var(--pv-shadow-lg)',
          }}
        >
          <div
            className="h-9 w-9 shrink-0"
            style={{
              background: i === 0 ? 'var(--pv-primary-soft)' : 'var(--pv-surface-2)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          />
          <div className="flex-1 space-y-1 pt-0.5">
            <div className="h-1.5 w-[64%] rounded" style={{ background: 'var(--pv-fg)', opacity: 0.55 }} />
            {lines(2).slice(0, 1)}
            <div className="h-1 w-[38%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        </div>
      ))}
    </div>
  ),

  'select-wheel': () => (
    <div className="w-[196px]">
      <div className="pv-field justify-between">
        <span style={{ color: 'var(--pv-fg)' }}>华东区</span>
        <ChevronDown size={10} />
      </div>
      <div className="pv-pop mt-1.5 overflow-hidden">
        <div className="flex items-center justify-between px-2 py-1 text-[7.5px] pv-muted">
          <span>取消</span>
          <span>选择地区</span>
          <span style={{ color: 'var(--pv-primary)' }}>确定</span>
        </div>
        <div className="relative h-[62px] px-3" style={{ borderTop: '1px solid var(--pv-line)' }}>
          <div
            className="absolute inset-x-2 top-[17px] h-6"
            style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
          />
          <div className="flex h-full flex-col justify-center gap-1 text-center text-[9px]">
            <span className="pv-muted">华北区</span>
            <span className="font-semibold" style={{ color: 'var(--pv-primary)' }}>
              华东区
            </span>
            <span className="pv-muted">华南区</span>
          </div>
        </div>
      </div>
    </div>
  ),

  'modal-sheet': () => (
    <div
      className={`${phoneScreen} w-[206px]`}
      style={{ height: 146, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-45">{lines(3)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.3)' }} />
      <div
        className="absolute inset-x-0 bottom-0 p-2.5"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'var(--pv-radius-lg)',
          borderTopRightRadius: 'var(--pv-radius-lg)',
        }}
      >
        <div className="mx-auto h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-2 text-[9px] font-semibold">确认退出登录？</div>
        <p className="mt-0.5 text-[7.5px] pv-muted">退出后需重新验证手机号</p>
        <div className="mt-2 flex gap-1.5">
          <span className="pv-btn pv-btn--ghost flex-1" style={{ padding: '2px 0', fontSize: 8 }}>
            取消
          </span>
          <span className="pv-btn flex-1" style={{ padding: '2px 0', fontSize: 8 }}>
            退出
          </span>
        </div>
      </div>
    </div>
  ),

  'progress-ring': () => (
    <div className="flex items-center gap-3">
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full"
        style={{ background: 'conic-gradient(var(--pv-primary) 0 72%, var(--pv-surface-2) 72% 100%)' }}
      >
        <div className="flex h-11 w-11 flex-col items-center justify-center rounded-full" style={{ background: 'var(--pv-surface)' }}>
          <span className="font-mono text-[13px] font-semibold leading-none">72%</span>
          <span className="mt-0.5 text-[7px] pv-muted">已完成</span>
        </div>
      </div>
      <div className="space-y-1.5">
        {lines(3).map((node, i) => (
          <div key={i} className="w-[86px]">
            {node}
          </div>
        ))}
      </div>
    </div>
  ),

  'table-cardlist': () => (
    <div className="w-[206px] space-y-2">
      {[
        { name: 'DatePicker', meta: '表单组件 · Web' },
        { name: 'BottomTabBar', meta: '移动端 · iOS / Android' },
      ].map((row, i) => (
        <div
          key={row.name}
          className="p-2"
          style={{
            background: 'var(--pv-surface)',
            border: '1px solid var(--pv-line)',
            borderRadius: 'var(--pv-radius)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold">{row.name}</span>
            <span className="pv-chip" style={{ fontSize: 7 }}>
              {i === 0 ? '稳定' : '新增'}
            </span>
          </div>
          <div className="mt-1 flex justify-between text-[7.5px] pv-muted">
            <span>{row.meta}</span>
            <span>查看 ›</span>
          </div>
        </div>
      ))}
    </div>
  ),

  'toast-center': () => (
    <div
      className={`${phoneScreen} w-[200px]`}
      style={{ height: 146, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="space-y-1.5 p-2.5 opacity-70">{lines(4)}</div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="pv-demo-toast flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-medium"
          style={{
            background: 'var(--pv-fg)',
            color: 'var(--pv-surface)',
            borderRadius: 999,
            boxShadow: 'var(--pv-shadow-lg)',
          }}
        >
          <Check size={9} /> 已复制组件名
        </div>
      </div>
    </div>
  ),

  'pagination-infinite': () => (
    <div
      className="w-[196px] overflow-hidden"
      style={{ height: 138, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="pv-demo-endless space-y-1.5 p-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-primary)', opacity: 0.6 }} />
            <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        ))}
      </div>
      <div
        className="flex items-center justify-center gap-1.5 py-1.5"
        style={{ borderTop: '1px solid var(--pv-line)' }}
      >
        <span
          className="pv-spin h-2.5 w-2.5 rounded-full"
          style={{ border: '1.5px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
        />
        <span className="text-[7.5px] pv-muted">加载中…</span>
      </div>
    </div>
  ),

  'input-floating-label': () => (
    <div className="w-[206px] space-y-3">
      <div>
        <div className="mb-1 text-[8px]" style={{ color: 'var(--pv-primary)' }}>
          组件名称
        </div>
        <div className="pv-field pv-field--focus justify-between">
          <span style={{ color: 'var(--pv-fg)' }}>BottomTabBar</span>
          <X size={9} />
        </div>
      </div>
      <div>
        <div
          className="mb-1 text-[8px] transition"
          style={{ color: 'var(--pv-muted)' }}
        >
          备注
        </div>
        <div className="pv-field">选填</div>
      </div>
    </div>
  ),

  'tabbar-center-fab': () => {
    const tabs = [Home, Search, Bell, User]
    const labels = ['首页', '发现', '消息', '我的']
    const item = (i: number) => {
      const Icon = tabs[i]
      return (
        <div key={i} className="flex flex-col items-center gap-0.5">
          <Icon size={12} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
          <span className="text-[7px]" style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}>
            {labels[i]}
          </span>
        </div>
      )
    }
    return (
      <div className="w-[224px]">
        <div className="space-y-1.5 px-1 opacity-60">{lines(2)}</div>
        <div
          className="relative mt-2 flex items-end justify-around px-2 py-2"
          style={{
            background: 'var(--pv-surface)',
            border: '1px solid var(--pv-line)',
            borderRadius: 'var(--pv-radius)',
          }}
        >
          {item(0)}
          {item(1)}
          <span aria-hidden className="w-9 shrink-0" />
          {item(2)}
          {item(3)}
          <span
            className="absolute -top-3 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full"
            style={{
              background: 'var(--pv-primary)',
              boxShadow: 'var(--pv-shadow-lg)',
              border: '3px solid var(--pv-surface)',
            }}
          >
            <Plus size={14} style={{ color: 'var(--pv-on-primary)' }} />
          </span>
        </div>
        <p className="mt-1.5 text-center text-[8px] pv-muted">center action · raised 12px</p>
      </div>
    )
  },

  'navbar-search': () => (
    <div className="w-[216px] space-y-2">
      <div className="flex items-center gap-2">
        <ChevronLeft size={13} />
        <div
          className="flex flex-1 items-center gap-1.5 px-2 py-1.5"
          style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
        >
          <Search size={10} style={{ color: 'var(--pv-muted)' }} />
          <span className="text-[8px] pv-muted">搜索组件 / 变体</span>
        </div>
        <SlidersHorizontal size={11} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="space-y-1 px-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1.5">
            <Search size={8} style={{ color: 'var(--pv-muted)' }} />
            <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        ))}
      </div>
    </div>
  ),

  'navbar-tabs': () => (
    <div
      className="w-[208px] overflow-hidden"
      style={{ height: 152, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="flex items-center justify-between px-2 py-1.5">
        <ChevronLeft size={11} />
        <span className="text-[8.5px] font-semibold">组件社区</span>
        <MoreHorizontal size={11} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="flex gap-3 px-2 pb-1" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        {['推荐', '变体', '交互'].map((t, i) => (
          <span
            key={t}
            className="pb-1 text-[8px]"
            style={{
              color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              borderBottom: i === 0 ? '1.5px solid var(--pv-primary)' : '1.5px solid transparent',
              marginBottom: -1,
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="space-y-1.5 p-2">
        {lines(4)}
      </div>
    </div>
  ),

  'sheet-full': () => (
    <div
      className={`${phoneScreen} w-[196px]`}
      style={{ height: 158, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="space-y-1.5 p-2 opacity-40">{lines(3)}</div>
      <div
        className="absolute inset-x-0 bottom-0 top-2 flex flex-col p-2"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'var(--pv-radius-lg)',
          borderTopRightRadius: 'var(--pv-radius-lg)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        <div className="mx-auto h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[9px] font-semibold">编辑资料</span>
          <X size={9} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="mt-1.5 space-y-1.5">
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>昵称</div>
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>个人简介</div>
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>所在地</div>
        </div>
        <span className="pv-btn mt-auto w-full" style={{ padding: '3px 0', fontSize: 8.5 }}>
          保存
        </span>
      </div>
    </div>
  ),

  'card-media-overlay': () => (
    <div className="relative w-[200px] overflow-hidden" style={{ height: 122, borderRadius: 'var(--pv-radius)', border: '1px solid var(--pv-line)' }}>
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, var(--pv-primary), var(--pv-primary-soft))' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,.62) 0%, rgba(0,0,0,.1) 55%, transparent 100%)' }}
      />
      <div className="absolute inset-x-0 bottom-0 p-2.5">
        <span className="rounded bg-white/20 px-1 py-0.5 text-[7px] font-medium text-white backdrop-blur-sm">专题</span>
        <div className="mt-1 text-[11px] font-semibold text-white">{designStyles.length} 种气质，同一种组件</div>
        <div className="mt-0.5 text-[7.5px] text-white/80">12 个变体 · 3 分钟读完</div>
      </div>
    </div>
  ),

  'card-horizontal': () => (
    <div className="w-[222px]">
      <div className="mb-1.5 flex items-center justify-between px-1">
        <span className="text-[9px] font-semibold">推荐组件</span>
        <span className="flex items-center text-[7px] pv-muted">
          全部 <ChevronRight size={8} />
        </span>
      </div>
      <div className="overflow-hidden">
        <div className="pv-demo-hscroll flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-[86px] shrink-0 overflow-hidden"
              style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
            >
              <div className="h-10" style={{ background: i % 2 ? 'var(--pv-surface-2)' : 'var(--pv-primary-soft)' }} />
              <div className="space-y-1 p-1.5">
                <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
                <div className="h-1 w-[45%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1 rounded-full"
            style={{ width: i === 0 ? 12 : 4, background: i === 0 ? 'var(--pv-primary)' : 'var(--pv-line)' }}
          />
        ))}
      </div>
    </div>
  ),

  'input-otp': () => (
    <div className="space-y-3 text-center">
      <div className="text-[9px] pv-muted">验证码已发送至 138****4821</div>
      <div className="flex items-end justify-center gap-1.5">
        {[2, 0, 2, 6, 1, 1].map((digit, i) => (
          <span
            key={i}
            className="flex h-9 w-7 items-center justify-center font-mono text-[11px] font-semibold"
            style={{
              background: 'var(--pv-surface)',
              border: '1px solid ' + (i < 4 ? 'var(--pv-primary)' : 'var(--pv-line)'),
              borderRadius: 'var(--pv-radius-sm)',
              color: 'var(--pv-fg)',
            }}
          >
            {i < 4 ? digit : ''}
          </span>
        ))}
      </div>
      <div className="text-[8px]" style={{ color: 'var(--pv-primary)' }}>
        重新发送（58s）
      </div>
    </div>
  ),

  'datepicker-range': () => (
    <div className="w-[204px]">
      <div className="flex items-center gap-1">
        <div className="pv-field flex-1 justify-center" style={{ color: 'var(--pv-fg)' }}>
          11-01
        </div>
        <span className="text-[8px] pv-muted">→</span>
        <div className="pv-field pv-field--focus flex-1 justify-center">
          <span style={{ color: 'var(--pv-fg)' }}>11-30</span>
        </div>
      </div>
      <div className="pv-pop mt-1.5 p-2">
        <div className="mb-1 flex gap-1">
          {['近7天', '近30天', '本月'].map((q, i) => (
            <span key={q} className="pv-chip" style={{ opacity: i === 1 ? 1 : 0.6 }}>
              {q}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-0.5 text-center text-[7.5px]">
          {Array.from({ length: 21 }).map((_, i) => {
            const inRange = i >= 6 && i <= 14
            const edge = i === 6 || i === 14
            return (
              <span
                key={i}
                className="mx-auto flex h-4 w-4 items-center justify-center"
                style={{
                  background: edge ? 'var(--pv-primary)' : inRange ? 'var(--pv-primary-soft)' : 'transparent',
                  color: edge ? 'var(--pv-on-primary)' : 'var(--pv-fg)',
                  borderRadius: 'var(--pv-radius-sm)',
                }}
              >
                {i + 1}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  ),

  'progress-steps': () => (
    <div className="w-[210px] space-y-2">
      <div className="flex items-center justify-between text-[9px]">
        <span className="font-semibold">完善资料</span>
        <span className="pv-muted">2 / 3</span>
      </div>
      <div className="flex gap-1.5">
        {[1, 0.55, 0].map((fill, i) => (
          <div key={i} className="pv-track h-1.5 flex-1">
            <div className="h-full" style={{ width: `${fill * 100}%`, background: 'var(--pv-primary)' }} />
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[7.5px]">
        {['基础信息', '偏好设置', '完成'].map((step, i) => (
          <span key={step} style={{ color: i === 0 ? 'var(--pv-muted)' : i === 1 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}>
            {i === 0 ? '✓ ' : ''}
            {step}
          </span>
        ))}
      </div>
    </div>
  ),

  'toast-banner': () => (
    <div
      className={`${phoneScreen} w-[200px]`}
      style={{ height: 150, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="space-y-1.5 p-2.5 opacity-70">{lines(4)}</div>
      <div
        className="pv-demo-banner absolute inset-x-0 top-0 flex items-center gap-1.5 px-2 py-2"
        style={{ background: 'var(--pv-fg)', color: 'var(--pv-surface)' }}
      >
        <Info size={10} />
        <span className="flex-1 truncate text-[8px]">新版本已就绪</span>
        <span className="text-[7.5px] font-semibold">更新</span>
        <X size={8} />
      </div>
    </div>
  ),

  'modal-fullscreen': () => (
    <div
      className="flex w-[196px] flex-col overflow-hidden"
      style={{ height: 154, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)', boxShadow: 'var(--pv-shadow-lg)' }}
    >
      <div className="flex items-center justify-between px-2 py-1.5" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        <X size={10} style={{ color: 'var(--pv-muted)' }} />
        <span className="text-[8.5px] font-semibold">新建组件</span>
        <span className="text-[8px]" style={{ color: 'var(--pv-primary)' }}>
          完成
        </span>
      </div>
      <div className="flex-1 space-y-1.5 p-2">
        <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>组件名称</div>
        <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>所属分类</div>
        <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>使用场景</div>
        {lines(2)}
      </div>
      <div className="p-2">
        <span className="pv-btn w-full" style={{ padding: '3px 0', fontSize: 8 }}>
          保存并发布
        </span>
      </div>
    </div>
  ),

  'menu-rail': () => (
    <div className="flex w-[222px] items-stretch gap-2">
      <div
        className="pv-demo-rail shrink-0 overflow-hidden py-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        {[
          { icon: LayoutDashboard, label: '概览' },
          { icon: FileText, label: '组件库' },
          { icon: Settings, label: '设置' },
        ].map((item, i) => (
          <div key={item.label} className={`pv-nav-item mx-1 my-0.5 whitespace-nowrap ${i === 1 ? 'pv-nav-item--active' : ''}`}>
            <item.icon size={10} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      <div className="flex-1 space-y-1.5 py-1">
        <div className="h-2 w-[52%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  'menu-mega': () => (
    <div className="w-[226px]">
      <div className="flex items-center gap-3 px-2 pb-1 text-[8px]">
        <span className="font-semibold" style={{ color: 'var(--pv-primary)' }}>
          组件
        </span>
        <span className="pv-muted">变体</span>
        <span className="pv-muted">交互</span>
        <ChevronDown size={8} style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div className="pv-pop p-2">
        <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
          {[
            ['通用组件', 'Button / Icon'],
            ['表单组件', 'Input / Select'],
            ['数据展示', 'Table / Card'],
            ['导航组件', 'Menu / Tabs'],
          ].map(([title, desc]) => (
            <div key={title}>
              <div className="text-[8px] font-semibold">{title}</div>
              <div className="truncate text-[7px] pv-muted">{desc}</div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between border-t pt-1 text-[7px]" style={{ borderColor: 'var(--pv-line)' }}>
          <span className="pv-muted">共 {designVariants.length} 个变体</span>
          <span className="flex items-center gap-0.5" style={{ color: 'var(--pv-primary)' }}>
            查看全部 <ChevronRight size={7} />
          </span>
        </div>
      </div>
    </div>
  ),

  'button-split': () => (
    <div className="space-y-2">
      <div className="inline-flex overflow-hidden" style={{ borderRadius: 'var(--pv-radius)' }}>
        <span className="pv-btn" style={{ borderRadius: 0 }}>
          发布组件
        </span>
        <span
          className="flex w-7 items-center justify-center"
          style={{
            background: 'var(--pv-primary)',
            borderLeft: '1px solid rgba(255,255,255,.35)',
            color: 'var(--pv-on-primary)',
          }}
        >
          <ChevronDown size={10} />
        </span>
      </div>
      <div className="pv-pop w-[112px] p-1">
        {['发布并新建', '存为草稿', '定时发布'].map((item, i) => (
          <div
            key={item}
            className="px-1.5 py-1 text-[8.5px]"
            style={{ background: i === 0 ? 'var(--pv-primary-soft)' : undefined, borderRadius: 'var(--pv-radius-sm)' }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  ),

  'form-two-column': () => (
    <div className="pv-panel w-[228px] space-y-2 p-2.5">
      <div className="grid grid-cols-2 gap-1.5">
        {['组件名称', '中文名称'].map((label) => (
          <div key={label}>
            <div className="mb-0.5 text-[7.5px] pv-muted">{label}</div>
            <div className="pv-field" style={{ padding: '3px 5px', fontSize: 8 }}>
              DatePicker
            </div>
          </div>
        ))}
        {['所属分类', '适用平台'].map((label) => (
          <div key={label}>
            <div className="mb-0.5 text-[7.5px] pv-muted">{label}</div>
            <div className="pv-field justify-between" style={{ padding: '3px 5px', fontSize: 8 }}>
              表单组件 <ChevronDown size={7} />
            </div>
          </div>
        ))}
      </div>
      <div>
        <div className="mb-0.5 text-[7.5px] pv-muted">使用场景（整行）</div>
        <div className="pv-field" style={{ padding: '3px 5px', fontSize: 8 }}>
          日期区间筛选
        </div>
      </div>
    </div>
  ),

  'upload-drag': () => (
    <div className="w-[212px] space-y-2">
      <div
        className="border border-dashed px-3 py-3.5 text-center"
        style={{ borderColor: 'var(--pv-primary)', borderRadius: 'var(--pv-radius)', background: 'var(--pv-primary-soft)' }}
      >
        <UploadCloud size={16} className="mx-auto" style={{ color: 'var(--pv-primary)' }} />
        <div className="mt-1 text-[9px] font-medium" style={{ color: 'var(--pv-primary)' }}>
          拖拽文件到这里
        </div>
        <div className="text-[7.5px] pv-muted">支持 .fig / .sketch / .zip</div>
      </div>
      <div className="space-y-1">
        {[
          { name: 'component-spec.fig', size: '2.4 MB' },
          { name: 'variants.zip', size: '880 KB' },
        ].map((file) => (
          <div
            key={file.name}
            className="flex items-center gap-1.5 px-1.5 py-1"
            style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <FileText size={9} style={{ color: 'var(--pv-muted)' }} />
            <span className="flex-1 truncate text-[7.5px]">{file.name}</span>
            <span className="text-[7px] pv-muted">{file.size}</span>
            <X size={7} style={{ color: 'var(--pv-muted)' }} />
          </div>
        ))}
      </div>
    </div>
  ),

  'upload-avatar': () => (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <span
          className="flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-primary-soft)', border: '1px solid var(--pv-line)' }}
        >
          <User size={22} style={{ color: 'var(--pv-primary)' }} />
        </span>
        <span
          className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-primary)', border: '2px solid var(--pv-surface)' }}
        >
          <Camera size={10} style={{ color: 'var(--pv-on-primary)' }} />
        </span>
      </div>
      <div className="text-[8.5px] font-medium">更换头像</div>
      <div className="text-[7.5px] pv-muted">JPG / PNG，建议 400×400</div>
    </div>
  ),

  'drawer-bottom': () => (
    <div
      className="relative w-[206px] overflow-hidden"
      style={{ height: 152, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-50">{lines(3)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.24)' }} />
      <div
        className="absolute inset-x-0 bottom-0 p-2"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'var(--pv-radius-lg)',
          borderTopRightRadius: 'var(--pv-radius-lg)',
        }}
      >
        <div className="mx-auto h-1 w-7 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[9px] font-semibold">筛选</span>
          <X size={8} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="mt-1.5 space-y-1">
          <div className="text-[7px] pv-muted">平台</div>
          <div className="flex gap-1">
            {['Web', 'iOS', 'Android'].map((s, i) => (
              <span
                key={s}
                className="px-1.5 py-0.5 text-[7px]"
                style={{
                  border: '1px solid ' + (i === 0 ? 'var(--pv-primary)' : 'var(--pv-line)'),
                  color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)',
                  borderRadius: 'var(--pv-radius-sm)',
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-1.5 flex gap-1.5">
          <span className="pv-btn pv-btn--ghost flex-1" style={{ padding: '2px 0', fontSize: 8 }}>
            重置
          </span>
          <span className="pv-btn flex-1" style={{ padding: '2px 0', fontSize: 8 }}>
            查看 24 个结果
          </span>
        </div>
      </div>
    </div>
  ),

  'steps-vertical': () => (
    <div className="w-[196px]">
      {[
        { title: '提交申请', desc: '11-28 09:12', done: true },
        { title: '部门审批', desc: '张伟 · 处理中', done: false, active: true },
        { title: '财务复核', desc: '待处理', done: false },
      ].map((step, i, arr) => (
        <div key={step.title} className="flex gap-2">
          <div className="flex flex-col items-center">
            <span
              className="mt-0.5 flex h-4 w-4 items-center justify-center text-[7px] font-bold"
              style={{
                borderRadius: 999,
                background: step.done ? 'var(--pv-primary)' : step.active ? 'var(--pv-primary-soft)' : 'var(--pv-surface-2)',
                color: step.done ? 'var(--pv-on-primary)' : step.active ? 'var(--pv-primary)' : 'var(--pv-muted)',
                border: '1px solid ' + (step.done || step.active ? 'var(--pv-primary)' : 'var(--pv-line)'),
              }}
            >
              {step.done ? <Check size={7} /> : i + 1}
            </span>
            {i < arr.length - 1 && (
              <span className="my-0.5 w-px flex-1" style={{ background: step.done ? 'var(--pv-primary)' : 'var(--pv-line)' }} />
            )}
          </div>
          <div className="pb-3">
            <div className="text-[9px] font-medium" style={{ color: step.active ? 'var(--pv-primary)' : 'var(--pv-fg)' }}>
              {step.title}
            </div>
            <div className="text-[7.5px] pv-muted">{step.desc}</div>
          </div>
        </div>
      ))}
    </div>
  ),

  'dropdown-context': () => (
    <div className="relative w-[190px]">
      <div
        className="flex items-center gap-1.5 p-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        <FileText size={10} style={{ color: 'var(--pv-muted)' }} />
        <span className="text-[8.5px]">组件规范.fig</span>
      </div>
      <div className="pv-pop absolute left-9 top-9 w-[102px] p-1">
        {[
          { label: '打开', icon: FileText },
          { label: '复制链接', icon: Share2 },
          { label: '删除', icon: Trash2, danger: true },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-1.5 px-1.5 py-[3px] text-[8px]"
            style={{ color: item.danger ? 'var(--pv-danger, #dc2626)' : 'var(--pv-fg)' }}
          >
            <item.icon size={8} />
            {item.label}
            <span className="ml-auto text-[6.5px] pv-muted">{item.label === '复制链接' ? '⌘C' : ''}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  'noticebar-marquee': () => (
    <div className="w-[214px] space-y-2">
      <div
        className="flex items-center gap-1.5 overflow-hidden px-2 py-1.5"
        style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <Bell size={10} style={{ color: 'var(--pv-primary)' }} />
        <div className="relative flex-1 overflow-hidden">
          <div className="pv-demo-marquee flex w-max gap-6 whitespace-nowrap text-[8px]" style={{ color: 'var(--pv-primary)' }}>
            <span>双十二活动期间组件库全场可用 · 新增 22 个变体</span>
            <span>双十二活动期间组件库全场可用 · 新增 22 个变体</span>
          </div>
        </div>
        <X size={9} style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div className="space-y-1.5">{lines(3)}</div>
    </div>
  ),

  'searchbar-expanded': () => (
    <div
      className="w-[204px] overflow-hidden"
      style={{ height: 152, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="flex items-center gap-1.5 p-2">
        <div
          className="flex flex-1 items-center gap-1 px-2 py-1.5"
          style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
        >
          <Search size={9} style={{ color: 'var(--pv-muted)' }} />
          <span className="text-[8px]">胶囊</span>
          <span className="ml-0.5 h-2.5 w-px" style={{ background: 'var(--pv-primary)' }} />
        </div>
        <span className="text-[8px]" style={{ color: 'var(--pv-primary)' }}>
          取消
        </span>
      </div>
      <div className="px-2">
        <div className="text-[7px] pv-muted">搜索历史</div>
        <div className="mt-1 flex flex-wrap gap-1">
          {['底部标签栏', '滚动隐藏', 'OTP', '紧凑表格'].map((h) => (
            <span key={h} className="rounded-full px-1.5 py-0.5 text-[7.5px]" style={{ background: 'var(--pv-surface-2)' }}>
              {h}
            </span>
          ))}
        </div>
        <div className="mt-2 text-[7px] pv-muted">搜索建议</div>
        <div className="mt-0.5 space-y-1">
          {['BottomTabBar · 悬浮胶囊', 'Card · 横向滑动'].map((s) => (
            <div key={s} className="flex items-center gap-1 text-[8px]">
              <Search size={7} style={{ color: 'var(--pv-muted)' }} />
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'swipecell-double': () => (
    <div className="w-[210px] overflow-hidden" style={{ borderRadius: 'var(--pv-radius)', border: '1px solid var(--pv-line)' }}>
      <div className="relative h-10">
        <div className="absolute inset-y-0 right-0 flex">
          <div className="flex w-[52px] items-center justify-center" style={{ background: 'var(--pv-primary)' }}>
            <span className="text-[8px] font-semibold" style={{ color: 'var(--pv-on-primary)' }}>
              已读
            </span>
          </div>
          <div className="flex w-[52px] items-center justify-center gap-1" style={{ background: '#ef4444' }}>
            <Trash2 size={8} style={{ color: '#fff' }} />
            <span className="text-[8px] font-semibold" style={{ color: '#fff' }}>
              删除
            </span>
          </div>
        </div>
        <div
          className="absolute inset-y-0 left-0 right-[104px] flex items-center gap-1.5 px-2"
          style={{ background: 'var(--pv-surface)' }}
        >
          <Bell size={10} style={{ color: 'var(--pv-primary)' }} />
          <span className="text-[8.5px] font-medium">新变体已上线</span>
        </div>
      </div>
    </div>
  ),

  'fab-radial': () => (
    <div
      className="relative w-[170px] overflow-hidden"
      style={{ height: 142, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)', border: '1px solid var(--pv-line)' }}
    >
      <div className="space-y-1.5 p-2 opacity-60">{lines(3)}</div>
      <div className="absolute bottom-4 right-4">
        <div className="pv-demo-radial absolute bottom-2 right-2">
          {[
            { icon: FileText, right: 44, bottom: 2 },
            { icon: Share2, right: 34, bottom: 30 },
            { icon: User, right: 6, bottom: 48 },
          ].map((item, i) => (
            <span
              key={i}
              className="absolute flex h-6 w-6 items-center justify-center rounded-full"
              style={{
                right: item.right,
                bottom: item.bottom,
                background: 'var(--pv-surface)',
                border: '1px solid var(--pv-line)',
                boxShadow: 'var(--pv-shadow)',
              }}
            >
              <item.icon size={9} style={{ color: 'var(--pv-muted)' }} />
            </span>
          ))}
        </div>
        <span
          className="relative flex h-9 w-9 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-primary)', boxShadow: 'var(--pv-shadow-lg)' }}
        >
          <Plus size={15} style={{ color: 'var(--pv-on-primary)' }} />
        </span>
      </div>
    </div>
  ),

  'stepper-pill': () => (
    <div className="space-y-2.5 text-center">
      <div className="text-[9px] pv-muted">购买数量</div>
      <div
        className="mx-auto flex w-[104px] items-center justify-between px-1 py-1"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 999 }}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: 'var(--pv-surface-2)' }}>
          <Minus size={9} style={{ color: 'var(--pv-muted)' }} />
        </span>
        <span className="font-mono text-[11px] font-semibold">2</span>
        <span
          className="flex h-5 w-5 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-primary)' }}
        >
          <Plus size={9} style={{ color: 'var(--pv-on-primary)' }} />
        </span>
      </div>
      <div className="text-[7.5px] pv-muted">库存充足</div>
    </div>
  ),

  'segmented-indicator': () => (
    <div className="w-[204px]">
      <div className="relative flex p-1" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}>
        <span
          className="pv-demo-seg absolute inset-y-1 w-[calc(33.333%-3px)]"
          style={{ background: 'var(--pv-surface)', borderRadius: 'var(--pv-radius)', boxShadow: 'var(--pv-shadow)' }}
        />
        {['推荐', '关注', '附近'].map((item, i) => (
          <span
            key={item}
            className="relative z-10 flex-1 py-1 text-center text-[9px] font-medium"
            style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-2.5 space-y-1.5">{lines(3)}</div>
    </div>
  ),

  'tabs-icon': () => (
    <div className="w-[196px]">
      <div className="flex items-center justify-around" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        {[
          { icon: Home, label: '首页' },
          { icon: Search, label: '发现' },
          { icon: Bell, label: '消息' },
          { icon: User, label: '我的' },
        ].map((tab, i) => (
          <div key={tab.label} className="flex flex-col items-center gap-0.5 pb-1.5 pt-1">
            <tab.icon size={12} style={{ color: i === 1 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
            <span className="text-[7.5px]" style={{ color: i === 1 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}>
              {tab.label}
            </span>
            <span
              className="h-0.5 w-4 rounded-full"
              style={{ background: i === 1 ? 'var(--pv-primary)' : 'transparent' }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">{lines(3)}</div>
    </div>
  ),

  'tabs-boxed': () => (
    <div className="w-[204px]">
      <div className="flex gap-1 rounded-lg p-1" style={{ background: 'var(--pv-surface-2)' }}>
        {['全部', '组件', '变体'].map((label, i) => (
          <span
            key={label}
            className="flex-1 rounded-md py-1 text-center text-[8px]"
            style={{
              background: i === 1 ? 'var(--pv-surface)' : 'transparent',
              color: i === 1 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              fontWeight: i === 1 ? 700 : 400,
              border: i === 1 ? '1px solid var(--pv-line)' : '1px solid transparent',
            }}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">{lines(3)}</div>
    </div>
  ),

  'tabs-lift': () => (
    <div className="w-[204px]">
      <div className="flex items-end gap-1 pl-1">
        {['概览', '结构', '用法'].map((label, i) => (
          <span
            key={label}
            className="rounded-t-md px-2.5 pb-1 text-[8px]"
            style={{
              background: i === 1 ? 'var(--pv-surface)' : 'var(--pv-surface-2)',
              color: i === 1 ? 'var(--pv-fg)' : 'var(--pv-muted)',
              fontWeight: i === 1 ? 700 : 400,
              border: '1px solid var(--pv-line)',
              borderBottom: i === 1 ? '1px solid var(--pv-surface)' : '1px solid var(--pv-line)',
              paddingTop: i === 1 ? 5 : 2,
              marginBottom: i === 1 ? -1 : 0,
            }}
          >
            {label}
          </span>
        ))}
      </div>
      <div
        className="space-y-1.5 rounded-b-md rounded-tr-md p-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)' }}
      >
        {lines(3)}
      </div>
    </div>
  ),

  'modal-confirm': () => (
    <div
      className="pv-panel w-[196px] p-3 text-center"
      style={{ boxShadow: 'var(--pv-shadow-lg)' }}
    >
      <span
        className="mx-auto flex h-8 w-8 items-center justify-center rounded-full"
        style={{ background: 'rgba(220,38,38,.12)' }}
      >
        <Trash2 size={13} style={{ color: 'var(--pv-danger, #dc2626)' }} />
      </span>
      <div className="mt-2 text-[10px] font-semibold">删除这个变体？</div>
      <p className="mt-1 text-[8px] leading-3.5 pv-muted">删除后引用该变体的配方会失效，且无法恢复。</p>
      <div className="mt-2.5 flex gap-1.5">
        <span className="pv-btn pv-btn--ghost flex-1" style={{ padding: '3px 0', fontSize: 8.5 }}>
          取消
        </span>
        <span className="pv-btn flex-1" style={{ padding: '3px 0', fontSize: 8.5, background: 'var(--pv-danger, #dc2626)' }}>
          删除
        </span>
      </div>
    </div>
  ),

  'modal-popconfirm': () => (
    <div className="relative w-[218px]">
      <div className="flex items-center justify-between px-2 py-1.5" style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
        <span className="flex items-center gap-1.5 text-[8px]">
          <span className="h-4 w-4" style={{ background: 'var(--pv-primary-soft)', borderRadius: 3 }} />
          <span>{m('组件卡片', 'Component card')}</span>
        </span>
        <span className="pv-btn pv-btn--ghost" style={{ padding: '2px 6px', fontSize: 7.5 }}>
          {m('删除', 'Delete')}
        </span>
      </div>
      <div
        className="relative ml-auto mt-2 w-[194px] p-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)', boxShadow: 'var(--pv-shadow-lg)' }}
      >
        <span
          className="absolute -top-1 right-8 h-2 w-2 rotate-45"
          style={{ background: 'var(--pv-surface)', borderLeft: '1px solid var(--pv-line)', borderTop: '1px solid var(--pv-line)' }}
        />
        <div className="text-[8.5px] font-semibold">{m('删除这个组件？', 'Delete this component?')}</div>
        <p className="mt-1 text-[7px] leading-3 pv-muted">{m('仅从当前配方移除，不影响组件库。', 'Removes it from this recipe only.')}</p>
        <div className="mt-2 flex justify-end gap-1.5">
          <span className="pv-btn pv-btn--ghost" style={{ padding: '2px 7px', fontSize: 7.5 }}>
            {m('取消', 'Cancel')}
          </span>
          <span className="pv-btn" style={{ padding: '2px 7px', fontSize: 7.5, background: 'var(--pv-danger, #dc2626)' }}>
            {m('删除', 'Delete')}
          </span>
        </div>
      </div>
    </div>
  ),

  'pagination-load-more': () => (
    <div className="w-[196px]">
      <div className="space-y-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 px-2 py-1.5"
            style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <div className="h-4 w-4" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
            <div className="h-1.5 flex-1 rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        ))}
      </div>
      <button
        className="pv-btn pv-btn--ghost mt-2 w-full"
        style={{ padding: '4px 0', fontSize: 8.5 }}
      >
        加载更多 · 剩余 46 个
      </button>
      <div className="mt-1 text-center text-[7px] pv-muted">已展示 12 / 54</div>
    </div>
  ),

  'drawer-push': () => (
    <div
      className="relative w-[224px] overflow-hidden"
      style={{ height: 146, background: 'var(--pv-surface-2)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="absolute inset-y-0 left-0 z-10 w-[86px] p-2" style={{ background: 'var(--pv-surface)', boxShadow: 'var(--pv-shadow-lg)' }}>
        <div className="mb-2 flex items-center justify-between text-[8px] font-semibold">
          组件库 <X size={8} />
        </div>
        {['全部组件', '我的收藏', '最近浏览'].map((item, i) => (
          <div key={item} className={`pv-nav-item mx-0 my-0.5 text-[7.5px] ${i === 0 ? 'pv-nav-item--active' : ''}`}>
            <LayoutDashboard size={8} /> {item}
          </div>
        ))}
      </div>
      <div className="absolute inset-y-0 left-[86px] right-0 p-2" style={{ background: 'var(--pv-surface)' }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-semibold">全部组件</span>
          <Search size={8} />
        </div>
        {['Button', 'DatePicker', 'Modal'].map((name) => (
          <div key={name} className="mb-1.5 flex items-center gap-1.5 p-1.5" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
            <span className="h-5 w-5" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
            <span className="text-[7.5px]">{name}</span>
          </div>
        ))}
        <p className="mt-1 text-[6.5px] pv-muted">主页面右移 · 点击遮罩关闭</p>
      </div>
    </div>
  ),

  'skeleton-content-match': () => (
    <div className="w-[218px] space-y-2">
      <div className="pv-panel p-2.5">
        <div className="flex gap-2">
          <div className="pv-skel pv-pulse h-10 w-10 shrink-0" />
          <div className="flex-1 space-y-1.5 pt-0.5">
            <div className="pv-skel pv-pulse h-2.5 w-[58%]" />
            <div className="pv-skel pv-pulse h-1.5 w-[82%]" />
            <div className="pv-skel pv-pulse h-1.5 w-[36%]" />
          </div>
        </div>
        <div className="pv-skel pv-pulse mt-2.5 h-12 w-full" />
        <div className="mt-2 flex items-center justify-between">
          <div className="flex gap-1">
            <div className="pv-skel pv-pulse h-4 w-10" />
            <div className="pv-skel pv-pulse h-4 w-10" />
          </div>
          <div className="pv-skel pv-pulse h-5 w-14" />
        </div>
      </div>
      <div className="flex items-center justify-between px-0.5 text-[6.5px] pv-muted">
        <span>骨架与真实卡片共用布局尺寸</span>
        <span>加载后原位替换</span>
      </div>
    </div>
  ),

  'empty-recovery-action': () => (
    <div
      className="pv-panel flex w-[218px] flex-col items-center px-4 py-4 text-center"
      style={{ boxShadow: 'var(--pv-shadow)' }}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: 'var(--pv-primary-soft)' }}>
        <Search size={18} style={{ color: 'var(--pv-primary)' }} />
      </span>
      <div className="mt-2 text-[10px] font-semibold">没有找到匹配的组件</div>
      <p className="mt-1 text-[7.5px] leading-3.5 pv-muted">当前筛选「表单 + Web」没有结果，清除筛选后可查看全部组件。</p>
      <span className="pv-btn mt-2.5" style={{ padding: '4px 12px', fontSize: 8 }}>
        清除筛选
      </span>
      <div className="mt-1.5 flex items-center gap-1 text-[7px] pv-link">
        <SlidersHorizontal size={8} /> 调整筛选条件
      </div>
    </div>
  ),

  'tabbar-rail': () => (
    <div
      className="flex w-[226px] overflow-hidden"
      style={{ height: 150, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="flex w-[54px] shrink-0 flex-col items-center gap-1 py-2" style={{ borderRight: '1px solid var(--pv-line)', background: 'var(--pv-surface-2)' }}>
        <span className="mb-1 flex h-5 w-5 items-center justify-center rounded-full text-[7px] font-bold" style={{ background: 'var(--pv-primary)', color: 'var(--pv-on-primary)' }}>
          U
        </span>
        {[
          { icon: Home, active: true, label: m('首页', 'Home') },
          { icon: Search, active: false, label: m('发现', 'Discover') },
          { icon: Bell, active: false, label: m('消息', 'Inbox') },
          { icon: User, active: false, label: m('我的', 'Me') },
        ].map((item, index) => (
          <span
            key={index}
            className="flex h-8 w-11 flex-col items-center justify-center gap-0.5"
            style={{
              background: item.active ? 'var(--pv-primary-soft)' : 'transparent',
              color: item.active ? 'var(--pv-primary)' : 'var(--pv-muted)',
              borderRadius: 999,
            }}
          >
            <item.icon size={11} />
            <span className="text-[5.5px]">{item.label}</span>
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1 p-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-semibold">{m('组件概览', 'Overview')}</span>
          <MoreHorizontal size={9} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-10 p-1.5" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }}>
              <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-line)' }} />
              <div className="mt-1 h-1 w-[45%] rounded" style={{ background: 'var(--pv-line)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'card-bento': () => (
    <div className="grid w-[226px] grid-cols-2 gap-1.5">
      <div className="col-span-2 p-2" style={{ background: 'linear-gradient(135deg, var(--pv-primary), var(--pv-primary-soft))', borderRadius: 'var(--pv-radius)', minHeight: 56 }}>
        <div className="text-[7px] font-medium" style={{ color: 'var(--pv-on-primary)', opacity: 0.8 }}>
          {m('本月总览', 'This month')}
        </div>
        <div className="mt-0.5 text-[16px] font-bold leading-none" style={{ color: 'var(--pv-on-primary)' }}>
          2,846
        </div>
        <div className="mt-1 flex items-center gap-1 text-[6.5px]" style={{ color: 'var(--pv-on-primary)', opacity: 0.8 }}>
          <TrendingUp size={7} /> {m('较上月 +18.2%', '+18.2% MoM')}
        </div>
      </div>
      {[
        { title: m('待处理', 'Open'), value: '12', icon: ListChecks },
        { title: m('已完成', 'Done'), value: '86%', icon: Check },
        { title: m('新组件', 'New'), value: '7', icon: LayoutGrid },
        { title: m('风格', 'Styles'), value: '17', icon: SlidersHorizontal },
      ].map((item) => (
        <div key={item.title} className="p-1.5" style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
          <item.icon size={9} style={{ color: 'var(--pv-primary)' }} />
          <div className="mt-1 text-[11px] font-semibold leading-none">{item.value}</div>
          <div className="mt-0.5 text-[6.5px] pv-muted">{item.title}</div>
        </div>
      ))}
    </div>
  ),

  'card-stat': () => (
    <div className="pv-panel w-[214px] p-2.5" style={{ boxShadow: 'var(--pv-shadow)' }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[7.5px] pv-muted">{m('本月成交额', 'Revenue this month')}</div>
          <div className="mt-0.5 font-mono text-[22px] font-semibold leading-none" style={{ letterSpacing: '-0.03em' }}>
            ¥128.4k
          </div>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: 'var(--pv-primary-soft)' }}>
          <TrendingUp size={11} style={{ color: 'var(--pv-primary)' }} />
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-1 text-[8px]" style={{ color: 'var(--pv-success, #16a34a)' }}>
        <span>▲ 12.8%</span>
        <span className="pv-muted">{m('较上月', 'vs last month')}</span>
      </div>
      <div className="mt-2 flex h-8 items-end gap-1">
        {[34, 52, 44, 66, 58, 84, 72, 92].map((height, index) => (
          <span
            key={index}
            className="flex-1"
            style={{
              height: `${height}%`,
              background: index > 5 ? 'var(--pv-primary)' : 'var(--pv-primary-soft)',
              borderRadius: '2px 2px 0 0',
            }}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[6px] pv-muted">
        <span>11-25</span>
        <span>12-02</span>
      </div>
    </div>
  ),

  'select-sheet': () => (
    <div
      className="relative w-[204px] overflow-hidden"
      style={{ height: 152, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="space-y-1.5 p-2 opacity-50">
        <div className="h-2 w-[42%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[78%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.22)' }} />
      <div className="absolute inset-x-0 bottom-0 p-2" style={{ background: 'var(--pv-surface)', borderTopLeftRadius: 'var(--pv-radius-lg)', borderTopRightRadius: 'var(--pv-radius-lg)' }}>
        <div className="mx-auto mb-1.5 h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold">{m('选择部门', 'Choose a team')}</span>
          <span className="text-[7.5px] font-semibold" style={{ color: 'var(--pv-primary)' }}>{m('完成', 'Done')}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-1 px-1.5 py-1" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }}>
          <Search size={8} style={{ color: 'var(--pv-muted)' }} />
          <span className="text-[7px] pv-muted">{m('搜索部门', 'Search teams')}</span>
        </div>
        <div className="mt-1">
          {[m('产品设计部', 'Product Design'), m('研发中心', 'Engineering'), m('市场部', 'Marketing')].map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between px-1.5 py-1 text-[7.5px]"
              style={{
                background: index === 0 ? 'var(--pv-primary-soft)' : undefined,
                color: index === 0 ? 'var(--pv-primary)' : 'var(--pv-fg)',
                borderRadius: 'var(--pv-radius-sm)',
              }}
            >
              {item}
              {index === 0 && <Check size={8} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'message-action': () => (
    <div className="w-[218px] space-y-2">
      <div className="overflow-hidden" style={{ background: 'var(--pv-fg)', borderRadius: 'var(--pv-radius)' }}>
        <div className="flex items-center gap-2 px-2.5 py-2">
          <Trash2 size={10} style={{ color: 'rgba(255,255,255,.72)' }} />
          <span className="flex-1 text-[8px] text-white">{m('已移出 3 个组件', '3 components removed')}</span>
          <span className="flex items-center gap-1 text-[8px] font-semibold" style={{ color: 'var(--pv-primary-soft)' }}>
            <Undo2 size={8} /> {m('撤销', 'Undo')}
          </span>
        </div>
        <div className="h-0.5 w-full" style={{ background: 'rgba(255,255,255,.18)' }}>
          <div className="h-full w-[62%]" style={{ background: 'var(--pv-primary-soft)' }} />
        </div>
      </div>
      <div className="text-center text-[7px] pv-muted">{m('悬停暂停倒计时 · 点击动作立即执行', 'Hover pauses · the action runs immediately')}</div>
    </div>
  ),

  'list-settings': () => (
    <div className="w-[218px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      <div className="px-2 py-1 text-[6.5px] font-semibold uppercase pv-muted" style={{ background: 'var(--pv-surface-2)' }}>
        {m('通用', 'General')}
      </div>
      {[
        { label: m('消息通知', 'Notifications'), value: 'switch', on: true },
        { label: m('语言', 'Language'), value: m('简体中文', 'English'), chevron: true },
        { label: m('缓存', 'Cache'), value: '24.8 MB', chevron: true },
      ].map((row, index) => (
        <div key={row.label} className="flex items-center gap-2 px-2 py-1.5 text-[7.5px]" style={{ borderTop: index === 0 ? 'none' : '1px solid var(--pv-line)' }}>
          <span className="flex-1">{row.label}</span>
          {row.value === 'switch' ? (
            <span className="relative h-3.5 w-6 rounded-full" style={{ background: row.on ? 'var(--pv-primary)' : 'var(--pv-line)' }}>
              <span className="absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white" style={{ right: row.on ? 2 : undefined, left: row.on ? undefined : 2 }} />
            </span>
          ) : (
            <>
              <span className="text-[7px] pv-muted">{row.value}</span>
              <ChevronRight size={8} style={{ color: 'var(--pv-muted)' }} />
            </>
          )}
        </div>
      ))}
      <div className="px-2 py-1 text-[6.5px] font-semibold uppercase" style={{ background: 'var(--pv-surface-2)', color: 'var(--pv-danger, #dc2626)', borderTop: '1px solid var(--pv-line)' }}>
        {m('危险操作', 'Danger zone')}
      </div>
      <div className="px-2 py-1.5 text-center text-[7.5px] font-medium" style={{ color: 'var(--pv-danger, #dc2626)' }}>
        {m('退出登录', 'Sign out')}
      </div>
    </div>
  ),
}
