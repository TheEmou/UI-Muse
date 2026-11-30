import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Home,
  Info,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  User,
  X,
} from 'lucide-react'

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

  'tabbar-auto-hide': () => (
    <div
      className={`${phoneScreen} w-[202px]`}
      style={{
        height: 152,
        background: 'var(--pv-surface)',
        border: '1px solid var(--pv-line)',
        borderRadius: 'var(--pv-radius-lg)',
      }}
    >
      <div className="pv-demo-scroll space-y-2 p-2.5">
        <div className="flex items-center justify-between">
          <div className="h-2 w-16 rounded" style={{ background: 'var(--pv-surface-2)' }} />
          <span className="text-[7px] pv-muted">DOWN ↓</span>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex gap-1.5 p-1.5"
            style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <div className="h-7 w-7 shrink-0" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
            <div className="flex-1 space-y-1 pt-0.5">{lines(2)}</div>
          </div>
        ))}
      </div>
      <div
        className="pv-demo-tab-hide absolute inset-x-3 bottom-2 flex items-center justify-around px-3 py-2"
        style={{
          borderRadius: 999,
          background: 'var(--pv-surface)',
          border: '1px solid var(--pv-line)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        {[Home, Search, Bell, User].map((Icon, i) => (
          <Icon key={i} size={11} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
        ))}
      </div>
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

  'navbar-immersive': () => (
    <div
      className="relative w-[212px] overflow-hidden"
      style={{ height: 148, borderRadius: 'var(--pv-radius-lg)', border: '1px solid var(--pv-line)' }}
    >
      <div
        className="h-[74px]"
        style={{ background: 'linear-gradient(135deg, var(--pv-primary), var(--pv-primary-soft))' }}
      />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-2 py-1.5">
        <ChevronLeft size={12} style={{ color: '#fff' }} />
        <span className="text-[9px] font-semibold" style={{ color: '#fff' }}>
          城市漫游
        </span>
        <Share2 size={11} style={{ color: '#fff' }} />
      </div>
      <div className="space-y-1.5 p-2.5" style={{ background: 'var(--pv-surface)' }}>
        {lines(3)}
      </div>
      <p className="absolute bottom-1.5 right-2 text-[7px]" style={{ color: 'var(--pv-muted)' }}>
        ambient · transparent → solid
      </p>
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

  'card-expandable': () => (
    <div
      className="pv-demo-expand w-[206px]"
      style={{
        background: 'var(--pv-surface)',
        border: '1px solid var(--pv-line)',
        borderRadius: 'var(--pv-radius)',
        boxShadow: 'var(--pv-shadow)',
      }}
    >
      <div className="flex items-center justify-between p-2">
        <span className="text-[9.5px] font-semibold">底部标签栏 · 变体</span>
        <ChevronDown size={11} style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div className="space-y-1.5 px-2">
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[82%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[64%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="flex gap-1 pt-0.5">
          <span className="pv-chip">悬浮</span>
          <span className="pv-chip">滚动隐藏</span>
        </div>
      </div>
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

  'switch-labeled': () => (
    <div className="w-[196px] space-y-2.5">
      {[
        { label: '消息推送', on: true },
        { label: '自动播放', on: false },
      ].map((row) => (
        <div key={row.label} className="flex items-center justify-between text-[10px]">
          <span>{row.label}</span>
          <span
            className="flex h-5 w-10 items-center px-0.5 text-[7px] font-semibold"
            style={{
              borderRadius: 999,
              background: row.on ? 'var(--pv-primary)' : 'var(--pv-surface-2)',
              color: row.on ? 'var(--pv-on-primary)' : 'var(--pv-muted)',
              justifyContent: row.on ? 'flex-end' : 'flex-start',
            }}
          >
            {row.on ? <span className="mr-1">开</span> : <span className="ml-1">关</span>}
            <span
              className="h-4 w-4"
              style={{
                borderRadius: 999,
                background: row.on ? 'var(--pv-on-primary)' : 'var(--pv-muted)',
              }}
            />
          </span>
        </div>
      ))}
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

  'tabbar-center-fab': () => (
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
        {[Home, Search, Bell, User].map((Icon, i) => (
          <div key={i} className={`flex flex-col items-center gap-0.5 ${i === 2 ? 'mr-7' : ''}`}>
            <Icon size={12} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
            <span className="text-[7px]" style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}>
              {['首页', '发现', '消息', '我的'][i]}
            </span>
          </div>
        ))}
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
  ),

  'tabbar-icon-only': () => (
    <div className="w-[214px] space-y-2">
      <div className="space-y-1.5 px-1 opacity-50">{lines(2)}</div>
      <div
        className="flex items-center justify-around px-2 py-2.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        {[Home, Search, Bell, Heart, User].map((Icon, i) => (
          <span key={i} className="flex flex-col items-center gap-1">
            <Icon
              size={13}
              style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}
              fill={i === 0 ? 'var(--pv-primary-soft)' : 'none'}
            />
            <span
              className="h-1 w-1 rounded-full"
              style={{ background: i === 0 ? 'var(--pv-primary)' : 'transparent' }}
            />
          </span>
        ))}
      </div>
    </div>
  ),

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

  'actionsheet-single': () => (
    <div
      className={`${phoneScreen} w-[212px]`}
      style={{ height: 152, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-45">{lines(2)}</div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.3)' }} />
      <div className="absolute inset-x-2 bottom-2 space-y-1.5">
        <div className="pv-pop overflow-hidden">
          <div className="px-2 py-1 text-center text-[7.5px]" style={{ color: 'var(--pv-muted)' }}>
            排序方式
          </div>
          {['按最近更新', '按名称 A→Z', '按分类聚合'].map((label, i) => (
            <div
              key={label}
              className="flex items-center justify-between px-2 py-1.5 text-[8.5px]"
              style={{ borderTop: '1px solid var(--pv-line)' }}
            >
              <span style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-fg)' }}>{label}</span>
              {i === 0 && <Check size={9} style={{ color: 'var(--pv-primary)' }} />}
            </div>
          ))}
        </div>
        <div className="pv-pop py-1.5 text-center text-[8.5px] font-semibold">取消</div>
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

  'list-grouped': () => (
    <div
      className="w-[200px] overflow-hidden"
      style={{ height: 154, background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="flex items-center justify-between px-2 py-1" style={{ background: 'var(--pv-surface-2)' }}>
        <span className="text-[8px] font-semibold">A</span>
        <span className="text-[7px] pv-muted">3</span>
      </div>
      {['ActionSheet', 'Avatar', 'Anchor'].map((n) => (
        <div key={n} className="flex items-center gap-1.5 px-2 py-1" style={{ borderBottom: '1px solid var(--pv-line)' }}>
          <div className="pv-avatar h-4 w-4 text-[6px]">A</div>
          <span className="text-[8px]">{n}</span>
        </div>
      ))}
      <div className="flex items-center justify-between px-2 py-1" style={{ background: 'var(--pv-surface-2)' }}>
        <span className="text-[8px] font-semibold">B</span>
        <span className="text-[7px] pv-muted">2</span>
      </div>
      {['Badge', 'BottomTabBar'].map((n) => (
        <div key={n} className="flex items-center gap-1.5 px-2 py-1" style={{ borderBottom: '1px solid var(--pv-line)' }}>
          <div className="pv-avatar h-4 w-4 text-[6px]">B</div>
          <span className="text-[8px]">{n}</span>
        </div>
      ))}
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
        <div className="mt-1 text-[11px] font-semibold text-white">八种气质，同一种组件</div>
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

  'select-multi-tags': () => (
    <div className="w-[212px]">
      <div
        className="flex flex-wrap items-center gap-1 p-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-primary)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        {['表单', '导航'].map((tag) => (
          <span key={tag} className="pv-chip gap-1">
            {tag} <X size={7} />
          </span>
        ))}
        <span className="text-[8px] pv-muted">继续选择…</span>
      </div>
      <div className="pv-pop mt-1.5 space-y-0.5 p-1">
        {[
          { label: '数据展示', checked: true },
          { label: '反馈', checked: false },
          { label: '移动端', checked: false },
        ].map((option) => (
          <div key={option.label} className="flex items-center gap-1.5 px-1.5 py-1 text-[8.5px]">
            <span
              className="flex h-3 w-3 items-center justify-center"
              style={{
                border: '1px solid ' + (option.checked ? 'var(--pv-primary)' : 'var(--pv-line)'),
                background: option.checked ? 'var(--pv-primary)' : 'transparent',
                borderRadius: 'var(--pv-radius-sm)',
              }}
            >
              {option.checked && <Check size={8} style={{ color: 'var(--pv-on-primary)' }} />}
            </span>
            {option.label}
          </div>
        ))}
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

  'table-expandable': () => (
    <div className="pv-surface-box w-[228px] overflow-hidden">
      <div className="flex items-center gap-1.5 px-2 py-1.5 text-[8px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
        <span className="w-2" />
        <span className="flex-1">组件</span>
        <span className="w-9">端</span>
        <span className="w-8 text-right">变体</span>
      </div>
      <div className="flex items-center gap-1.5 px-2 py-1.5 text-[8px]" style={{ borderTop: '1px solid var(--pv-line)' }}>
        <ChevronDown size={9} style={{ color: 'var(--pv-primary)' }} />
        <span className="flex-1 font-medium">BottomTabBar</span>
        <span className="w-9 pv-muted">App</span>
        <span className="w-8 text-right">5</span>
      </div>
      <div className="space-y-1 px-4 py-1.5" style={{ background: 'var(--pv-surface-2)' }}>
        {['悬浮胶囊', '滚动隐藏', '中心凸起'].map((n) => (
          <div key={n} className="flex items-center gap-1.5 text-[7.5px] pv-muted">
            <span className="h-1 w-1 rounded-full" style={{ background: 'var(--pv-primary)' }} />
            {n}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 px-2 py-1.5 text-[8px]" style={{ borderTop: '1px solid var(--pv-line)' }}>
        <ChevronRight size={9} style={{ color: 'var(--pv-muted)' }} />
        <span className="flex-1 font-medium">Table</span>
        <span className="w-9 pv-muted">Web</span>
        <span className="w-8 text-right">4</span>
      </div>
    </div>
  ),

  'tabs-scrollable': () => (
    <div className="w-[220px]">
      <div className="relative overflow-hidden">
        <div className="flex gap-3 pb-1">
          {['全部', '通用', '布局', '表单', '数据', '导航'].map((t, i) => (
            <span
              key={t}
              className="shrink-0 pb-1 text-[9px]"
              style={{
                color: i === 2 ? 'var(--pv-primary)' : 'var(--pv-muted)',
                fontWeight: i === 2 ? 700 : 400,
                borderBottom: i === 2 ? '1.5px solid var(--pv-primary)' : '1.5px solid transparent',
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-6"
          style={{ background: 'linear-gradient(to right, transparent, var(--pv-surface))' }}
        />
      </div>
      <div className="mt-2 space-y-1.5">
        {lines(3)}
      </div>
      <div className="mt-1.5 flex items-center gap-1 text-[7px] pv-muted">
        <ChevronLeft size={8} /> 左右滑动 <ChevronRight size={8} />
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
}
