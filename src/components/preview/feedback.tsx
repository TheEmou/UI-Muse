import { AlertTriangle, ArrowRight, Bell, Check, Info, MoreHorizontal, MousePointer2, Search, Trash2, X } from 'lucide-react'

/** 反馈类 + 业务模块的示意预览 */
export const feedbackPreviews: Record<string, () => JSX.Element> = {
  modal: () => (
    <div
      className="relative w-[236px] overflow-hidden"
      style={{ height: 132, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }}
    >
      <div className="space-y-2 p-2.5 opacity-70">
        <div className="h-2 w-[50%] rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-[80%] rounded" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div className="pv-overlay absolute inset-0 flex items-center justify-center">
        <div className="pv-panel w-[178px] p-2.5">
          <div className="flex items-start justify-between">
            <span className="text-[10px] font-semibold">删除该组件？</span>
            <X size={9} style={{ color: 'var(--pv-muted)' }} />
          </div>
          <p className="mt-1 text-[8.5px] leading-3.5 pv-muted">删除后将无法恢复，请确认是否继续。</p>
          <div className="mt-2 flex justify-end gap-1.5">
            <span className="pv-btn pv-btn--ghost" style={{ padding: '3px 9px', fontSize: 9 }}>
              取消
            </span>
            <span className="pv-btn" style={{ padding: '3px 9px', fontSize: 9 }}>
              确认删除
            </span>
          </div>
        </div>
      </div>
    </div>
  ),

  drawer: () => (
    <div
      className="relative w-[236px] overflow-hidden"
      style={{ height: 132, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)' }}
    >
      <div className="space-y-1.5 p-2.5 opacity-60">
        <div className="h-1.5 w-[40%] rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-[70%] rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-[55%] rounded" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div className="absolute inset-0" style={{ background: 'rgba(15,18,26,0.22)' }} />
      <div
        className="absolute inset-y-0 right-0 w-[150px] p-2.5"
        style={{
          background: 'var(--pv-surface)',
          borderLeft: '1px solid var(--pv-line)',
          boxShadow: 'var(--pv-shadow-lg)',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold">筛选条件</span>
          <X size={9} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="text-[8px] pv-muted">平台</div>
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8.5 }}>
            Web 端
          </div>
          <div className="text-[8px] pv-muted">风格</div>
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8.5 }}>
            玻璃拟态
          </div>
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className="pv-btn pv-btn--ghost" style={{ padding: '2px 7px', fontSize: 8.5 }}>
            重置
          </span>
          <span className="pv-btn" style={{ padding: '2px 7px', fontSize: 8.5 }}>
            应用
          </span>
        </div>
      </div>
    </div>
  ),

  message: () => (
    <div className="space-y-2">
      <div className="pv-pop flex w-[196px] items-center gap-2 px-2.5 py-2">
        <Check size={12} style={{ color: 'var(--pv-success, #16a34a)' }} />
        <span className="text-[10px]">保存成功</span>
        <span className="ml-auto text-[8px] pv-muted">2s</span>
      </div>
      <div className="pv-pop flex w-[196px] items-center gap-2 px-2.5 py-2">
        <Info size={12} style={{ color: 'var(--pv-primary)' }} />
        <span className="text-[10px]">组件名称已复制</span>
      </div>
      <div
        className="pv-pop flex w-[196px] items-center gap-2 px-2.5 py-2"
        style={{ background: 'var(--pv-danger-soft)', borderColor: 'var(--pv-danger-border)' }}
      >
        <X size={12} style={{ color: 'var(--pv-danger)' }} />
        <span className="text-[10px]">网络异常，请重试</span>
      </div>
    </div>
  ),

  notification: () => (
    <div className="pv-panel w-[210px] p-2.5">
      <div className="flex items-start gap-2">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center"
          style={{ background: 'var(--pv-primary-soft)', borderRadius: 'var(--pv-radius-sm)' }}
        >
          <Bell size={12} style={{ color: 'var(--pv-primary)' }} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold">本周新增 12 个组件</span>
            <X size={9} style={{ color: 'var(--pv-muted)' }} />
          </div>
          <p className="mt-0.5 text-[8.5px] leading-3.5 pv-muted">查看更新日志，了解本版本的全部改动。</p>
          <div className="mt-1.5 flex gap-2 text-[8.5px] font-medium">
            <span className="pv-muted">稍后</span>
            <span style={{ color: 'var(--pv-primary)' }}>查看详情</span>
          </div>
        </div>
      </div>
    </div>
  ),

  popover: () => (
    <div className="space-y-2">
      <div className="flex justify-center">
        <span className="pv-btn pv-btn--ghost" style={{ fontSize: 10 }}>
          复制组件名
        </span>
      </div>
      <div className="relative mx-auto w-[176px]">
        <div
          className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45"
          style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)' }}
        />
        <div className="pv-pop px-2.5 py-2">
          <div className="text-[9.5px] font-semibold">选择复制格式</div>
          <div className="mt-1.5 flex items-center gap-1.5">
            {['PascalCase', 'kebab-case'].map((t, i) => (
              <span key={t} className="pv-chip" style={{ opacity: i === 0 ? 1 : 0.6 }}>
                {t}
              </span>
            ))}
          </div>
          <div className="mt-1.5 flex justify-end gap-2 text-[8.5px]">
            <span className="pv-muted">取消</span>
            <span style={{ color: 'var(--pv-primary)', fontWeight: 600 }}>复制</span>
          </div>
        </div>
      </div>
    </div>
  ),

  tooltip: () => (
    <div className="flex items-center gap-3">
      <span
        className="flex h-8 w-8 items-center justify-center"
        style={{
          background: 'var(--pv-surface)',
          border: '1px solid var(--pv-line)',
          borderRadius: 'var(--pv-radius)',
        }}
      >
        <Info size={14} style={{ color: 'var(--pv-primary)' }} />
      </span>
      <span
        className="relative px-2 py-1 text-[9px] font-medium"
        style={{
          background: 'var(--pv-fg)',
          color: 'var(--pv-surface)',
          borderRadius: 'var(--pv-radius-sm)',
        }}
      >
        <span
          className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45"
          style={{ background: 'var(--pv-fg)' }}
        />
        悬停查看组件说明
      </span>
    </div>
  ),

  loading: () => (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-3">
        <span
          className="pv-spin inline-block h-6 w-6 rounded-full"
          style={{ border: '2px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
        />
        <span
          className="pv-spin inline-block h-4 w-4 rounded-full"
          style={{ border: '2px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
        />
      </div>
      <div className="flex items-center gap-2">
        <span className="pv-btn pv-btn--ghost" style={{ fontSize: 10, opacity: 0.9 }}>
          <span
            className="pv-spin inline-block h-2.5 w-2.5 rounded-full"
            style={{ border: '1.5px solid var(--pv-line)', borderTopColor: 'var(--pv-primary)' }}
          />
          加载中
        </span>
      </div>
    </div>
  ),

  result: () => (
    <div className="w-[200px] text-center">
      <span
        className="mx-auto flex h-9 w-9 items-center justify-center rounded-full"
        style={{ background: 'var(--pv-primary-soft)' }}
      >
        <Check size={16} style={{ color: 'var(--pv-primary)' }} />
      </span>
      <div className="mt-2 text-[12px] font-semibold">提交成功</div>
      <p className="mt-1 text-[8.5px] leading-3.5 pv-muted">组件信息已同步到团队规范库。</p>
      <div className="mt-2 flex justify-center gap-1.5">
        <span className="pv-btn pv-btn--ghost" style={{ padding: '3px 9px', fontSize: 9 }}>
          查看详情
        </span>
        <span className="pv-btn" style={{ padding: '3px 9px', fontSize: 9 }}>
          再建一个
        </span>
      </div>
    </div>
  ),

  empty: () => (
    <div className="w-[204px] text-center">
      <div
        className="mx-auto flex h-12 w-16 items-center justify-center border border-dashed"
        style={{ borderColor: 'var(--pv-line)', borderRadius: 'var(--pv-radius)' }}
      >
        <Search size={16} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="mt-2 text-[10px] font-medium">没有匹配的组件</div>
      <p className="mt-0.5 text-[8.5px] pv-muted">换个关键词，或清空筛选条件试试</p>
      <span className="pv-btn pv-btn--ghost mt-2 inline-flex" style={{ padding: '3px 10px', fontSize: 9 }}>
        清空筛选
      </span>
    </div>
  ),

  alert: () => (
    <div className="w-[228px] space-y-2">
      <div
        className="flex items-start gap-2 p-2.5"
        style={{
          background: 'var(--pv-info-soft)',
          border: '1px solid var(--pv-info-border)',
          borderRadius: 'var(--pv-radius)',
        }}
      >
        <Info size={13} style={{ color: 'var(--pv-info)' }} />
        <div className="min-w-0 flex-1">
          <div className="text-[9.5px] font-semibold" style={{ color: 'var(--pv-info)' }}>发现新版本</div>
          <p className="mt-0.5 text-[8.5px] leading-3.5 pv-muted">组件库已更新，刷新后可查看新增变体。</p>
          <div className="mt-1.5 flex items-center gap-2 text-[8px] font-semibold" style={{ color: 'var(--pv-info)' }}>
            查看更新 <ArrowRight size={8} />
          </div>
        </div>
        <X size={10} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div
        className="flex items-start gap-2 p-2.5"
        style={{
          background: 'var(--pv-warning-soft)',
          border: '1px solid var(--pv-warning-border)',
          borderRadius: 'var(--pv-radius)',
        }}
      >
        <AlertTriangle size={13} style={{ color: 'var(--pv-warning)' }} />
        <div className="min-w-0 flex-1">
          <div className="text-[9.5px] font-semibold">当前配置尚未发布</div>
          <p className="mt-0.5 text-[8.5px] leading-3.5 pv-muted">配置已自动保存，发布后才会对协作者生效。</p>
        </div>
      </div>
    </div>
  ),

  popconfirm: () => (
    <div className="w-[228px]">
      <div className="flex justify-center">
        <span className="pv-btn pv-btn--ghost" style={{ padding: '4px 10px', fontSize: 9 }}>
          <Trash2 size={10} /> 删除组件
        </span>
      </div>
      <div className="relative mt-2">
        <div
          className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45"
          style={{ background: 'var(--pv-surface)', borderLeft: '1px solid var(--pv-line)', borderTop: '1px solid var(--pv-line)' }}
        />
        <div className="pv-pop p-2.5">
          <div className="flex items-start justify-between">
            <span className="text-[10px] font-semibold">确认删除 TreeSelect？</span>
            <X size={9} style={{ color: 'var(--pv-muted)' }} />
          </div>
          <p className="mt-1 text-[8.5px] leading-3.5 pv-muted">删除后无法恢复，关联页面中的引用也会失效。</p>
          <div className="mt-2 flex justify-end gap-1.5">
            <span className="pv-btn pv-btn--ghost" style={{ padding: '3px 8px', fontSize: 8.5 }}>取消</span>
            <span className="pv-btn" style={{ padding: '3px 8px', fontSize: 8.5 }}>确认删除</span>
          </div>
        </div>
      </div>
    </div>
  ),

  tour: () => (
    <div
      className="relative w-[236px] overflow-hidden"
      style={{ height: 142, background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius)' }}
    >
      <div className="space-y-1.5 p-2.5 opacity-60">
        <div className="h-2 w-[42%] rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-full rounded" style={{ background: 'var(--pv-line)' }} />
        <div className="h-1.5 w-[72%] rounded" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div className="pv-overlay absolute inset-0" />
      <div
        className="absolute left-3 top-3 flex items-center gap-1.5 px-2 py-1 text-[8.5px] font-semibold"
        style={{
          background: 'var(--pv-surface)',
          border: '1px solid var(--pv-primary)',
          borderRadius: 'var(--pv-radius-sm)',
          boxShadow: '0 0 0 3px var(--pv-primary-soft)',
        }}
      >
        <MousePointer2 size={9} style={{ color: 'var(--pv-primary)' }} /> 保存草稿
      </div>
      <div className="pv-pop absolute bottom-2.5 right-2.5 w-[158px] p-2.5">
        <div className="flex items-start justify-between">
          <span className="pv-chip" style={{ padding: '0 4px', fontSize: 7 }}>2 / 3</span>
          <X size={9} style={{ color: 'var(--pv-muted)' }} />
        </div>
        <div className="mt-1.5 text-[10px] font-semibold">随时保存进度</div>
        <p className="mt-1 text-[8px] leading-3.5 pv-muted">草稿会自动保存，你也可以在这里手动保存。</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[8px] pv-muted">上一步</span>
          <span className="pv-btn" style={{ padding: '2px 7px', fontSize: 8 }}>下一步</span>
        </div>
      </div>
    </div>
  ),

  configprovider: () => (
    <div className="pv-panel w-[200px] space-y-2 p-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold">全局配置</span>
        <MoreHorizontal size={11} style={{ color: 'var(--pv-muted)' }} />
      </div>
      <div className="space-y-1">
        <div className="text-[8px] pv-muted">主题色</div>
        <div className="flex gap-1.5">
          {['#6a5bff', '#1677ff', '#22d3ee', '#9e2b25'].map((c, i) => (
            <span
              key={c}
              className="h-4 w-4"
              style={{
                background: c,
                borderRadius: 'var(--pv-radius-sm)',
                boxShadow: i === 0 ? '0 0 0 2px var(--pv-surface), 0 0 0 3px ' + c : undefined,
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between text-[9px]">
        <span className="pv-muted">暗黑模式</span>
        <span
          className="flex h-3.5 w-7 items-center justify-end px-0.5"
          style={{ background: 'var(--pv-primary)', borderRadius: 'var(--pv-radius-lg)' }}
        >
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--pv-on-primary)' }} />
        </span>
      </div>
      <div className="flex items-center justify-between text-[9px]">
        <span className="pv-muted">语言</span>
        <span className="pv-chip">简体中文</span>
      </div>
    </div>
  ),

  /* ---------------- 业务模块 ---------------- */
  login: () => (
    <div className="pv-panel flex w-[240px] overflow-hidden">
      <div
        className="flex w-[74px] flex-col justify-between p-2.5"
        style={{ background: 'linear-gradient(160deg, var(--pv-primary), var(--pv-primary-soft))' }}
      >
        <div className="text-[10px] font-bold" style={{ color: 'var(--pv-on-primary)' }}>
          UI<br />Muse
        </div>
        <div className="text-[7px] leading-3" style={{ color: 'var(--pv-on-primary)', opacity: 0.85 }}>
          统一组件<br />命名与视觉
        </div>
      </div>
      <div className="flex-1 space-y-1.5 p-2.5">
        <div className="text-[10px] font-semibold">登录账号</div>
        <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8.5 }}>
          邮箱 / 手机号
        </div>
        <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8.5 }}>
          ••••••••
        </div>
        <div className="flex items-center justify-between text-[8px] pv-muted">
          <span className="flex items-center gap-1">
            <span
              className="flex h-2 w-2 items-center justify-center"
              style={{ border: '1px solid var(--pv-primary)' }}
            >
              <Check size={5} style={{ color: 'var(--pv-primary)' }} />
            </span>
            记住我
          </span>
          <span style={{ color: 'var(--pv-primary)' }}>忘记密码</span>
        </div>
        <span className="pv-btn w-full" style={{ padding: '3px 0', fontSize: 9 }}>
          登 录
        </span>
      </div>
    </div>
  ),

  dashboard: () => (
    <div className="w-[236px] space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold">数据概览</span>
        <span className="pv-chip" style={{ fontSize: 7 }}>
          本月
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { k: '组件总数', v: '57' },
          { k: '风格变体', v: '456' },
        ].map((s) => (
          <div key={s.k} className="pv-surface-box p-1.5">
            <div className="text-[7.5px] pv-muted">{s.k}</div>
            <div className="text-[14px] font-semibold leading-tight">{s.v}</div>
          </div>
        ))}
      </div>
      <div className="pv-surface-box p-1.5">
        <div className="mb-1 flex items-center justify-between text-[7.5px] pv-muted">
          <span>访问趋势</span>
          <span style={{ color: 'var(--pv-success, #16a34a)' }}>+12%</span>
        </div>
        <div className="flex h-9 items-end gap-1">
          {[40, 62, 48, 72, 56, 84, 66, 92].map((h, i) => (
            <span
              key={i}
              className="flex-1"
              style={{
                height: `${h}%`,
                background: i === 7 ? 'var(--pv-primary)' : 'var(--pv-primary-soft)',
                borderRadius: 'var(--pv-radius-sm)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  ),

  formpage: () => (
    <div className="w-[236px] space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold">新建组件</span>
        <span className="flex gap-1">
          <span className="pv-btn pv-btn--ghost" style={{ padding: '2px 7px', fontSize: 8 }}>
            保存草稿
          </span>
          <span className="pv-btn" style={{ padding: '2px 7px', fontSize: 8 }}>
            发布
          </span>
        </span>
      </div>
      <div className="pv-surface-box space-y-1.5 p-2">
        <div className="text-[8px] font-semibold pv-muted">基础信息</div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>
            DatePicker
          </div>
          <div className="pv-field" style={{ padding: '3px 6px', fontSize: 8 }}>
            日期选择器
          </div>
        </div>
        <div className="pv-field justify-between" style={{ padding: '3px 6px', fontSize: 8 }}>
          <span className="pv-muted">所属分类</span>
          <span>表单组件</span>
        </div>
        <div className="text-[8px] font-semibold pv-muted">展示设置</div>
        <div className="flex items-center justify-between text-[8px]">
          <span className="pv-muted">展示全部风格</span>
          <span
            className="flex h-3 w-6 items-center justify-end px-0.5"
            style={{ background: 'var(--pv-primary)', borderRadius: 'var(--pv-radius-lg)' }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: 'var(--pv-on-primary)' }} />
          </span>
        </div>
      </div>
    </div>
  ),

  listpage: () => (
    <div className="w-[238px] space-y-1.5">
      <div className="flex items-center gap-1.5">
        <div className="pv-field flex-1 justify-between" style={{ padding: '3px 6px', fontSize: 8 }}>
          <span className="flex items-center gap-1">
            <Search size={8} /> 搜索组件名
          </span>
        </div>
        <span className="pv-btn" style={{ padding: '3px 8px', fontSize: 8 }}>
          查询
        </span>
      </div>
      <div className="pv-surface-box overflow-hidden">
        <div className="flex px-1.5 py-1 text-[7.5px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
          <span className="flex-1">名称</span>
          <span className="w-10">平台</span>
          <span className="w-8 text-right">操作</span>
        </div>
        {['Button', 'Select', 'Table'].map((n, i) => (
          <div
            key={n}
            className="flex items-center px-1.5 py-1 text-[8px]"
            style={{ borderTop: '1px solid var(--pv-line)' }}
          >
            <span className="flex-1 font-medium">{n}</span>
            <span className="w-10 pv-muted">{i === 1 ? 'App' : 'Web'}</span>
            <span className="w-8 text-right" style={{ color: 'var(--pv-primary)' }}>
              编辑
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[7.5px] pv-muted">
        <span>共 57 条</span>
        <span className="flex gap-1">
          {['1', '2', '3'].map((n, i) => (
            <span
              key={n}
              className="flex h-4 w-4 items-center justify-center"
              style={{
                border: '1px solid var(--pv-line)',
                borderRadius: 'var(--pv-radius-sm)',
                background: i === 0 ? 'var(--pv-primary)' : 'transparent',
                color: i === 0 ? 'var(--pv-on-primary)' : 'var(--pv-muted)',
              }}
            >
              {n}
            </span>
          ))}
        </span>
      </div>
    </div>
  ),

  detailpage: () => (
    <div className="w-[236px] space-y-1.5">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold">OrderDetail</span>
            <span className="pv-chip" style={{ fontSize: 7 }}>
              已完成
            </span>
          </div>
          <div className="text-[7.5px] pv-muted">订单编号 SO-20261130-018</div>
        </div>
        <span className="pv-btn pv-btn--ghost" style={{ padding: '2px 7px', fontSize: 8 }}>
          导出
        </span>
      </div>
      <div className="pv-surface-box divide-y p-2" style={{ borderColor: 'var(--pv-line)' }}>
        {[
          ['客户', 'UI Muse Studio'],
          ['金额', '¥ 12,480.00'],
          ['创建时间', '2026-11-30 09:24'],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-0.5 text-[8px]" style={{ borderColor: 'var(--pv-line)' }}>
            <span className="pv-muted">{k}</span>
            <span className="font-medium">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[8px]">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-primary)' }} />
          已创建
        </span>
        <span className="h-px flex-1" style={{ background: 'var(--pv-line)' }} />
        <span className="flex items-center gap-1 pv-muted">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-line)' }} />
          已发货
        </span>
        <span className="h-px flex-1" style={{ background: 'var(--pv-line)' }} />
        <span className="flex items-center gap-1 pv-muted">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-line)' }} />
          已完成
        </span>
      </div>
    </div>
  ),

  usercenter: () => (
    <div className="w-[210px] space-y-1.5">
      <div className="flex items-center gap-2">
        <span className="pv-avatar h-9 w-9 text-[10px]">UM</span>
        <span className="flex-1">
          <span className="block text-[10px] font-semibold">UI Muse</span>
          <span className="block text-[7.5px] pv-muted">Pro 会员 · 剩余 214 天</span>
        </span>
        <span className="pv-chip" style={{ fontSize: 7 }}>
          编辑
        </span>
      </div>
      <div className="pv-surface-box p-1">
        {[
          ['我的收藏', '23'],
          ['浏览历史', '108'],
          ['偏好风格', '玻璃拟态'],
        ].map(([k, v], i) => (
          <div
            key={k}
            className="flex items-center justify-between px-1.5 py-1 text-[8.5px]"
            style={{ borderTop: i === 0 ? 'none' : '1px solid var(--pv-line)' }}
          >
            <span>{k}</span>
            <span className="flex items-center gap-1 pv-muted">
              {v}
              <span style={{ fontSize: 8 }}>›</span>
            </span>
          </div>
        ))}
      </div>
      <div className="text-center text-[8px]" style={{ color: 'var(--pv-danger, #dc2626)' }}>
        退出登录
      </div>
    </div>
  ),
}
