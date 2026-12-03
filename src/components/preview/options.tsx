import {
  AlertCircle,
  ArrowUp,
  Bell,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Filter,
  Heart,
  Home,
  Inbox,
  Info,
  Keyboard,
  Loader2,
  Search,
  Settings,
  Share2,
  Square,
  UploadCloud,
  User,
  X,
} from 'lucide-react'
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

/**
 * 可选项示意：这些是叠加在变体之上的能力开关，
 * 预览只表达「多了什么能力」，不改变组件骨架与位置。
 */
export const optionPreviews: Record<string, () => JSX.Element> = {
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

  'table-sticky-column': () => (
    <div className="w-[232px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      <div className="flex text-[8px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
        <span
          className="w-[86px] shrink-0 px-2 py-1.5"
          style={{ boxShadow: '2px 0 0 var(--pv-line)', background: 'var(--pv-surface-2)' }}
        >
          组件
        </span>
        <span className="flex-1 truncate px-2 py-1.5">所属分类 / 端 / 变体数</span>
      </div>
      {['BottomTabBar', 'DatePicker', 'SwipeCell'].map((n, i) => (
        <div key={n} className="flex text-[8px]" style={{ borderTop: '1px solid var(--pv-line)' }}>
          <span
            className="w-[86px] shrink-0 bg-[var(--pv-surface)] px-2 py-1.5 font-medium"
            style={{ boxShadow: '2px 0 4px -2px rgba(16,24,40,.25)' }}
          >
            {n}
          </span>
          <span className="flex-1 truncate px-2 py-1.5 pv-muted">
            {i === 0 ? '移动端 · App · 5' : i === 1 ? '表单 · Web · 4' : '移动端 · App · 2'}
          </span>
        </div>
      ))}
    </div>
  ),

  'table-compact': () => (
    <div className="w-[232px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-2 px-2 py-[5px] text-[7.5px]"
          style={{
            background: 'var(--pv-surface)',
            borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)',
          }}
        >
          <span className="flex-1 font-medium">{['BottomTabBar', 'NavBar', 'SwipeCell', 'NoticeBar', 'Stepper'][i]}</span>
          <span className="w-8 pv-muted">{i % 2 ? 'App' : 'Web'}</span>
          <span className="w-6 text-right" style={{ color: 'var(--pv-primary)' }}>
            {5 - (i % 3)}
          </span>
        </div>
      ))}
    </div>
  ),

  'select-multi': () => (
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

  'select-async-search': () => (
    <div className="w-[214px]">
      <div className="pv-field pv-field--focus justify-between gap-1.5">
        <Search size={9} style={{ color: 'var(--pv-muted)' }} />
        <span className="flex-1 text-[8.5px]">按钮</span>
        <span
          className="pv-spin h-2.5 w-2.5 rounded-full"
          style={{ border: '1.5px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
        />
      </div>
      <div className="pv-pop mt-1.5 overflow-hidden">
        <div className="px-2 py-1 text-[7px] pv-muted">远程匹配 · 12 个结果</div>
        {['按钮 Button', '按钮组 Button Group', '悬浮按钮 FAB'].map((item, i) => (
          <div
            key={item}
            className="flex items-center gap-1.5 px-2 py-1.5 text-[8px]"
            style={{
              borderTop: '1px solid var(--pv-line)',
              background: i === 0 ? 'var(--pv-primary-soft)' : 'transparent',
              color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-fg)',
            }}
          >
            <Search size={8} />
            <span className="flex-1">{item}</span>
            {i === 0 && <Check size={8} />}
          </div>
        ))}
        <div className="px-2 py-1 text-right text-[7px]" style={{ borderTop: '1px solid var(--pv-line)', color: 'var(--pv-primary)' }}>
          清除关键词
        </div>
      </div>
    </div>
  ),

  'datepicker-presets': () => (
    <div className="w-[214px]">
      <div className="pv-field justify-between">
        <span className="text-[8px]">2026.11.04 – 2026.11.10</span>
        <ChevronDown size={8} />
      </div>
      <div className="pv-pop mt-1.5 p-1.5">
        <div className="flex gap-1 overflow-hidden">
          {['今天', '昨天', '近7天', '本月'].map((preset, i) => (
            <span
              key={preset}
              className="flex-1 whitespace-nowrap px-1 py-1 text-center text-[7px]"
              style={{
                borderRadius: 'var(--pv-radius-sm)',
                background: i === 2 ? 'var(--pv-primary)' : 'var(--pv-surface-2)',
                color: i === 2 ? 'var(--pv-on-primary)' : 'var(--pv-muted)',
              }}
            >
              {preset}
            </span>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between px-0.5 text-[7.5px]">
          <ChevronLeft size={8} />
          <span className="font-medium">2026 年 11 月</span>
          <ChevronRight size={8} />
        </div>
        <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-[7px]">
          {['一', '二', '三', '四', '五', '六', '日'].map((day) => (
            <span key={day} className="pv-muted">{day}</span>
          ))}
          {Array.from({ length: 14 }).map((_, i) => {
            const selected = i === 3 || i === 9
            const inRange = i > 3 && i < 9
            return (
              <span
                key={i}
                className="mx-auto flex h-4 w-4 items-center justify-center"
                style={{
                  borderRadius: 'var(--pv-radius-sm)',
                  background: selected ? 'var(--pv-primary)' : inRange ? 'var(--pv-primary-soft)' : 'transparent',
                  color: selected ? 'var(--pv-on-primary)' : 'var(--pv-fg)',
                }}
              >
                {i + 3}
              </span>
            )
          })}
        </div>
        <div className="mt-1 border-t pt-1 text-center text-[7px] pv-link" style={{ borderColor: 'var(--pv-line)' }}>
          自定义日期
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

  'modal-stacked': () => (
    <div
      className="relative flex w-[214px] items-center justify-center overflow-hidden"
      style={{ height: 154, background: 'var(--pv-surface-2)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div
        className="pv-demo-stack absolute w-[138px] p-2 text-center"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)', opacity: 0.55, transform: 'scale(.86)' }}
      >
        <div className="text-[8px] font-semibold">发布组件？</div>
        <div className="mt-1 text-[6.5px] pv-muted">父级确认保留</div>
      </div>
      <div
        className="pv-panel absolute w-[156px] p-2.5 text-center"
        style={{ boxShadow: 'var(--pv-shadow-lg)', transform: 'translate(5px, 7px)' }}
      >
        <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full" style={{ background: 'var(--pv-primary-soft)' }}>
          <Info size={10} style={{ color: 'var(--pv-primary)' }} />
        </span>
        <div className="mt-1.5 text-[8.5px] font-semibold">选择通知方式</div>
        <p className="mt-0.5 text-[7px] pv-muted">仅通知关注该组件的成员</p>
        <div className="mt-2 flex justify-center gap-1">
          <span className="pv-chip" style={{ fontSize: 6.5 }}>站内消息</span>
          <span className="pv-chip" style={{ fontSize: 6.5 }}>邮件</span>
        </div>
        <div className="mt-2 flex gap-1">
          <span className="pv-btn pv-btn--ghost flex-1" style={{ padding: '2px 0', fontSize: 7 }}>返回</span>
          <span className="pv-btn flex-1" style={{ padding: '2px 0', fontSize: 7 }}>确认发布</span>
        </div>
      </div>
    </div>
  ),

  'message-stack': () => (
    <div className="relative w-[190px] space-y-1.5">
      <div className="pv-pop flex items-center gap-1.5 px-2 py-1.5" style={{ opacity: 0.45 }}>
        <Check size={9} style={{ color: 'var(--pv-success, #16a34a)' }} />
        <span className="text-[8px]">已收藏 3 个变体</span>
      </div>
      <div className="pv-pop flex items-center gap-1.5 px-2 py-1.5" style={{ opacity: 0.75 }}>
        <Info size={9} style={{ color: 'var(--pv-primary)' }} />
        <span className="text-[8px]">提示词已复制</span>
      </div>
      <div className="pv-demo-stack pv-pop flex items-center gap-1.5 px-2 py-1.5">
        <X size={9} style={{ color: 'var(--pv-danger, #dc2626)' }} />
        <span className="text-[8px]">有 1 个变体同步失败</span>
        <span className="ml-auto text-[7.5px]" style={{ color: 'var(--pv-primary)' }}>
          重试
        </span>
      </div>
    </div>
  ),

  'form-inline-validation': () => (
    <div className="pv-panel w-[222px] space-y-2 p-2.5">
      <div className="text-[9px] font-semibold">创建组件</div>
      <div>
        <div className="mb-1 text-[7.5px] pv-muted">组件名称</div>
        <div className="pv-field" style={{ padding: '4px 6px', fontSize: 8 }}>DatePicker</div>
        <div className="mt-1 flex items-center gap-1 text-[7px]" style={{ color: 'var(--pv-primary)' }}>
          <Check size={8} /> 名称可用
        </div>
      </div>
      <div>
        <div className="mb-1 text-[7.5px] pv-muted">组件标识</div>
        <div className="pv-field justify-between" style={{ padding: '4px 6px', fontSize: 8, borderColor: 'var(--pv-primary)' }}>
          <span>Date Picker</span>
          <Info size={8} style={{ color: 'var(--pv-primary)' }} />
        </div>
        <div className="mt-1 text-[7px]" style={{ color: 'var(--pv-primary)' }}>只能包含字母、数字和连字符</div>
      </div>
      <div className="flex justify-end gap-1.5">
        <span className="pv-btn pv-btn--ghost" style={{ padding: '3px 8px', fontSize: 7.5 }}>取消</span>
        <span className="pv-btn" style={{ padding: '3px 8px', fontSize: 7.5 }}>创建</span>
      </div>
    </div>
  ),

  'form-autosave': () => (
    <div className="w-[216px] space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold">编辑组件说明</span>
        <span className="flex items-center gap-1 text-[7px] pv-muted">
          <span
            className="pv-spin h-2 w-2 rounded-full"
            style={{ border: '1px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
          />
          保存中…
        </span>
      </div>
      <div className="pv-field pv-field--focus min-h-[58px] p-2 text-[8px] leading-3.5">
        用于选择日期或日期区间的表单组件，支持快捷范围与自定义选择。
      </div>
      <div className="flex items-center justify-between text-[7px] pv-muted">
        <span>草稿已保存 · 14:32</span>
        <span className="pv-chip" style={{ padding: '1px 4px', fontSize: 6.5 }}>自动保存</span>
      </div>
      <div className="pv-rule" />
      <div className="flex items-center justify-between text-[7px] pv-muted">
        <span>上次保存成功</span>
        <span>离线内容会保留在本机</span>
      </div>
    </div>
  ),

  'breadcrumb-collapsed': () => (
    <div className="w-[210px] space-y-2">
      <div className="flex items-center gap-1 text-[9px]">
        <span className="pv-muted">首页</span>
        <ChevronRight size={8} className="opacity-40" />
        <span
          className="flex h-4 items-center rounded px-1 text-[8px]"
          style={{ background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}
        >
          ···
        </span>
        <ChevronRight size={8} className="opacity-40" />
        <span className="pv-muted">移动端</span>
        <ChevronRight size={8} className="opacity-40" />
        <span className="font-semibold" style={{ color: 'var(--pv-primary)' }}>
          BottomTabBar
        </span>
      </div>
      <div className="pv-pop p-1.5">
        <div className="text-[7px] pv-muted">展开的中间层级</div>
        <div className="mt-1 space-y-0.5">
          {['组件库', '移动端专属', '导航'].map((item) => (
            <div key={item} className="px-0.5 text-[8px]">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'notification-grouped': () => (
    <div className="w-[218px] space-y-1.5">
      <div className="pv-pop overflow-hidden">
        <div className="flex items-center gap-1.5 px-2 py-1.5">
          <span className="pv-avatar h-5 w-5 text-[7px]">UI</span>
          <div className="flex-1">
            <div className="text-[8px] font-semibold">UI Muse</div>
            <div className="text-[6.5px] pv-muted">3 条新通知 · 刚刚</div>
          </div>
          <span className="pv-chip" style={{ padding: '1px 4px', fontSize: 6.5 }}>3</span>
          <ChevronDown size={8} />
        </div>
        <div className="space-y-1 px-2 py-1.5" style={{ borderTop: '1px solid var(--pv-line)' }}>
          {['你的变体已通过审核', '新增 9 个组件变体', '本周已有 12 次收藏'].map((text) => (
            <div key={text} className="flex items-center gap-1.5 text-[7px]">
              <span className="h-1 w-1 shrink-0 rounded-full" style={{ background: 'var(--pv-primary)' }} />
              <span className="flex-1">{text}</span>
              <span className="text-[6px] pv-muted">已读</span>
            </div>
          ))}
        </div>
        <div className="py-1 text-center text-[6.5px]" style={{ borderTop: '1px solid var(--pv-line)', color: 'var(--pv-primary)' }}>
          全部标为已读
        </div>
      </div>
      <div className="pv-pop flex items-center gap-1.5 px-2 py-1.5 opacity-60">
        <span className="pv-avatar h-5 w-5 text-[7px]">F</span>
        <div className="flex-1">
          <div className="text-[8px] font-semibold">设计规范</div>
          <div className="text-[6.5px] pv-muted">2 条通知 · 1 小时前</div>
        </div>
        <ChevronRight size={8} />
      </div>
    </div>
  ),

  'table-zebra': () => (
    <div className="w-[232px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-2 px-2 py-[5px] text-[7.5px]"
          style={{
            background: i % 2 === 1 ? 'var(--pv-surface-2)' : 'var(--pv-surface)',
            borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)',
          }}
        >
          <span className="flex-1 font-medium">{['BottomTabBar', 'NavBar', 'SwipeCell', 'NoticeBar', 'Stepper'][i]}</span>
          <span className="w-8 pv-muted">{i % 2 ? 'App' : 'Web'}</span>
          <span className="w-6 text-right" style={{ color: 'var(--pv-primary)' }}>
            {5 - (i % 3)}
          </span>
        </div>
      ))}
    </div>
  ),

  'input-clearable': () => (
    <div className="w-[214px] space-y-2">
      <div
        className="flex items-center gap-1.5 px-2 py-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-primary)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <span className="flex-1 text-[9px]">UI Muse</span>
        <span
          className="flex h-3.5 w-3.5 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-surface-2)' }}
        >
          <X size={7} />
        </span>
      </div>
      <div
        className="flex items-center gap-1.5 px-2 py-1.5 opacity-60"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <span className="text-[9px] pv-muted">搜索组件</span>
      </div>
      <p className="text-center text-[7px] pv-muted">有值才出现清除按钮</p>
    </div>
  ),

  'input-counter': () => (
    <div className="w-[214px] space-y-1.5">
      <div
        className="px-2 py-1.5 text-[9px]"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        设计规格说明
      </div>
      <div className="flex items-center justify-between text-[7px]">
        <span className="pv-muted">最多 200 字</span>
        <span style={{ color: 'var(--pv-primary)' }}>120 / 200</span>
      </div>
      <div className="h-1 overflow-hidden rounded" style={{ background: 'var(--pv-surface-2)' }}>
        <div className="h-full w-3/5 rounded" style={{ background: 'var(--pv-primary)' }} />
      </div>
    </div>
  ),

  'input-password-toggle': () => (
    <div className="w-[214px] space-y-2">
      <div
        className="flex items-center gap-1.5 px-2 py-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <span className="flex-1 text-[10px] tracking-[2px]">••••••••</span>
        <Eye size={10} />
      </div>
      <div className="flex items-center gap-1.5 px-2 py-1.5 opacity-55">
        <span className="flex-1 text-[9px]">A1b2C3d4</span>
        <Eye size={10} />
      </div>
      <p className="text-center text-[7px] pv-muted">点击眼睛切换明 / 暗文</p>
    </div>
  ),

  'select-clearable': () => (
    <div className="w-[212px] space-y-2">
      <div
        className="flex items-center gap-1.5 px-2 py-1.5"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-primary)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <span className="flex-1 text-[9px]">表单组件</span>
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full" style={{ background: 'var(--pv-surface-2)' }}>
          <X size={7} />
        </span>
        <ChevronDown size={9} />
      </div>
      <p className="text-center text-[7px] pv-muted">清空不展开下拉</p>
    </div>
  ),

  'select-grouped': () => (
    <div
      className="w-[210px] overflow-hidden"
      style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
    >
      <div className="px-2 py-1 text-[7px] font-medium" style={{ background: 'var(--pv-elevated)' }}>
        基础组件
      </div>
      {['按钮', '输入框'].map((label, i) => (
        <div key={label} className="flex items-center justify-between px-2 py-1 text-[8px]">
          <span>{label}</span>
          {i === 0 && <Check size={8} style={{ color: 'var(--pv-primary)' }} />}
        </div>
      ))}
      <div
        className="border-t px-2 py-1 text-[7px] font-medium"
        style={{ background: 'var(--pv-elevated)', borderColor: 'var(--pv-line)' }}
      >
        业务组件
      </div>
      <div className="px-2 py-1 text-[8px]">审批流</div>
    </div>
  ),

  'table-sortable': () => (
    <div className="w-[230px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      <div
        className="flex items-center gap-2 px-2 py-1.5 text-[7px] font-medium"
        style={{ background: 'var(--pv-elevated)' }}
      >
        <span className="flex-1">组件</span>
        <span className="flex items-center gap-0.5" style={{ color: 'var(--pv-primary)' }}>
          更新时间 <ArrowUp size={7} />
        </span>
      </div>
      {['Badge', 'Table', 'Tabs'].map((name, i) => (
        <div
          key={name}
          className="flex items-center gap-2 px-2 py-[5px] text-[7.5px]"
          style={{ borderTop: '1px solid var(--pv-line)' }}
        >
          <span className="flex-1">{name}</span>
          <span className="pv-muted">{['12-02', '11-28', '11-20'][i]}</span>
        </div>
      ))}
    </div>
  ),

  'table-filterable': () => (
    <div className="w-[230px] space-y-1.5">
      <div className="flex items-center gap-1">
        <span
          className="rounded-full px-1.5 py-0.5 text-[7px]"
          style={{ background: 'var(--pv-primary-soft)', color: 'var(--pv-primary)' }}
        >
          全部 24
        </span>
        <span className="rounded-full px-1.5 py-0.5 text-[7px]" style={{ border: '1px solid var(--pv-line)' }}>
          表单 8
        </span>
        <span className="rounded-full px-1.5 py-0.5 text-[7px]" style={{ border: '1px solid var(--pv-line)' }}>
          导航 5
        </span>
        <Filter size={9} className="ml-auto" />
      </div>
      <div className="overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
        {['Button', 'Input', 'Select'].map((name, i) => (
          <div
            key={name}
            className="flex items-center justify-between px-2 py-[5px] text-[7.5px]"
            style={{ borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)' }}
          >
            <span>{name}</span>
            <span className="pv-muted">表单</span>
          </div>
        ))}
      </div>
    </div>
  ),

  'table-selectable': () => (
    <div className="w-[230px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      <div className="flex items-center gap-2 px-2 py-1.5" style={{ background: 'var(--pv-elevated)' }}>
        <CheckSquare size={9} style={{ color: 'var(--pv-primary)' }} />
        <span className="text-[7px] font-medium">组件</span>
      </div>
      {['Badge', 'Table', 'Tabs'].map((name, i) => (
        <div
          key={name}
          className="flex items-center gap-2 px-2 py-[5px] text-[7.5px]"
          style={{ borderTop: '1px solid var(--pv-line)' }}
        >
          {i < 2 ? (
            <CheckSquare size={9} style={{ color: 'var(--pv-primary)' }} />
          ) : (
            <Square size={9} className="pv-muted" />
          )}
          <span className="flex-1">{name}</span>
        </div>
      ))}
      <div
        className="flex items-center justify-between px-2 py-1 text-[7px]"
        style={{ borderTop: '1px solid var(--pv-line)', background: 'var(--pv-surface-2)' }}
      >
        <span>已选 2 项</span>
        <span style={{ color: 'var(--pv-primary)' }}>批量操作</span>
      </div>
    </div>
  ),

  'table-inline-edit': () => (
    <div className="w-[234px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
      <div className="grid grid-cols-[1.2fr_1fr_0.7fr] px-2 py-1 text-[7px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
        <span>{m('组件', 'Component')}</span>
        <span>{m('分类', 'Category')}</span>
        <span>{m('状态', 'Status')}</span>
      </div>
      {[
        { name: 'Button', cat: m('通用', 'General'), state: m('稳定', 'Stable') },
        { name: 'Table', cat: m('数据', 'Data'), state: m('新增', 'New') },
      ].map((row) => (
        <div key={row.name} className="grid grid-cols-[1.2fr_1fr_0.7fr] px-2 py-1 text-[7.5px]" style={{ borderTop: '1px solid var(--pv-line)' }}>
          <span>{row.name}</span>
          <span className="pv-muted">{row.cat}</span>
          <span className="pv-muted">{row.state}</span>
        </div>
      ))}
      <div className="grid grid-cols-[1.2fr_1fr_0.7fr] items-center px-2 py-1 text-[7.5px]" style={{ borderTop: '1px solid var(--pv-line)', background: 'var(--pv-primary-soft)' }}>
        <span className="flex items-center gap-1">
          <span className="min-w-0 flex-1 border-b px-0.5 py-0.5 text-[7.5px]" style={{ borderColor: 'var(--pv-primary)', background: 'var(--pv-surface)' }}>
            DatePicker
            <span className="ml-0.5 inline-block h-2.5 w-px align-middle" style={{ background: 'var(--pv-primary)' }} />
          </span>
          <Check size={8} style={{ color: 'var(--pv-success, #16a34a)' }} />
          <X size={8} style={{ color: 'var(--pv-muted)' }} />
        </span>
        <span style={{ color: 'var(--pv-primary)' }}>{m('表单', 'Form')}</span>
        <span style={{ color: 'var(--pv-primary)' }}>{m('编辑中', 'Editing')}</span>
      </div>
      <div className="grid grid-cols-[1.2fr_1fr_0.7fr] px-2 py-1 text-[7.5px]" style={{ borderTop: '1px solid var(--pv-line)' }}>
        <span>Modal</span>
        <span className="pv-muted">{m('反馈', 'Feedback')}</span>
        <span className="pv-muted">{m('稳定', 'Stable')}</span>
      </div>
      <div className="px-2 py-1 text-[6.5px] pv-muted" style={{ background: 'var(--pv-surface-2)', borderTop: '1px solid var(--pv-line)' }}>
        {m('Enter 保存 · Esc 取消', 'Enter saves · Esc cancels')}
      </div>
    </div>
  ),

  'tabs-badge': () => (
    <div className="w-[210px] space-y-2">
      <div className="flex items-center gap-3 text-[8.5px]" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        <span className="flex items-center gap-1 pb-1.5 font-medium" style={{ borderBottom: '2px solid var(--pv-primary)', color: 'var(--pv-primary)' }}>
          全部
          <span className="rounded-full px-1 text-[6px]" style={{ background: 'var(--pv-primary-soft)' }}>
            12
          </span>
        </span>
        <span className="flex items-center gap-1 pb-1.5 pv-muted">
          待办
          <span className="rounded-full px-1 text-[6px] text-white" style={{ background: '#ef4444' }}>
            3
          </span>
        </span>
        <span className="pb-1.5 pv-muted">已完成</span>
      </div>
      <div className="space-y-1.5 px-1 opacity-70">{lines(3)}</div>
    </div>
  ),

  'tabbar-badge': () => (
    <div className="w-[214px] space-y-2">
      <div className="space-y-1.5 px-1 opacity-50">{lines(2)}</div>
      <div
        className="flex items-center justify-around px-2 py-2"
        style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        {[
          { icon: Home, badge: '' },
          { icon: Search, badge: '' },
          { icon: Bell, badge: '3' },
          { icon: User, badge: '' },
        ].map((tab, i) => (
          <span key={i} className="relative flex flex-col items-center">
            <tab.icon size={12} style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
            {tab.badge && (
              <span
                className="absolute -right-1.5 -top-1 flex h-2.5 min-w-2.5 items-center justify-center rounded-full px-0.5 text-[5px] text-white"
                style={{ background: '#ef4444' }}
              >
                {tab.badge}
              </span>
            )}
            <span className="mt-1 h-1 w-1 rounded-full" style={{ background: i === 0 ? 'var(--pv-primary)' : 'transparent' }} />
          </span>
        ))}
      </div>
    </div>
  ),

  'upload-multi': () => (
    <div className="w-[214px] space-y-1.5">
      <div
        className="flex flex-col items-center gap-1 py-3 text-[7.5px]"
        style={{ border: '1px dashed var(--pv-primary)', borderRadius: 'var(--pv-radius-sm)', background: 'var(--pv-surface)' }}
      >
        <UploadCloud size={13} style={{ color: 'var(--pv-primary)' }} />
        <span>拖拽或点击上传，可多选</span>
      </div>
      {[
        { name: '设计规范.pdf', done: true },
        { name: '组件清单.xlsx', done: false },
      ].map((file) => (
        <div
          key={file.name}
          className="flex items-center gap-1.5 px-1.5 py-1 text-[7.5px]"
          style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
        >
          <FileText size={9} />
          <span className="flex-1 truncate">{file.name}</span>
          {file.done ? <Check size={8} style={{ color: 'var(--pv-primary)' }} /> : <span className="pv-muted">60%</span>}
        </div>
      ))}
    </div>
  ),

  'navbar-back-gesture': () => (
    <div className="w-[212px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      <div
        className="flex items-center gap-1 px-2 py-1.5 text-[8px] font-medium"
        style={{ background: 'var(--pv-surface)', borderBottom: '1px solid var(--pv-line)' }}
      >
        <ChevronLeft size={10} />
        详情
      </div>
      <div className="relative space-y-1.5 p-2">
        {lines(3)}
        <div className="absolute inset-y-0 left-0 flex items-center gap-0.5" style={{ color: 'var(--pv-primary)' }}>
          <span className="h-7 w-0.5 rounded" style={{ background: 'var(--pv-primary)' }} />
          <ChevronRight size={8} />
          <span className="text-[6px]">右滑返回</span>
        </div>
      </div>
    </div>
  ),

  'button-loading': () => (
    <div className="w-[204px] space-y-2">
      <div className="flex items-center gap-2">
        <span className="pv-btn" style={{ padding: '5px 12px', fontSize: 8.5 }}>{m('提交审核', 'Submit for review')}</span>
        <span className="text-[7px] pv-muted">{m('默认', 'Default')}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="pv-btn flex items-center justify-center gap-1.5" style={{ padding: '5px 12px', fontSize: 8.5, opacity: 0.7 }}>
          <Loader2 size={9} className="animate-spin" />
          {m('提交中…', 'Submitting…')}
        </span>
        <span className="text-[7px] pv-muted">{m('保留宽度', 'Width kept')}</span>
      </div>
      <div className="flex items-center gap-1 text-[7px] pv-muted">
        <span className="pv-chip" style={{ fontSize: 6.5 }}>aria-busy</span>
        <span>{m('禁用重复提交', 'Block duplicate submits')}</span>
      </div>
    </div>
  ),

  'input-error': () => (
    <div className="w-[210px]">
      <div className="mb-1 flex items-center gap-1 text-[8px] font-medium" style={{ color: 'var(--pv-danger, #dc2626)' }}>
        {m('邮箱地址', 'Email address')} <span>*</span>
      </div>
      <div
        className="pv-field justify-between"
        style={{ borderColor: 'var(--pv-danger, #dc2626)', boxShadow: '0 0 0 3px rgba(220,38,38,.12)' }}
      >
        <span className="text-[8.5px]" style={{ color: 'var(--pv-fg)' }}>name@company</span>
        <AlertCircle size={10} style={{ color: 'var(--pv-danger, #dc2626)' }} />
      </div>
      <div className="mt-1 flex items-start gap-1 text-[7px]" style={{ color: 'var(--pv-danger, #dc2626)' }}>
        <AlertCircle size={8} className="mt-px shrink-0" />
        {m('请输入完整的邮箱地址，例如 name@company.com', 'Enter a full email, e.g. name@company.com')}
      </div>
    </div>
  ),

  'table-empty': () => (
    <div className="w-[220px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
      <div className="grid grid-cols-[1.2fr_1fr_0.7fr] px-2 py-1 text-[7px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
        <span>{m('组件', 'Component')}</span>
        <span>{m('分类', 'Category')}</span>
        <span>{m('状态', 'Status')}</span>
      </div>
      <div className="flex flex-col items-center px-3 py-3 text-center">
        <Inbox size={17} style={{ color: 'var(--pv-muted)' }} />
        <div className="mt-1 text-[8.5px] font-medium">{m('没有匹配的组件', 'No matching components')}</div>
        <p className="mt-0.5 text-[6.5px] leading-3 pv-muted">{m('当前筛选「表单 + Web」没有结果', 'No results for “Form + Web”')}</p>
        <span className="pv-btn mt-1.5" style={{ padding: '2px 8px', fontSize: 7 }}>{m('清除筛选', 'Clear filters')}</span>
      </div>
    </div>
  ),

  'button-compact': () => (
    <div className="w-[210px] space-y-2.5">
      <div>
        <div className="mb-1 text-[6.5px] pv-muted">{m('默认 36px', 'Default 36px')}</div>
        <span className="pv-btn" style={{ height: 36, padding: '0 14px', fontSize: 9 }}>{m('新建组件', 'New component')}</span>
      </div>
      <div>
        <div className="mb-1 text-[6.5px] pv-muted">{m('紧凑 28px · 用于工具栏', 'Compact 28px · toolbar')}</div>
        <span className="pv-btn" style={{ height: 28, padding: '0 9px', fontSize: 8 }}>{m('新建组件', 'New component')}</span>
      </div>
    </div>
  ),

  'input-compact': () => (
    <div className="w-[210px] space-y-2">
      <div>
        <div className="mb-1 text-[6.5px] pv-muted">{m('默认 36px', 'Default 36px')}</div>
        <div className="pv-field" style={{ height: 36, fontSize: 8.5 }}>DatePicker</div>
      </div>
      <div>
        <div className="mb-1 text-[6.5px] pv-muted">{m('紧凑 30px · 字号不低于 12px', 'Compact 30px · text ≥ 12px')}</div>
        <div className="pv-field" style={{ height: 30, padding: '0 7px', fontSize: 8 }}>DatePicker</div>
      </div>
    </div>
  ),

  'card-compact': () => (
    <div className="flex w-[220px] items-stretch gap-1.5">
      <div className="flex-1 p-2" style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
        <div className="h-8" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
        <div className="mt-1.5 text-[8px] font-semibold leading-3">{m('默认卡片', 'Default card')}</div>
        <div className="mt-0.5 text-[6.5px] pv-muted">{m('16px 内边距', '16px padding')}</div>
      </div>
      <div className="flex-1 p-1" style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
        <div className="h-8" style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }} />
        <div className="mt-0.5 text-[7px] font-semibold leading-3">{m('紧凑卡片', 'Compact card')}</div>
        <div className="text-[6px] pv-muted">{m('10px 内边距', '10px padding')}</div>
      </div>
    </div>
  ),

  'button-focus-ring': () => (
    <div className="w-[212px] space-y-3 text-center">
      <div className="flex items-center justify-center gap-3">
        <span
          className="pv-btn"
          style={{ padding: '5px 12px', fontSize: 8.5, outline: '2px solid var(--pv-primary)', outlineOffset: 2 }}
        >
          {m('键盘焦点', 'Keyboard focus')}
        </span>
        <span className="pv-btn pv-btn--ghost" style={{ padding: '5px 12px', fontSize: 8.5 }}>
          {m('普通状态', 'Rest')}
        </span>
      </div>
      <div className="flex items-center justify-center gap-1 text-[7px] pv-muted">
        <Keyboard size={8} /> {m('仅 :focus-visible 显示', 'Only on :focus-visible')}
      </div>
    </div>
  ),

  'tabs-focus-ring': () => (
    <div className="w-[210px]">
      <div className="flex items-end gap-2 px-1" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        {[m('概览', 'Overview'), m('组件', 'Components'), m('设置', 'Settings')].map((tab, index) => (
          <span
            key={tab}
            className="pb-1 text-[8px] font-medium"
            style={{
              color: index === 1 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              borderBottom: index === 1 ? '2px solid var(--pv-primary)' : '2px solid transparent',
              outline: index === 1 ? '2px solid var(--pv-primary)' : undefined,
              outlineOffset: index === 1 ? 2 : undefined,
            }}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">{lines(2)}</div>
      <div className="mt-2 flex items-center gap-1 text-[6.5px] pv-muted">
        <span className="pv-chip" style={{ fontSize: 6 }}>←</span>
        <span className="pv-chip" style={{ fontSize: 6 }}>→</span>
        {m('切换 · Home / End 跳首尾', 'Switch · Home / End to jump')}
      </div>
    </div>
  ),

  'icon-touch-target': () => (
    <div className="flex w-[210px] flex-col items-center gap-2">
      <div
        className="relative flex h-11 w-11 items-center justify-center"
        style={{ border: '1px dashed var(--pv-primary)', borderRadius: 'var(--pv-radius)', background: 'var(--pv-primary-soft)' }}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: 'var(--pv-surface)' }}>
          <Settings size={13} style={{ color: 'var(--pv-primary)' }} />
        </span>
        <span className="absolute -right-1 -top-1 rounded px-0.5 text-[5.5px]" style={{ background: 'var(--pv-primary)', color: 'var(--pv-on-primary)' }}>
          44
        </span>
      </div>
      <div className="text-center text-[6.5px] pv-muted">{m('视觉 16–20px · 热区 ≥ 44×44px', 'Icon 16–20px · target ≥ 44×44px')}</div>
    </div>
  ),

  'button-block': () => (
    <div className="w-[214px] space-y-2">
      <div className="text-[6.5px] pv-muted">{m('默认按内容宽', 'Hug content by default')}</div>
      <div className="flex gap-1.5">
        <span className="pv-btn" style={{ padding: '0 12px', height: 30, fontSize: 8.5 }}>{m('提交', 'Submit')}</span>
        <span className="pv-btn pv-btn--ghost" style={{ padding: '0 10px', height: 30, fontSize: 8.5 }}>{m('取消', 'Cancel')}</span>
      </div>
      <div className="text-[6.5px] pv-muted">{m('全宽后', 'Block')}</div>
      <span className="pv-btn flex w-full items-center justify-center" style={{ height: 34, fontSize: 8.5 }}>
        {m('提交审核', 'Submit for review')}
      </span>
    </div>
  ),

  'input-block': () => (
    <div className="w-[214px] space-y-2">
      <div>
        <div className="mb-1 text-[6.5px] pv-muted">{m('固定 180px', 'Fixed 180px')}</div>
        <div className="pv-field" style={{ width: 180, height: 30, fontSize: 8 }}>{m('项目名称', 'Project name')}</div>
      </div>
      <div>
        <div className="mb-1 text-[6.5px] pv-muted">{m('全宽 · 与标签对齐', 'Block · aligned with label')}</div>
        <div className="mb-0.5 text-[6.5px]">{m('项目名称', 'Project name')}</div>
        <div className="pv-field w-full" style={{ height: 30, fontSize: 8 }}>{m('输入项目名称', 'Enter a project name')}</div>
      </div>
    </div>
  ),

  'table-loading': () => (
    <div className="w-[220px] overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
      <div className="grid grid-cols-[1.3fr_0.9fr_0.6fr] px-2 py-1 text-[7px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
        <span>{m('组件', 'Component')}</span>
        <span>{m('分类', 'Category')}</span>
        <span>{m('变体', 'Variants')}</span>
      </div>
      {Array.from({ length: 4 }).map((_, row) => (
        <div key={row} className="grid grid-cols-[1.3fr_0.9fr_0.6fr] items-center gap-2 px-2 py-1.5" style={{ borderTop: '1px solid var(--pv-line)' }}>
          <span className="pv-skel" style={{ height: 6, width: `${64 - row * 6}%`, background: 'var(--pv-line)', opacity: 0.75 }} />
          <span className="pv-skel" style={{ height: 6, width: '70%', background: 'var(--pv-line)', opacity: 0.75 }} />
          <span className="pv-skel" style={{ height: 6, width: '50%', background: 'var(--pv-line)', opacity: 0.75 }} />
        </div>
      ))}
      <div className="flex items-center justify-center gap-1 py-1 text-[6.5px] pv-muted" style={{ borderTop: '1px solid var(--pv-line)' }}>
        <span className="pv-spin h-2 w-2 rounded-full border" style={{ borderColor: 'var(--pv-line)', borderTopColor: 'var(--pv-primary)' }} />
        {m('加载中 · 保留表头与列宽', 'Loading · header and widths kept')}
      </div>
    </div>
  ),
}
