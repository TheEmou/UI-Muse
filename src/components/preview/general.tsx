import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  LayoutGrid,
  Minus,
  Palette,
  Plus,
  Search,
  Settings,
  Star,
  UploadCloud,
  X,
} from 'lucide-react'
import { m } from '@/i18n/mockCopy'

/** 通用、布局、表单类组件的示意预览（全部由 DOM + CSS 变量绘制，无图片依赖） */
export const generalPreviews: Record<string, () => JSX.Element> = {
  button: () => (
    <div className="w-[220px] space-y-3">
      <div className="flex items-center gap-2">
        <span className="pv-btn">{m('提交审核', 'Submit')}</span>
        <span className="pv-btn pv-btn--ghost">{m('取消', 'Cancel')}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="pv-btn" style={{ opacity: 0.55 }}>
          {m('禁用', 'Disabled')}
        </span>
        <span className="pv-link">{m('文字按钮', 'Text button')}</span>
        <ArrowRight size={11} style={{ color: 'var(--pv-primary)' }} />
      </div>
    </div>
  ),

  icon: () => (
    <div className="grid w-[190px] grid-cols-3 gap-2">
      {[Search, Settings, Palette, ImageIcon, Calendar, Star].map((Icon, i) => (
        <div
          key={i}
          className="pv-surface-box flex h-[42px] items-center justify-center"
          style={{ color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-fg)' }}
        >
          <Icon size={16} strokeWidth={1.7} />
        </div>
      ))}
    </div>
  ),

  typography: () => (
    <div className="w-[220px] space-y-2">
      <div className="pv-head text-[22px] font-semibold leading-7">设计对齐</div>
      <div className="text-[9px] uppercase pv-muted" style={{ letterSpacing: '0.18em' }}>
        Typography System
      </div>
      <div className="pv-rule my-2" />
      <div className="space-y-1.5">
        <div className="h-1.5 w-full rounded-full" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[86%] rounded-full" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-[62%] rounded-full" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
    </div>
  ),

  link: () => (
    <div className="w-[220px] space-y-3">
      <p className="text-[11.5px] leading-5 pv-muted">
        进一步阅读 <span className="pv-link">组件命名规范</span> 与 <span className="pv-link">风格指南</span>。
      </p>
      <div className="flex items-center gap-1 text-[11px] font-medium" style={{ color: 'var(--pv-primary)' }}>
        查看完整文档 <ArrowRight size={12} />
      </div>
    </div>
  ),

  divider: () => (
    <div className="w-[220px] space-y-4">
      <div className="space-y-1.5">
        <div className="h-1.5 w-16 rounded-full" style={{ background: 'var(--pv-surface-2)' }} />
        <div className="h-1.5 w-full rounded-full" style={{ background: 'var(--pv-surface-2)' }} />
      </div>
      <div className="pv-rule" />
      <div className="flex items-center gap-2 text-[10px] pv-muted">
        <span className="h-px flex-1" style={{ background: 'var(--pv-line)' }} />
        或
        <span className="h-px flex-1" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div className="h-1.5 w-[70%] rounded-full" style={{ background: 'var(--pv-surface-2)' }} />
    </div>
  ),

  grid: () => (
    <div className="w-[220px] space-y-2">
      <div className="grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-9"
            style={{
              background: i === 0 ? 'var(--pv-primary)' : 'var(--pv-primary-soft)',
              borderRadius: 'var(--pv-radius-sm)',
              border: '1px solid var(--pv-line)',
            }}
          />
        ))}
      </div>
      <div className="grid grid-cols-8 gap-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-1.5"
            style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }}
          />
        ))}
      </div>
      <div className="flex justify-between text-[9px] pv-muted">
        <span>sm · 576</span>
        <span>md · 768</span>
        <span>lg · 992</span>
      </div>
    </div>
  ),

  layout: () => (
    <div className="pv-surface-box w-[230px] overflow-hidden">
      <div
        className="flex items-center justify-between px-2 py-1.5"
        style={{ background: 'var(--pv-surface-2)' }}
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-muted)' }} />
          ))}
        </div>
        <span className="text-[9px] pv-muted">Layout</span>
      </div>
      <div className="flex">
        <div
          className="w-[56px] space-y-1.5 p-1.5"
          style={{ borderRight: '1px solid var(--pv-line)' }}
        >
          <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-primary)', opacity: 0.7 }} />
          <div className="h-1.5 w-[80%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          <div className="h-1.5 w-[65%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        </div>
        <div className="flex-1 space-y-1.5 p-2">
          <div className="h-2 w-[60%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-8" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }} />
            <div className="h-8" style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }} />
          </div>
          <div className="h-1.5 w-[85%] rounded" style={{ background: 'var(--pv-surface-2)' }} />
        </div>
      </div>
    </div>
  ),

  space: () => (
    <div className="w-[200px] space-y-4">
      {[
        { gap: 6, label: 'small · 8' },
        { gap: 12, label: 'middle · 16' },
        { gap: 18, label: 'large · 24' },
      ].map((row) => (
        <div key={row.label}>
          <div className="mb-1 text-[9px] pv-muted">{row.label}</div>
          <div className="flex items-center" style={{ gap: row.gap }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-6 flex-1"
                style={{
                  background: 'var(--pv-primary-soft)',
                  border: '1px solid var(--pv-line)',
                  borderRadius: 'var(--pv-radius-sm)',
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),

  container: () => (
    <div className="w-[230px]">
      <div
        className="rounded-[var(--pv-radius-sm)] border border-dashed px-4 py-3 text-center"
        style={{ borderColor: 'var(--pv-line)' }}
      >
        <div className="text-[10px] pv-muted">Viewport</div>
        <div
          className="mx-auto mt-1.5 w-[70%] py-2 text-[10px] font-medium"
          style={{
            background: 'var(--pv-primary-soft)',
            color: 'var(--pv-primary)',
            borderRadius: 'var(--pv-radius-sm)',
            border: '1px solid var(--pv-line)',
          }}
        >
          max-width 1200px
        </div>
      </div>
      <div className="mt-1.5 flex justify-between text-[9px] pv-muted">
        <span>← auto</span>
        <span>auto →</span>
      </div>
    </div>
  ),

  card: () => (
    <div className="pv-panel w-[186px] overflow-hidden">
      <div
        className="flex h-[62px] items-center justify-center"
        style={{ background: 'linear-gradient(135deg, var(--pv-primary-soft), var(--pv-surface-2))' }}
      >
        <LayoutGrid size={20} style={{ color: 'var(--pv-primary)', opacity: 0.8 }} />
      </div>
      <div className="space-y-1.5 p-2.5">
        <div className="pv-head text-[12px] font-semibold">{m('组件参考卡', 'Component card')}</div>
        <div className="text-[10px] pv-muted">{m('统一术语 · 对齐命名', 'One term · aligned naming')}</div>
        <div className="flex gap-1.5 pt-0.5">
          <span className="pv-chip">New</span>
          <span className="pv-chip">Web</span>
        </div>
      </div>
    </div>
  ),

  input: () => (
    <div className="w-[220px] space-y-2.5">
      <div>
        <div className="mb-1 text-[10px] pv-muted">{m('组件名称', 'Component')}</div>
        <div className="pv-field pv-field--focus justify-between">
          <span style={{ color: 'var(--pv-fg)' }}>DatePicker</span>
          <X size={11} />
        </div>
      </div>
      <div>
        <div className="mb-1 text-[10px] pv-muted">{m('中文别名', 'Chinese alias')}</div>
        <div className="pv-field">{m('日期选择器', 'Date picker')}</div>
      </div>
    </div>
  ),

  select: () => (
    <div className="relative w-[200px]">
      <div className="pv-field pv-field--focus justify-between">
        <span style={{ color: 'var(--pv-fg)' }}>表单组件</span>
        <ChevronDown size={12} />
      </div>
      <div className="pv-pop mt-1.5 space-y-0.5 p-1">
        {['表单组件', '数据展示', '导航组件'].map((item, i) => (
          <div
            key={item}
            className="flex items-center justify-between px-1.5 py-1 text-[10px]"
            style={{
              background: i === 0 ? 'var(--pv-primary-soft)' : 'transparent',
              color: i === 0 ? 'var(--pv-primary)' : 'var(--pv-fg)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            {item}
            {i === 0 && <Check size={10} />}
          </div>
        ))}
      </div>
    </div>
  ),

  radio: () => (
    <div className="w-[190px] space-y-2.5">
      <div className="text-[10px] pv-muted">选择设计风格</div>
      {['简约商务风', 'Material 质感', '粗野主义'].map((item, i) => (
        <div key={item} className="flex items-center gap-2 text-[11px]">
          <span
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full border"
            style={{ borderColor: i === 0 ? 'var(--pv-primary)' : 'var(--pv-line)' }}
          >
            {i === 0 && (
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-primary)' }} />
            )}
          </span>
          <span style={{ color: i === 0 ? 'var(--pv-fg)' : 'var(--pv-muted)' }}>{item}</span>
        </div>
      ))}
    </div>
  ),

  checkbox: () => (
    <div className="w-[190px] space-y-2.5">
      {['基础组件', '复合组件', '业务模块'].map((item, i) => (
        <div key={item} className="flex items-center gap-2 text-[11px]">
          <span
            className="flex h-3.5 w-3.5 items-center justify-center border"
            style={{
              borderRadius: 'var(--pv-radius-sm)',
              borderColor: i === 1 ? 'var(--pv-primary)' : 'var(--pv-line)',
              background: i === 0 ? 'var(--pv-primary)' : 'transparent',
            }}
          >
            {i === 0 && <Check size={9} style={{ color: 'var(--pv-on-primary)' }} />}
            {i === 1 && <Minus size={9} style={{ color: 'var(--pv-primary)' }} />}
          </span>
          <span style={{ color: 'var(--pv-fg)' }}>{item}</span>
        </div>
      ))}
    </div>
  ),

  switch: () => (
    <div className="w-[200px] space-y-3">
      {[
        { label: '暗黑模式', on: true },
        { label: '自动保存', on: false },
      ].map((row) => (
        <div key={row.label} className="flex items-center justify-between text-[11px]">
          <span>{row.label}</span>
          <span
            className="flex h-4 w-8 items-center px-0.5"
            style={{
              borderRadius: 'var(--pv-radius-lg)',
              background: row.on ? 'var(--pv-primary)' : 'var(--pv-surface-2)',
              border: '1px solid var(--pv-line)',
              justifyContent: row.on ? 'flex-end' : 'flex-start',
            }}
          >
            <span
              className="h-3 w-3"
              style={{
                borderRadius: 'var(--pv-radius-lg)',
                background: row.on ? 'var(--pv-on-primary)' : 'var(--pv-muted)',
              }}
            />
          </span>
        </div>
      ))}
    </div>
  ),

  datepicker: () => (
    <div className="w-[200px]">
      <div className="pv-field justify-between">
        <span className="flex items-center gap-1.5" style={{ color: 'var(--pv-fg)' }}>
          <Calendar size={12} /> 2026-11-30
        </span>
        <ChevronDown size={12} />
      </div>
      <div className="pv-pop mt-1.5 p-2">
        <div className="mb-1.5 flex items-center justify-between text-[9px] pv-muted">
          <span>2026 / 11</span>
          <span>‹ ›</span>
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-[8px] pv-muted">
          {['一', '二', '三', '四', '五', '六', '日'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-[9px]">
          {Array.from({ length: 21 }).map((_, i) => {
            const day = i + 4
            const active = day === 30
            return (
              <span
                key={i}
                className="mx-auto flex h-4 w-4 items-center justify-center"
                style={{
                  background: active ? 'var(--pv-primary)' : 'transparent',
                  color: active ? 'var(--pv-on-primary)' : 'var(--pv-fg)',
                  borderRadius: 'var(--pv-radius-sm)',
                }}
              >
                {day}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  ),

  timepicker: () => (
    <div className="pv-pop w-[148px] overflow-hidden">
      <div className="flex h-[86px] items-stretch text-[11px]">
        {[
          { unit: '时', values: ['08', '09', '10'], active: 1 },
          { unit: '分', values: ['15', '30', '45'], active: 1 },
        ].map((col, ci) => (
          <div key={col.unit} className="flex-1">
            <div className="py-0.5 text-center text-[8px] pv-muted">{col.unit}</div>
            {col.values.map((v, i) => (
              <div
                key={v}
                className="mx-1 flex h-[22px] items-center justify-center"
                style={{
                  color: i === col.active ? 'var(--pv-primary)' : 'var(--pv-muted)',
                  fontWeight: i === col.active ? 700 : 400,
                  background: i === col.active ? 'var(--pv-primary-soft)' : 'transparent',
                  borderRadius: 'var(--pv-radius-sm)',
                  borderLeft: ci === 0 && i === col.active ? '2px solid var(--pv-primary)' : undefined,
                }}
              >
                {v}
              </div>
            ))}
          </div>
        ))}
        <div style={{ width: 1, background: 'var(--pv-line)' }} />
        <div className="flex w-9 flex-col items-center justify-center gap-1 text-[9px]">
          <Clock size={11} style={{ color: 'var(--pv-muted)' }} />
          <span className="pv-chip" style={{ padding: '0 4px' }}>
            AM
          </span>
        </div>
      </div>
      <div className="pv-rule" />
      <div className="flex justify-end gap-2 p-1.5 text-[9px]">
        <span className="pv-muted">取消</span>
        <span style={{ color: 'var(--pv-primary)', fontWeight: 600 }}>确定</span>
      </div>
    </div>
  ),

  upload: () => (
    <div className="w-[210px] space-y-2">
      <div
        className="border border-dashed px-3 py-4 text-center"
        style={{ borderColor: 'var(--pv-primary)', borderRadius: 'var(--pv-radius)' }}
      >
        <UploadCloud size={16} className="mx-auto" style={{ color: 'var(--pv-primary)' }} />
        <div className="mt-1 text-[10px]" style={{ color: 'var(--pv-primary)' }}>
          点击或拖拽上传
        </div>
      </div>
      <div className="pv-surface-box space-y-1 p-1.5">
        <div className="flex items-center justify-between text-[9px]">
          <span>design-spec.webp</span>
          <span className="pv-muted">68%</span>
        </div>
        <div className="pv-track h-1">
          <div className="h-full" style={{ width: '68%', background: 'var(--pv-primary)' }} />
        </div>
      </div>
    </div>
  ),

  form: () => (
    <div className="pv-panel w-[220px] space-y-2.5 p-3">
      <div className="flex items-center justify-between">
        <span className="pv-head text-[11px] font-semibold">新建组件</span>
        <span className="pv-chip">必填 2</span>
      </div>
      <div className="space-y-1">
        <div className="text-[9px] pv-muted">标准英文名</div>
        <div className="pv-field" style={{ color: 'var(--pv-fg)' }}>
          DatePicker
        </div>
      </div>
      <div className="space-y-1">
        <div className="text-[9px] pv-muted">所属分类</div>
        <div className="pv-field justify-between">
          <span>表单组件</span>
          <ChevronDown size={11} />
        </div>
      </div>
      <div className="flex justify-end gap-1.5 pt-0.5">
        <span className="pv-btn pv-btn--ghost" style={{ padding: '4px 10px' }}>
          取消
        </span>
        <span className="pv-btn" style={{ padding: '4px 10px' }}>
          提交
        </span>
      </div>
    </div>
  ),

  slider: () => (
    <div className="w-[210px] space-y-2">
      <div className="flex items-center justify-between text-[10px]">
        <span className="pv-muted">圆角半径</span>
        <span style={{ color: 'var(--pv-primary)', fontWeight: 600 }}>8px</span>
      </div>
      <div className="relative flex h-4 items-center">
        <div className="pv-track h-1.5 w-full">
          <div className="h-full" style={{ width: '62%', background: 'var(--pv-primary)' }} />
        </div>
        <span
          className="absolute h-3 w-3"
          style={{
            left: 'calc(62% - 6px)',
            background: 'var(--pv-surface)',
            border: '2px solid var(--pv-primary)',
            borderRadius: 999,
            boxShadow: 'var(--pv-shadow)',
          }}
        />
      </div>
      <div className="flex justify-between text-[8px] pv-muted">
        <span>0</span>
        <span>4</span>
        <span>8</span>
        <span>12</span>
      </div>
    </div>
  ),

  rate: () => (
    <div className="space-y-2 text-center">
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            size={18}
            strokeWidth={1.5}
            style={{
              color: i < 4 ? 'var(--pv-primary)' : 'var(--pv-muted)',
              fill: i < 4 ? 'var(--pv-primary)' : 'transparent',
            }}
          />
        ))}
      </div>
      <div className="text-[10px] pv-muted">4.0 · 非常好用</div>
    </div>
  ),

  colorpicker: () => (
    <div className="pv-pop w-[168px] space-y-2 p-2">
      <div
        className="h-[58px]"
        style={{
          borderRadius: 'var(--pv-radius-sm)',
          background:
            'linear-gradient(to top, #000 0%, transparent 100%), linear-gradient(to right, #fff 0%, var(--pv-primary) 100%)',
          border: '1px solid var(--pv-line)',
        }}
      />
      <div className="flex items-center gap-1.5">
        {['#6a5bff', '#1677ff', '#22d3ee', '#9e2b25', '#111111'].map((c, i) => (
          <span
            key={c}
            className="h-3.5 w-3.5"
            style={{
              background: c,
              borderRadius: 'var(--pv-radius-sm)',
              boxShadow: i === 0 ? '0 0 0 2px var(--pv-primary)' : 'none',
            }}
          />
        ))}
        <span className="ml-auto text-[8px] pv-muted">6A5BFF</span>
      </div>
    </div>
  ),

  inputnumber: () => (
    <div className="w-[210px] space-y-3">
      <div className="space-y-1">
        <div className="text-[9px] pv-muted">购买数量</div>
        <div className="pv-field pv-field--focus justify-between" style={{ padding: '4px 5px' }}>
          <span
            className="flex h-6 w-7 items-center justify-center"
            style={{ borderRight: '1px solid var(--pv-line)' }}
          >
            <Minus size={11} style={{ color: 'var(--pv-muted)' }} />
          </span>
          <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--pv-fg)' }}>
            12
          </span>
          <span
            className="flex h-6 w-7 items-center justify-center"
            style={{ borderLeft: '1px solid var(--pv-line)', color: 'var(--pv-primary)' }}
          >
            <Plus size={11} />
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <div className="text-[9px] pv-muted">预算上限</div>
        <div className="pv-field justify-between">
          <span className="flex items-center gap-1.5" style={{ color: 'var(--pv-fg)' }}>
            <span className="pv-muted">¥</span> 8,000.00
          </span>
          <span className="pv-chip" style={{ padding: '0 5px', fontSize: 8 }}>元</span>
        </div>
        <div className="flex justify-between text-[8px] pv-muted">
          <span>范围 0 – 99,999</span>
          <span>保留 2 位小数</span>
        </div>
      </div>
    </div>
  ),

  combobox: () => (
    <div className="w-[222px]">
      <div className="pv-field pv-field--focus justify-between">
        <span className="flex items-center gap-1.5" style={{ color: 'var(--pv-fg)' }}>
          <Search size={11} style={{ color: 'var(--pv-muted)' }} /> Tr
          <span className="h-3 w-px" style={{ background: 'var(--pv-primary)' }} />
        </span>
        <ChevronDown size={12} />
      </div>
      <div className="pv-pop mt-1.5 overflow-hidden">
        <div className="px-2 py-1 text-[8px] pv-muted" style={{ background: 'var(--pv-surface-2)' }}>
          匹配 3 项
        </div>
        {[
          { label: 'Tree', meta: '组件', active: true },
          { label: 'TreeSelect', meta: '组件', active: false },
          { label: 'Trending Up', meta: '命令', active: false },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 px-2 py-1.5 text-[9.5px]"
            style={{
              background: item.active ? 'var(--pv-primary-soft)' : 'transparent',
              color: item.active ? 'var(--pv-primary)' : 'var(--pv-fg)',
              borderTop: '1px solid var(--pv-line)',
            }}
          >
            <Folder size={10} />
            <span className="flex-1 font-medium">{item.label}</span>
            <span className="text-[8px] pv-muted">{item.meta}</span>
            {item.active && <Check size={10} />}
          </div>
        ))}
      </div>
    </div>
  ),

  treeselect: () => (
    <div className="w-[226px]">
      <div className="pv-field pv-field--focus justify-between">
        <span className="flex items-center gap-1.5 truncate" style={{ color: 'var(--pv-fg)' }}>
          <FolderOpen size={11} style={{ color: 'var(--pv-primary)' }} />
          设计系统 / 基础组件
        </span>
        <ChevronDown size={12} />
      </div>
      <div className="pv-pop mt-1.5 space-y-0.5 p-1">
        <div className="flex items-center gap-1.5 px-1.5 py-1 text-[9.5px] font-medium">
          <ChevronDown size={10} />
          <FolderOpen size={11} style={{ color: 'var(--pv-primary)' }} />
          设计系统
        </div>
        {[
          { label: '基础组件', active: true },
          { label: '表单组件', active: false },
          { label: '数据展示', active: false },
        ].map((item) => (
          <div
            key={item.label}
            className="ml-4 flex items-center gap-1.5 px-1.5 py-1 text-[9.5px]"
            style={{
              borderLeft: '1px solid var(--pv-line)',
              background: item.active ? 'var(--pv-primary-soft)' : 'transparent',
              color: item.active ? 'var(--pv-primary)' : 'var(--pv-muted)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            <Folder size={10} />
            <span className="flex-1">{item.label}</span>
            {item.active && <Check size={10} />}
          </div>
        ))}
      </div>
    </div>
  ),

  cascader: () => (
    <div className="w-[234px]">
      <div className="pv-field pv-field--focus justify-between">
        <span className="truncate" style={{ color: 'var(--pv-fg)' }}>浙江省 / 杭州市 / 西湖区</span>
        <ChevronDown size={12} />
      </div>
      <div className="pv-pop mt-1.5 grid grid-cols-3 overflow-hidden">
        {[
          { title: '省份', items: ['浙江省', '江苏省', '上海市'], active: 0 },
          { title: '城市', items: ['杭州市', '宁波市', '温州市'], active: 0 },
          { title: '区县', items: ['西湖区', '上城区', '滨江区'], active: 0 },
        ].map((column, columnIndex) => (
          <div key={column.title} style={{ borderLeft: columnIndex === 0 ? 'none' : '1px solid var(--pv-line)' }}>
            <div className="px-1.5 py-1 text-[8px] pv-muted" style={{ background: 'var(--pv-surface-2)' }}>
              {column.title}
            </div>
            {column.items.map((item, itemIndex) => (
              <div
                key={item}
                className="flex items-center justify-between px-1.5 py-1 text-[8.5px]"
                style={{
                  background: itemIndex === column.active ? 'var(--pv-primary-soft)' : 'transparent',
                  color: itemIndex === column.active ? 'var(--pv-primary)' : 'var(--pv-fg)',
                  borderTop: '1px solid var(--pv-line)',
                }}
              >
                {item}
                {itemIndex === column.active && <Check size={8} />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  ),

  collapse: () => (
    <div className="pv-surface-box w-[226px] overflow-hidden">
      {[
        { title: '基础信息', open: true },
        { title: '风格与变体', open: false },
        { title: '发布设置', open: false },
      ].map((item, index) => (
        <div key={item.title} style={{ borderTop: index === 0 ? 'none' : '1px solid var(--pv-line)' }}>
          <div className="flex items-center justify-between px-2.5 py-2 text-[10px] font-medium">
            <span>{item.title}</span>
            <ChevronDown
              size={11}
              style={{
                color: item.open ? 'var(--pv-primary)' : 'var(--pv-muted)',
                transform: item.open ? 'rotate(180deg)' : undefined,
              }}
            />
          </div>
          {item.open && (
            <div className="space-y-1.5 px-2.5 pb-2.5 text-[8.5px] pv-muted">
              <div className="flex justify-between"><span>标准名称</span><span style={{ color: 'var(--pv-fg)' }}>TreeSelect</span></div>
              <div className="flex justify-between"><span>所属分类</span><span style={{ color: 'var(--pv-fg)' }}>表单 / 高级录入</span></div>
              <div className="pv-track h-1"><div className="h-full" style={{ width: '68%', background: 'var(--pv-primary)' }} /></div>
            </div>
          )}
        </div>
      ))}
    </div>
  ),

  field: () => (
    <div className="w-[226px] space-y-3">
      <div>
        <div className="mb-1 flex items-center gap-1 text-[9px] font-medium">
          {m('组件名称', 'Component name')}
          <span style={{ color: 'var(--pv-danger, #dc2626)' }}>*</span>
        </div>
        <div className="pv-field pv-field--focus justify-between">
          <span className="truncate" style={{ color: 'var(--pv-fg)' }}>
            DatePicker
          </span>
          <span className="text-[7.5px] pv-muted">12 / 40</span>
        </div>
        <p className="mt-1 text-[7.5px] pv-muted">{m('使用 PascalCase，例如 DatePicker', 'Use PascalCase, e.g. DatePicker')}</p>
      </div>
      <div>
        <div className="mb-1 flex items-center gap-1 text-[9px] font-medium">
          {m('所属分类', 'Category')}
          <span className="text-[7px] font-normal pv-muted">{m('可选', 'Optional')}</span>
        </div>
        <div className="pv-field justify-between">
          <span className="pv-muted">{m('请选择分类', 'Choose a category')}</span>
          <ChevronDown size={11} />
        </div>
      </div>
    </div>
  ),

  textarea: () => (
    <div className="w-[226px]">
      <div className="mb-1 flex items-center justify-between text-[9px] font-medium">
        <span>{m('组件说明', 'Description')}</span>
        <span className="text-[7.5px] pv-muted">84 / 200</span>
      </div>
      <div
        className="pv-field min-h-[72px] flex-col items-stretch gap-1 py-1.5"
        style={{ alignItems: 'stretch' }}
      >
        <span className="text-[8.5px] leading-4">
          {m('用于描述组件的使用场景、边界与不适用情况。', 'Describe when to use the component, its boundaries and when to avoid it.')}
        </span>
        <span className="h-3 w-px" style={{ background: 'var(--pv-primary)' }} />
      </div>
      <p className="mt-1 text-[7.5px] pv-muted">{m('支持自动增高，最多 6 行', 'Auto-grows up to 6 lines')}</p>
    </div>
  ),

  autocomplete: () => (
    <div className="w-[226px]">
      <div className="pv-field pv-field--focus justify-between">
        <span className="flex items-center gap-1.5">
          <Search size={10} style={{ color: 'var(--pv-primary)' }} />
          <span style={{ color: 'var(--pv-fg)' }}>{m('杭州', 'Hangzhou')}</span>
          <span className="h-3 w-px" style={{ background: 'var(--pv-primary)' }} />
        </span>
        <X size={9} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="pv-pop mt-1.5 overflow-hidden p-1">
        {[
          { label: m('杭州市', 'Hangzhou'), hint: m('城市', 'City'), active: true },
          { label: m('杭州东站', 'Hangzhou East'), hint: m('交通', 'Transit'), active: false },
          { label: m('杭州大厦', 'Hangzhou Tower'), hint: m('地点', 'Place'), active: false },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-1.5 px-1.5 py-1 text-[8.5px]"
            style={{
              background: item.active ? 'var(--pv-primary-soft)' : 'transparent',
              color: item.active ? 'var(--pv-primary)' : 'var(--pv-fg)',
              borderRadius: 'var(--pv-radius-sm)',
            }}
          >
            <Search size={8} />
            <span className="flex-1">
              {item.label}
            </span>
            <span className="text-[7px] pv-muted">{item.hint}</span>
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[7px] pv-muted">
        <span>{m('↑↓ 选择', '↑↓ to move')}</span>
        <span>{m('Enter 确认', 'Enter to confirm')}</span>
      </div>
    </div>
  ),
}
