import {
  ArrowDown,
  Bell,
  ChevronLeft,
  Check,
  Download,
  Home,
  Link2,
  Minus,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  SlidersHorizontal,
  Trash2,
  User,
  X,
} from 'lucide-react'

/** 移动端专属组件的示意预览 */
export const mobilePreviews: Record<string, () => JSX.Element> = {
  bottomtabbar: () => (
    <div className="w-[226px]">
      <div
        className="relative h-[104px] overflow-hidden"
        style={{
          background: 'var(--pv-surface-2)',
          border: '1px solid var(--pv-line)',
          borderRadius: 'var(--pv-radius)',
        }}
      >
        <div className="space-y-1.5 p-2 opacity-70">
          <div className="h-2 w-[46%] rounded" style={{ background: 'var(--pv-line)' }} />
          <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-line)' }} />
          <div className="h-1.5 w-[72%] rounded" style={{ background: 'var(--pv-line)' }} />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 flex items-end justify-around px-2 pb-1 pt-1.5"
          style={{ background: 'var(--pv-surface)', borderTop: '1px solid var(--pv-line)' }}
        >
          {[
            { icon: Home, label: '首页' },
            { icon: Search, label: '发现' },
            { icon: Bell, label: '消息' },
            { icon: User, label: '我的' },
          ].map((tab, i) => (
            <div key={tab.label} className="flex flex-col items-center gap-0.5">
              <div className="relative">
                <tab.icon size={14} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
                {i === 2 && (
                  <span
                    className="absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full"
                    style={{ background: '#ef4444', border: '1px solid var(--pv-surface)' }}
                  />
                )}
              </div>
              <span
                className="text-[7px]"
                style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)', fontWeight: i === 0 ? 700 : 400 }}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  navbar: () => (
    <div className="w-[226px]">
      <div
        className="flex items-center justify-between px-2 py-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        <ChevronLeft size={14} style={{ color: 'var(--pv-fg)' }} />
        <span className="text-[10px] font-semibold">组件详情</span>
        <MoreHorizontal size={14} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="mt-2 space-y-1.5 px-1">
        <div className="h-2 w-[52%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[78%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  segmented: () => (
    <div className="w-[210px]">
      <div
        className="flex gap-1 p-1"
        style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
      >
        {['推荐', '关注', '附近'].map((item, i) => (
          <span
            key={item}
            className="flex-1 py-1 text-center text-[9px] font-medium"
            style={{
              background: i === 0 ? 'var(--pv-surface)' : 'transparent',
              color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              borderRadius: 'var(--pv-radius)',
              boxShadow: i === 0 ? 'var(--pv-shadow)' : undefined,
            }}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-2.5 space-y-1.5">
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  actionsheet: () => (
    <div
      className="relative w-[220px] overflow-hidden"
      style={{ height: 126, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-50">
        <div className="h-2 w-[40%] rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,.32)' }} />
      <div className="absolute inset-x-2 bottom-2 space-y-1.5">
        <div className="pv-pop overflow-hidden">
          <div
            className="px-2 py-1 text-center text-[8px]"
            style={{ borderBottom: '1px solid var(--pv-line)', color: 'var(--pv-muted)' }}
          >
            选择操作
          </div>
          {[
            { label: '保存到相册', icon: Download },
            { label: '分享给好友', icon: Share2 },
            { label: '复制链接', icon: Link2 },
          ].map((row, i) => (
            <div
              key={row.label}
              className="flex items-center gap-2 px-2 py-1.5 text-[9px]"
              style={{ borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)' }}
            >
              <row.icon size={10} style={{ color: 'var(--pv-muted)' }} />
              {row.label}
            </div>
          ))}
        </div>
        <div className="pv-pop py-1.5 text-center text-[9px] font-semibold">取消</div>
      </div>
    </div>
  ),

  bottomsheet: () => (
    <div
      className="relative w-[220px] overflow-hidden"
      style={{ height: 132, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2 opacity-50">
        <div className="h-2 w-[35%] rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-[65%] rounded" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[86px] px-2 pt-1.5"
        style={{
          background: 'var(--pv-surface)',
          borderTopLeftRadius: 'calc(var(--pv-radius-lg) + 4px)',
          borderTopRightRadius: 'calc(var(--pv-radius-lg) + 4px)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        <div className="mx-auto h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[9px] font-semibold">选择规格</span>
          <X size={9} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="mt-1.5 flex gap-1">
          {['S', 'M', 'L'].map((s, i) => (
            <span
              key={s}
              className="px-2 py-0.5 text-[8px]"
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
        <span className="pv-btn mt-1.5 w-full" style={{ padding: '2px 0', fontSize: 8 }}>
          加入购物车
        </span>
      </div>
    </div>
  ),

  fab: () => (
    <div
      className="relative w-[180px] overflow-hidden"
      style={{
        height: 132,
        background: 'var(--pv-surface-2)',
        borderRadius: 'var(--pv-radius)',
        border: '1px solid var(--pv-line)',
      }}
    >
      <div className="space-y-1.5 p-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="pv-surface-box p-1.5">
            <div className="h-1.5 w-[60%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-3 right-3 flex flex-col items-center gap-1.5">
        {[SlidersHorizontal, Share2].map((Icon, i) => (
          <span
            key={i}
            className="flex h-6 w-6 items-center justify-center rounded-full"
            style={{
              background: 'var(--pv-surface)',
              border: '1px solid var(--pv-line)',
              boxShadow: 'var(--pv-shadow)',
            }}
          >
            <Icon size={10} style={{ color: 'var(--pv-muted)' }} />
          </span>
        ))}
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-primary)', boxShadow: 'var(--pv-shadow-lg)' }}
        >
          <Plus size={16} style={{ color: 'var(--pv-on-primary)' }} />
        </span>
      </div>
    </div>
  ),

  pullrefresh: () => (
    <div className="w-[200px]">
      <div className="flex flex-col items-center gap-1 pb-1.5">
        <span
          className="flex h-4 w-4 items-center justify-center rounded-full"
          style={{ border: '1px solid var(--pv-line)' }}
        >
          <ArrowDown size={8} style={{ color: 'var(--pv-primary)' }} />
        </span>
        <span className="text-[7.5px]" style={{ color: 'var(--pv-primary)' }}>
          松开刷新
        </span>
      </div>
      <div className="space-y-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-1.5 py-1.5"
            style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <div className="h-4 w-4 rounded" style={{ background: 'var(--pv-primary-soft)' }} />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
              <div className="h-1 w-[40%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  swipecell: () => (
    <div className="w-[214px]">
      <div className="overflow-hidden" style={{ borderRadius: 'var(--pv-radius-sm)', border: '1px solid var(--pv-line)' }}>
        <div className="flex">
          <div className="flex flex-1 items-center gap-2 bg-[var(--pv-surface)] p-2">
            <div className="h-6 w-6 rounded-full" style={{ background: 'var(--pv-primary-soft)' }} />
            <div className="flex-1 space-y-1">
              <div className="text-[9px] font-medium">订单 #20261130</div>
              <div className="text-[7px] pv-muted">滑动可删除</div>
            </div>
          </div>
          <div className="flex items-center gap-1 px-2" style={{ background: '#ef4444' }}>
            <Trash2 size={10} style={{ color: '#fff' }} />
            <span className="text-[9px] font-semibold" style={{ color: '#fff' }}>
              删除
            </span>
          </div>
        </div>
      </div>
      <div className="mt-1.5 flex items-center gap-1 text-[7.5px] pv-muted">
        <ChevronLeft size={8} /> 左滑
        <span className="mx-1 h-px w-6" style={{ background: 'var(--pv-line)' }} />
        露出操作
      </div>
    </div>
  ),

  noticebar: () => (
    <div className="w-[216px] space-y-2">
      <div
        className="flex items-center gap-1.5 px-2 py-1.5"
        style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <Bell size={10} style={{ color: 'var(--pv-primary)' }} />
        <span className="flex-1 truncate text-[8.5px]" style={{ color: 'var(--pv-primary)' }}>
          双十二活动期间组件库全场可用
        </span>
        <X size={9} style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div className="space-y-1.5">
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[76%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[52%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  stepper: () => (
    <div className="space-y-2">
      <div className="text-center text-[9px] pv-muted">购买数量</div>
      <div
        className="flex items-center overflow-hidden"
        style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)', background: 'var(--pv-surface)' }}
      >
        <span className="flex h-8 w-9 items-center justify-center" style={{ borderRight: '1px solid var(--pv-line)' }}>
          <Minus size={11} style={{ color: 'var(--pv-muted)' }} />
        </span>
        <span className="w-12 text-center font-mono text-[11px] font-semibold">2</span>
        <span className="flex h-8 w-9 items-center justify-center" style={{ borderLeft: '1px solid var(--pv-line)' }}>
          <Plus size={11} style={{ color: 'var(--pv-primary)' }} />
        </span>
      </div>
      <div className="text-center text-[8px] pv-muted">库存 12 件</div>
    </div>
  ),

  searchbar: () => (
    <div className="w-[212px] space-y-2">
      <div className="flex items-center gap-2">
        <div
          className="flex flex-1 items-center gap-1.5 px-2 py-1.5"
          style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-lg)' }}
        >
          <Search size={10} style={{ color: 'var(--pv-muted)' }} />
          <span className="text-[8.5px] pv-muted">搜索组件 / 交互</span>
        </div>
        <span className="text-[8.5px]" style={{ color: 'var(--pv-primary)' }}>
          取消
        </span>
      </div>
      <div className="space-y-1">
        {['底部标签栏', '滚动隐藏导航'].map((item) => (
          <div key={item} className="flex items-center gap-1.5 px-1 py-0.5 text-[8.5px]">
            <Search size={8} style={{ color: 'var(--pv-muted)' }} />
            {item}
            <Check size={8} className="ml-auto" style={{ color: 'var(--pv-primary)' }} />
          </div>
        ))}
      </div>
    </div>
  ),
}
