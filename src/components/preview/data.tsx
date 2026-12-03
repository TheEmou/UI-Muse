import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Command,
  Download,
  FileText,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  LayoutDashboard,
  Maximize2,
  MoreHorizontal,
  Search,
  Settings,
  TrendingUp,
  User,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { designStyles } from '@/data/styles'
import { m } from '@/i18n/mockCopy'

/** 数据展示 + 导航类组件的示意预览 */
export const dataPreviews: Record<string, () => JSX.Element> = {
  table: () => (
    <div className="pv-surface-box w-[236px] overflow-hidden">
      <div
        className="flex items-center px-2 py-1.5 text-[9px] font-semibold"
        style={{ background: 'var(--pv-surface-2)' }}
      >
        <span className="flex-1">{m('组件', 'Component')}</span>
        <span className="w-12">{m('分类', 'Category')}</span>
        <span className="w-10 text-right">{m('状态', 'Status')}</span>
      </div>
      {[
        { name: 'Button', cat: m('通用', 'General'), tag: m('稳定', 'Stable') },
        { name: 'Table', cat: m('数据', 'Data'), tag: m('新增', 'New') },
        { name: 'Modal', cat: m('反馈', 'Feedback'), tag: m('稳定', 'Stable') },
      ].map((row, i) => (
        <div
          key={row.name}
          className="flex items-center px-2 py-1.5 text-[9px]"
          style={{ borderTop: '1px solid var(--pv-line)', background: i === 1 ? 'var(--pv-primary-soft)' : undefined }}
        >
          <span className="flex-1 font-medium">{row.name}</span>
          <span className="w-12 pv-muted">{row.cat}</span>
          <span className="w-10 text-right">
            <span className="pv-chip" style={{ padding: '1px 4px' }}>
              {row.tag}
            </span>
          </span>
        </div>
      ))}
    </div>
  ),

  list: () => (
    <div className="w-[230px] space-y-1">
      {[
        { title: 'DatePicker 日期选择器', desc: `表单 · ${designStyles.length} 种风格`, icon: FileText },
        { title: 'Table 表格', desc: `数据展示 · ${designStyles.length} 种风格`, icon: LayoutDashboard },
        { title: 'Modal 对话框', desc: `反馈 · ${designStyles.length} 种风格`, icon: Bell },
      ].map((row) => (
        <div
          key={row.title}
          className="flex items-center gap-2 px-2 py-1.5"
          style={{ borderBottom: '1px solid var(--pv-line)' }}
        >
          <span
            className="flex h-6 w-6 items-center justify-center"
            style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <row.icon size={12} style={{ color: 'var(--pv-primary)' }} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[10px] font-medium">{row.title}</span>
            <span className="block text-[8px] pv-muted">{row.desc}</span>
          </span>
          <ChevronRight size={11} style={{ color: 'var(--pv-muted)' }} />
        </div>
      ))}
    </div>
  ),

  descriptions: () => (
    <div className="w-[220px]">
      <div className="mb-1.5 text-[10px] font-semibold pv-head">组件信息</div>
      {[
        { k: '标准名称', v: 'DatePicker' },
        { k: '中文名称', v: '日期选择器' },
        { k: '所属分类', v: '表单组件' },
        { k: '适用平台', v: 'Web / iOS' },
      ].map((row) => (
        <div
          key={row.k}
          className="flex items-center py-1 text-[9.5px]"
          style={{ borderBottom: '1px dashed var(--pv-line)' }}
        >
          <span className="w-[62px] shrink-0 pv-muted">{row.k}</span>
          <span className="font-medium">{row.v}</span>
        </div>
      ))}
    </div>
  ),

  tag: () => (
    <div className="w-[210px] space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        <span className="pv-chip">基础组件</span>
        <span className="pv-chip">Web</span>
        <span className="pv-chip">表单</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {[
          { label: '已完成', color: 'var(--pv-success, #16a34a)' },
          { label: '进行中', color: 'var(--pv-warning, #d97706)' },
          { label: '已归档', color: '#64748b' },
          { label: '风险', color: 'var(--pv-danger, #dc2626)' },
        ].map((t) => (
          <span
            key={t.label}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-semibold"
            style={{
              color: t.color,
              background: `${t.color}18`,
              border: '1px solid ' + `${t.color}40`,
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            <span className="h-1 w-1 rounded-full" style={{ background: t.color }} />
            {t.label}
          </span>
        ))}
      </div>
    </div>
  ),

  badge: () => (
    <div className="flex w-[210px] items-center justify-around">
      {[
        { icon: Bell, badge: '8' },
        { icon: Search, badge: '•' },
        { icon: User, badge: '99+' },
      ].map((item, i) => (
        <span key={i} className="relative inline-flex">
          <span
            className="flex h-9 w-9 items-center justify-center"
            style={{
              background: 'var(--pv-surface)',
              border: '1px solid var(--pv-line)',
              borderRadius: 'var(--pv-radius)',
              boxShadow: 'var(--pv-shadow)',
            }}
          >
            <item.icon size={15} style={{ color: 'var(--pv-fg)' }} />
          </span>
          <span
            className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center px-1 text-[8px] font-bold"
            style={{
              background: 'var(--pv-primary)',
              color: 'var(--pv-on-primary)',
              borderRadius: 999,
              border: '2px solid var(--pv-surface)',
            }}
          >
            {item.badge}
          </span>
        </span>
      ))}
    </div>
  ),

  avatar: () => (
    <div className="space-y-3">
      <div className="flex items-center">
        {['AN', 'TD', 'MU', 'CY'].map((t, i) => (
          <span
            key={t}
            className="pv-avatar h-8 w-8 text-[9px]"
            style={{ marginLeft: i === 0 ? 0 : -10, zIndex: 10 - i }}
          >
            {t}
          </span>
        ))}
        <span
          className="pv-avatar ml-1 h-8 w-8 text-[9px]"
          style={{ background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}
        >
          +5
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="pv-avatar relative h-7 w-7 text-[9px]">
          UM
          <span
            className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full"
            style={{ background: '#22c55e', border: '2px solid var(--pv-surface)' }}
          />
        </span>
        <span className="text-[10px]">
          <span className="block font-medium">UI Muse</span>
          <span className="block text-[8px] pv-muted">在线</span>
        </span>
      </div>
    </div>
  ),

  image: () => (
    <div className="pv-panel w-[180px] overflow-hidden">
      <div
        className="relative flex h-[72px] items-center justify-center"
        style={{
          background:
            'linear-gradient(135deg, var(--pv-primary-soft) 0%, var(--pv-surface-2) 100%)',
        }}
      >
        <div className="text-center">
          <div
            className="mx-auto h-8 w-11"
            style={{
              border: '1.5px solid var(--pv-primary)',
              borderRadius: 'var(--pv-radius-sm)',
              opacity: 0.6,
            }}
          />
          <div className="mt-1 text-[8px] pv-muted">image.webp</div>
        </div>
        <span
          className="absolute right-1 top-1 px-1 text-[7px] font-semibold"
          style={{
            background: 'var(--pv-surface)',
            color: 'var(--pv-primary)',
            borderRadius: 'var(--pv-radius-sm)',
          }}
        >
          预览
        </span>
      </div>
      <div className="flex items-center justify-between px-2 py-1.5 text-[9px]">
        <span>组件预览图</span>
        <span className="pv-muted">WebP</span>
      </div>
    </div>
  ),

  progress: () => (
    <div className="w-[210px] space-y-2.5">
      <div className="flex items-center gap-3">
        <div className="flex-1 space-y-1">
          <div className="flex justify-between text-[9px]">
            <span className="pv-muted">组件覆盖率</span>
            <span className="font-semibold">72%</span>
          </div>
          <div className="pv-track h-1.5">
            <div className="h-full" style={{ width: '72%', background: 'var(--pv-primary)' }} />
          </div>
        </div>
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full text-[9px] font-bold"
          style={{
            background: 'conic-gradient(var(--pv-primary) 0 60%, var(--pv-surface-2) 60% 100%)',
          }}
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{ background: 'var(--pv-surface)' }}
          >
            60
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <div className="pv-track h-1.5">
          <div className="h-full" style={{ width: '100%', background: 'var(--pv-primary)' }} />
        </div>
        <div className="pv-track h-1.5">
          <div className="h-full" style={{ width: '38%', background: 'var(--pv-primary)', opacity: 0.55 }} />
        </div>
      </div>
    </div>
  ),

  skeleton: () => (
    <div className="pv-pulse w-[210px] space-y-2.5">
      <div className="flex items-center gap-2">
        <div className="pv-skel h-8 w-8" style={{ borderRadius: 999 }} />
        <div className="flex-1 space-y-1.5">
          <div className="pv-skel h-2 w-[60%]" />
          <div className="pv-skel h-1.5 w-[40%]" />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="pv-skel h-1.5 w-full" />
        <div className="pv-skel h-1.5 w-[92%]" />
        <div className="pv-skel h-1.5 w-[70%]" />
      </div>
      <div className="pv-skel h-6 w-20" />
    </div>
  ),

  statistic: () => (
    <div className="w-[200px] space-y-1">
      <div className="text-[9px] pv-muted">本月组件调用量</div>
      <div className="pv-head flex items-end gap-1">
        <span className="text-[26px] font-semibold leading-none">12,480</span>
        <span className="text-[9px] pv-muted">次</span>
      </div>
      <div className="flex items-center gap-1 text-[9px]" style={{ color: 'var(--pv-success, #16a34a)' }}>
        <TrendingUp size={10} /> 18.6%
        <span className="pv-muted">较上月</span>
      </div>
      <div className="flex items-end gap-0.5 pt-1">
        {[30, 46, 38, 62, 54, 72, 88].map((h, i) => (
          <span
            key={i}
            className="flex-1"
            style={{
              height: h * 0.34,
              background: i === 6 ? 'var(--pv-primary)' : 'var(--pv-primary-soft)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          />
        ))}
      </div>
    </div>
  ),

  calendar: () => (
    <div className="pv-surface-box w-[196px] p-2">
      <div className="mb-1 flex items-center justify-between text-[9px]">
        <span className="font-semibold">2026 年 11 月</span>
        <span className="flex gap-1 pv-muted">
          <ChevronLeft size={9} />
          <ChevronRight size={9} />
        </span>
      </div>
      <div className="grid grid-cols-7 gap-y-0.5 text-center text-[7px] pv-muted">
        {['一', '二', '三', '四', '五', '六', '日'].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-0.5 grid grid-cols-7 gap-y-0.5 text-center text-[8px]">
        {Array.from({ length: 28 }).map((_, i) => {
          const active = i === 16
          return (
            <span
              key={i}
              className="mx-auto flex h-4 w-4 items-center justify-center"
              style={{
                background: active ? 'var(--pv-primary)' : 'transparent',
                color: active ? 'var(--pv-on-primary)' : 'var(--pv-fg)',
                borderRadius: 'var(--pv-radius-sm)',
                fontWeight: active ? 700 : 400,
              }}
            >
              {i + 1}
            </span>
          )
        })}
      </div>
    </div>
  ),

  timeline: () => (
    <div className="w-[214px]">
      {[
        { time: '09:24', title: `新增 ${designStyles.length} 种风格变体`, tone: 'var(--pv-primary)' },
        { time: '11:02', title: '统一组件命名规范', tone: 'var(--pv-muted)' },
        { time: '16:40', title: '发布 v1.2.0', tone: 'var(--pv-muted)' },
      ].map((item, i, arr) => (
        <div key={item.time} className="flex gap-2">
          <div className="flex flex-col items-center">
            <span
              className="mt-1 h-2 w-2 rounded-full"
              style={{ background: item.tone, boxShadow: i === 0 ? '0 0 0 3px var(--pv-primary-soft)' : undefined }}
            />
            {i < arr.length - 1 && (
              <span className="my-0.5 w-px flex-1" style={{ background: 'var(--pv-line)' }} />
            )}
          </div>
          <div className="pb-2.5">
            <div className="text-[9.5px] font-medium">{item.title}</div>
            <div className="text-[8px] pv-muted">{item.time} · UI Muse</div>
          </div>
        </div>
      ))}
    </div>
  ),

  menu: () => (
    <div className="pv-surface-box w-[186px] p-1.5">
      {[
        { label: '概览', icon: LayoutDashboard },
        { label: '组件库', icon: FileText, active: true },
        { label: '风格专题', icon: Settings },
      ].map((item) => (
        <div key={item.label} className={`pv-nav-item ${item.active ? 'pv-nav-item--active' : ''}`}>
          <item.icon size={12} />
          <span className="flex-1">{item.label}</span>
          {item.active && <ChevronRight size={10} />}
        </div>
      ))}
      <div className="px-1 pb-1 pt-0.5">
        <div className="flex flex-col gap-1 pl-4" style={{ borderLeft: '1px solid var(--pv-line)' }}>
          <span className="text-[9px] pv-muted">表单组件</span>
          <span className="text-[9px]" style={{ color: 'var(--pv-primary)' }}>
            数据展示
          </span>
        </div>
      </div>
    </div>
  ),

  tabs: () => (
    <div className="w-[220px]">
      <div className="flex items-center gap-3" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        {['预览', '命名', '场景'].map((t, i) => (
          <span
            key={t}
            className="pb-1.5 text-[10px]"
            style={{
              color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              fontWeight: i === 0 ? 700 : 400,
              borderBottom: i === 0 ? '2px solid var(--pv-primary)' : '2px solid transparent',
              marginBottom: -1,
            }}
          >
            {t}
          </span>
        ))}
        <span className="ml-auto pb-1.5 text-[8px] pv-muted">3</span>
      </div>
      <div className="space-y-1.5 pt-2">
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[80%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[55%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  breadcrumb: () => (
    <div className="flex w-[220px] flex-wrap items-center gap-1 text-[10px]">
      <span className="pv-muted">首页</span>
      <ChevronRight size={9} className="opacity-40" />
      <span className="pv-muted">组件库</span>
      <ChevronRight size={9} className="opacity-40" />
      <span className="pv-muted">表单</span>
      <ChevronRight size={9} className="opacity-40" />
      <span className="font-semibold" style={{ color: 'var(--pv-primary)' }}>
        DatePicker
      </span>
    </div>
  ),

  pagination: () => (
    <div className="flex items-center gap-1 text-[10px]">
      <span
        className="flex h-6 w-6 items-center justify-center"
        style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <ChevronLeft size={10} />
      </span>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className="flex h-6 w-6 items-center justify-center font-medium"
          style={{
            background: n === 2 ? 'var(--pv-primary)' : 'var(--pv-surface)',
            color: n === 2 ? 'var(--pv-on-primary)' : 'var(--pv-fg)',
            border: '1px solid ' + (n === 2 ? 'var(--pv-primary)' : 'var(--pv-line)'),
            borderRadius: 'var(--pv-radius-sm)',
          }}
        >
          {n}
        </span>
      ))}
      <span className="px-0.5 pv-muted">···</span>
      <span
        className="flex h-6 w-6 items-center justify-center"
        style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        8
      </span>
      <span
        className="flex h-6 w-6 items-center justify-center"
        style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
      >
        <ChevronRight size={10} />
      </span>
    </div>
  ),

  steps: () => (
    <div className="w-[220px]">
      <div className="flex items-center">
        {['选择风格', '填写信息', '完成'].map((label, i) => (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <span
                className="flex h-5 w-5 items-center justify-center text-[8px] font-bold"
                style={{
                  borderRadius: 999,
                  background: i === 0 ? 'var(--pv-primary)' : 'var(--pv-surface-2)',
                  color: i === 0 ? 'var(--pv-on-primary)' : 'var(--pv-muted)',
                  border: '1px solid ' + (i === 0 ? 'var(--pv-primary)' : 'var(--pv-line)'),
                }}
              >
                {i === 0 ? '✓' : i + 1}
              </span>
              <span className="whitespace-nowrap text-[8px]" style={{ color: i === 0 ? 'var(--pv-fg)' : 'var(--pv-muted)' }}>
                {label}
              </span>
            </div>
            {i < 2 && (
              <span
                className="mx-1 mb-3 h-px flex-1 self-start"
                style={{ background: i === 0 ? 'var(--pv-primary)' : 'var(--pv-line)', marginTop: 9 }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  ),

  dropdown: () => (
    <div className="relative w-[170px]">
      <div className="flex justify-end">
        <span className="pv-btn pv-btn--ghost">
          更多操作 <ChevronRight size={10} className="rotate-90" />
        </span>
      </div>
      <div className="pv-pop absolute right-0 top-[34px] z-10 w-[112px] p-1">
        {['编辑组件', '复制名称', '导出 JSON', '删除'].map((item, i) => (
          <div
            key={item}
            className="px-1.5 py-1 text-[9px]"
            style={{
              color: i === 3 ? 'var(--pv-danger, #dc2626)' : 'var(--pv-fg)',
              background: i === 1 ? 'var(--pv-primary-soft)' : undefined,
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  ),

  anchor: () => (
    <div className="w-[210px]">
      <div className="space-y-1.5 pl-2" style={{ borderLeft: '1px solid var(--pv-line)' }}>
        {['概览', '命名对照', '使用场景', '相关组件'].map((item, i) => (
          <div key={item} className="relative text-[9px]">
            {i === 1 && (
              <span
                className="absolute -left-[9px] top-1 h-2 w-2 rounded-full"
                style={{ background: 'var(--pv-primary)', boxShadow: '0 0 0 2px var(--pv-primary-soft)' }}
              />
            )}
            <span style={{ color: i === 1 ? 'var(--pv-primary)' : 'var(--pv-muted)', fontWeight: i === 1 ? 600 : 400 }}>
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),

  tree: () => (
    <div className="pv-surface-box w-[224px] p-1.5">
      <div className="flex items-center gap-1.5 px-1 py-1 text-[9.5px] font-semibold">
        <ChevronDown size={10} />
        <FolderOpen size={12} style={{ color: 'var(--pv-primary)' }} />
        UI Muse
        <span className="ml-auto pv-chip" style={{ padding: '0 4px', fontSize: 7 }}>24</span>
      </div>
      <div className="ml-2 space-y-0.5" style={{ borderLeft: '1px solid var(--pv-line)' }}>
        {[
          { label: '基础组件', icon: Folder, active: false, child: false },
          { label: '表单组件', icon: FolderOpen, active: false, child: true },
          { label: 'TreeSelect', icon: FileText, active: true, child: true },
          { label: '数据展示', icon: Folder, active: false, child: false },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-1.5 py-1 pr-1 text-[9px]"
            style={{
              marginLeft: item.child ? 10 : 0,
              paddingLeft: 7,
              background: item.active ? 'var(--pv-primary-soft)' : 'transparent',
              color: item.active ? 'var(--pv-primary)' : 'var(--pv-fg)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            {item.child ? <span className="w-2" /> : <ChevronRight size={9} style={{ color: 'var(--pv-muted)' }} />}
            <item.icon size={10} style={{ color: item.active ? 'var(--pv-primary)' : 'var(--pv-muted)' }} />
            <span className="flex-1 font-medium">{item.label}</span>
            {item.active && <Check size={9} />}
          </div>
        ))}
      </div>
    </div>
  ),

  carousel: () => (
    <div className="pv-surface-box w-[232px] overflow-hidden">
      <div
        className="relative flex h-[86px] flex-col justify-between p-2.5"
        style={{ background: 'linear-gradient(135deg, var(--pv-primary-soft), var(--pv-surface-2))' }}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[7px] font-semibold uppercase pv-muted" style={{ letterSpacing: '0.16em' }}>
              Design System
            </div>
            <div className="pv-head mt-1 text-[13px] font-semibold leading-4">探索 60 种组件风格</div>
          </div>
          <span className="pv-chip" style={{ padding: '1px 5px', fontSize: 7 }}>精选</span>
        </div>
        <div className="flex items-end justify-between">
          <div className="flex gap-1">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className="h-1 rounded-full"
                style={{
                  width: dot === 0 ? 12 : 4,
                  background: dot === 0 ? 'var(--pv-primary)' : 'var(--pv-line)',
                }}
              />
            ))}
          </div>
          <ImageIcon size={21} strokeWidth={1.2} style={{ color: 'var(--pv-primary)', opacity: 0.55 }} />
        </div>
      </div>
      <div className="flex items-center justify-between px-2 py-1.5">
        <span className="text-[8px] pv-muted">01 / 03 · 自动播放</span>
        <div className="flex gap-1">
          {[ChevronLeft, ChevronRight].map((Icon, index) => (
            <span
              key={index}
              className="flex h-5 w-5 items-center justify-center"
              style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
            >
              <Icon size={10} />
            </span>
          ))}
        </div>
      </div>
    </div>
  ),

  commandpalette: () => (
    <div className="pv-panel w-[236px] overflow-hidden">
      <div className="flex items-center gap-2 px-2.5 py-2" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        <Search size={12} style={{ color: 'var(--pv-muted)' }} />
        <span className="flex-1 text-[10px] pv-muted">搜索组件或输入命令…</span>
        <span className="pv-chip" style={{ padding: '0 4px', fontSize: 7 }}>ESC</span>
      </div>
      <div className="p-1">
        <div className="px-1.5 py-1 text-[7.5px] font-semibold uppercase pv-muted" style={{ letterSpacing: '0.12em' }}>
          组件
        </div>
        {[
          { label: 'Tree 树形控件', icon: FolderOpen, active: true },
          { label: 'TreeSelect 树选择器', icon: Folder, active: false },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 px-1.5 py-1.5 text-[9px]"
            style={{
              background: item.active ? 'var(--pv-primary-soft)' : 'transparent',
              color: item.active ? 'var(--pv-primary)' : 'var(--pv-fg)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            <item.icon size={11} />
            <span className="flex-1 font-medium">{item.label}</span>
            {item.active && <span className="text-[8px]">↵</span>}
          </div>
        ))}
        <div className="mt-1 px-1.5 py-1 text-[7.5px] font-semibold uppercase pv-muted" style={{ letterSpacing: '0.12em', borderTop: '1px solid var(--pv-line)' }}>
          命令
        </div>
        {[
          { label: '打开组件库', icon: Command },
          { label: '切换设计风格', icon: Settings },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 px-1.5 py-1.5 text-[9px]">
            <item.icon size={11} style={{ color: 'var(--pv-muted)' }} />
            <span className="flex-1">{item.label}</span>
            <ChevronRight size={9} style={{ color: 'var(--pv-muted)' }} />
          </div>
        ))}
      </div>
      <div
        className="flex items-center justify-between px-2.5 py-1.5 text-[7.5px] pv-muted"
        style={{ background: 'var(--pv-surface-2)', borderTop: '1px solid var(--pv-line)' }}
      >
        <span>↑ ↓ 导航</span>
        <span>↵ 打开</span>
        <span>⌘ K 唤起</span>
      </div>
    </div>
  ),

  toolbar: () => (
    <div className="w-[234px] overflow-hidden" style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius)' }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ borderBottom: '1px solid var(--pv-line)' }}>
        <ChevronLeft size={13} style={{ color: 'var(--pv-fg)' }} />
        <span className="flex-1 truncate text-[9.5px] font-semibold">{m('组件库 · 已选 3 项', 'Library · 3 selected')}</span>
        <Search size={11} style={{ color: 'var(--pv-muted)' }} />
        <MoreHorizontal size={12} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="flex items-center gap-1 px-2 py-1.5">
        <span className="pv-btn" style={{ padding: '2px 8px', fontSize: 8 }}>
          {m('导出', 'Export')}
        </span>
        <span className="pv-chip" style={{ fontSize: 7.5 }}>{m('移动', 'Move')}</span>
        <span className="pv-chip" style={{ fontSize: 7.5, color: 'var(--pv-danger, #dc2626)' }}>{m('删除', 'Delete')}</span>
        <span className="ml-auto text-[7px] pv-muted">3 / 24</span>
      </div>
    </div>
  ),

  transfer: () => {
    const left = [
      m('前端开发', 'Frontend'),
      m('视觉设计', 'Visual design'),
      m('产品经理', 'Product'),
      m('数据分析', 'Data analysis'),
      m('测试工程', 'QA'),
    ]
    const right = [m('交互设计', 'Interaction design'), m('内容运营', 'Content ops')]
    return (
      <div className="grid w-[238px] grid-cols-[1fr_24px_1fr] items-center gap-1">
        {[
          { title: m('待选 5', 'Available 5'), items: left, checked: [1] },
          { title: m('已选 2', 'Selected 2'), items: right, checked: [0] },
        ].map((panel, panelIndex) => (
          <div
            key={panel.title}
            className={panelIndex === 0 ? '' : 'col-start-3'}
            style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}
          >
            <div className="px-1.5 py-1 text-[7px] font-medium pv-muted" style={{ background: 'var(--pv-surface-2)' }}>
              {panel.title}
            </div>
            {panel.items.slice(0, 4).map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-1 px-1.5 py-1 text-[7.5px]"
                style={{ borderTop: '1px solid var(--pv-line)', background: panel.checked.includes(index) ? 'var(--pv-primary-soft)' : undefined }}
              >
                <span
                  className="flex h-2.5 w-2.5 items-center justify-center"
                  style={{
                    border: '1px solid ' + (panel.checked.includes(index) ? 'var(--pv-primary)' : 'var(--pv-line)'),
                    background: panel.checked.includes(index) ? 'var(--pv-primary)' : 'transparent',
                    borderRadius: 2,
                  }}
                >
                  {panel.checked.includes(index) && <Check size={6} style={{ color: 'var(--pv-on-primary)' }} />}
                </span>
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        ))}
        <div className="col-start-2 row-start-1 flex flex-col items-center gap-1">
          <span className="flex h-4 w-4 items-center justify-center" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)', color: 'var(--pv-primary)' }}>
            <ArrowRight size={8} />
          </span>
          <span className="flex h-4 w-4 items-center justify-center" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)', color: 'var(--pv-muted)' }}>
            <ArrowLeft size={8} />
          </span>
        </div>
      </div>
    )
  },

  imageviewer: () => (
    <div className="relative w-[234px] overflow-hidden" style={{ height: 150, background: '#101014', borderRadius: 'var(--pv-radius)', border: '1px solid rgba(255,255,255,.12)' }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 28% 38%, rgba(125,211,252,.65) 0 14%, transparent 15%), radial-gradient(circle at 72% 62%, rgba(244,114,182,.55) 0 18%, transparent 19%), linear-gradient(135deg, #1f2937, #0f172a 62%, #312e81)',
        }}
      />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-2 py-1.5" style={{ background: 'linear-gradient(rgba(0,0,0,.55), transparent)' }}>
        <div className="flex items-center gap-1 text-[7.5px] text-white/80">
          <ImageIcon size={9} />
          <span>{m('商品主图 · 3 / 8', 'Product image · 3 / 8')}</span>
        </div>
        <div className="flex items-center gap-1.5 text-white/80">
          <Download size={9} />
          <Maximize2 size={9} />
          <span className="text-[11px]">×</span>
        </div>
      </div>
      <div className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full px-1.5 py-1" style={{ background: 'rgba(0,0,0,.62)' }}>
        <ZoomOut size={8} style={{ color: '#fff' }} />
        <span className="text-[6.5px] text-white/80">100%</span>
        <ZoomIn size={8} style={{ color: '#fff' }} />
      </div>
      <div className="absolute bottom-1.5 right-1.5 flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-5 w-6"
            style={{
              background: i === 0 ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.16)',
              border: i === 0 ? '1px solid rgba(255,255,255,.8)' : '1px solid rgba(255,255,255,.2)',
              borderRadius: 2,
            }}
          />
        ))}
      </div>
    </div>
  ),
}
