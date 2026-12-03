import { AlertCircle, Check, Inbox, Loader2, MousePointer2 } from 'lucide-react'
import type { ComponentStateId } from '@/types'

const panel = 'pv-panel w-[244px] p-3'

/** 九种组件状态的静态对照预览；样式全部复用 .pv-* 与预览主题变量。 */
export const statePreviews: Record<ComponentStateId, () => JSX.Element> = {
  default: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">DEFAULT</span>
        <span className="text-[8px] pv-muted">可编辑</span>
      </div>
      <div className="mt-3 space-y-1">
        <span className="text-[8px] font-medium">项目名称</span>
        <div className="pv-field">UI Muse 组件库</div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[8px]">
          <span className="flex h-3 w-3 items-center justify-center rounded-sm border" style={{ borderColor: 'var(--pv-line)' }} />
          发布到团队
        </div>
        <span className="pv-btn" style={{ fontSize: 9, padding: '4px 10px' }}>保存</span>
      </div>
    </div>
  ),

  hover: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">HOVER</span>
        <span className="text-[8px] pv-muted">指针在上方</span>
      </div>
      <div className="relative mt-5 flex justify-center pb-3">
        <span
          className="pv-btn"
          style={{ fontSize: 10, padding: '7px 18px', transform: 'translateY(-2px)', boxShadow: 'var(--pv-shadow-lg)' }}
        >
          查看详情
        </span>
        <MousePointer2 size={17} fill="var(--pv-surface)" className="absolute bottom-0 right-[62px]" style={{ color: 'var(--pv-fg)' }} />
      </div>
      <div className="pv-rule mt-1" />
      <p className="mt-2 text-[8px] pv-muted">背景、边框与投影提示可交互，布局不移动。</p>
    </div>
  ),

  focus: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">FOCUS</span>
        <span className="text-[8px] pv-muted">Tab 键到达</span>
      </div>
      <div className="mt-4 space-y-1.5">
        <span className="text-[8px] font-medium">工作邮箱</span>
        <div className="pv-field pv-field--focus" style={{ outline: '2px solid var(--pv-primary)', outlineOffset: 2 }}>
          hello@uimuse.design
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="pv-btn" style={{ fontSize: 8.5, padding: '4px 9px', outline: '2px solid var(--pv-primary)', outlineOffset: 2 }}>继续</span>
        <span className="text-[8px] pv-muted">焦点环不被裁切</span>
      </div>
    </div>
  ),

  pressed: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">PRESSED</span>
        <span className="text-[8px] pv-muted">按住期间</span>
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <span
          className="pv-btn"
          style={{ fontSize: 10, padding: '8px 18px', transform: 'scale(.95)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,.2)' }}
        >
          确认提交
        </span>
        <span className="pv-btn pv-btn--ghost" style={{ fontSize: 9, padding: '6px 12px' }}>取消</span>
      </div>
      <div className="mx-auto mt-4 h-4 w-16 rounded-full pv-pulse" style={{ background: 'var(--pv-primary-soft)' }} />
      <p className="mt-2 text-center text-[8px] pv-muted">即时响应，释放后恢复</p>
    </div>
  ),

  disabled: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">DISABLED</span>
        <span className="text-[8px] pv-muted">需要先完成验证</span>
      </div>
      <div className="mt-4 space-y-1.5 opacity-45">
        <span className="text-[8px] font-medium">手机号码</span>
        <div className="pv-field" style={{ background: 'var(--pv-surface-2)' }}>等待验证</div>
        <span className="pv-btn" style={{ fontSize: 9, padding: '5px 12px' }}>下一步</span>
      </div>
      <p className="mt-3 rounded-md px-2 py-1 text-[8px]" style={{ background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>
        完成邮箱验证后即可继续
      </p>
    </div>
  ),

  loading: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">LOADING</span>
        <Loader2 size={13} className="pv-spin" style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div className="mt-3 space-y-2.5" aria-label="正在加载内容">
        {[82, 96, 68].map((width) => (
          <div key={width} className="flex items-center gap-2">
            <div className="pv-skel pv-pulse h-6 w-6 shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="pv-skel pv-pulse h-2 rounded-full" style={{ width: `${width}%` }} />
              <div className="pv-skel pv-pulse h-1.5 w-[45%] rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[8px] pv-muted">正在加载项目列表…</p>
    </div>
  ),

  error: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip" style={{ background: '#fee2e2', color: '#b91c1c' }}>ERROR</span>
        <AlertCircle size={13} style={{ color: 'var(--pv-danger, #dc2626)' }} />
      </div>
      <div className="mt-3 space-y-1">
        <span className="text-[8px] font-medium">工作邮箱</span>
        <div className="pv-field" style={{ borderColor: 'var(--pv-danger, #dc2626)', color: 'var(--pv-fg)' }}>hello@</div>
      </div>
      <p className="mt-1.5 flex items-center gap-1 text-[8px]" style={{ color: 'var(--pv-danger, #dc2626)' }}>
        <AlertCircle size={9} /> 请输入完整的邮箱地址，例如 name@company.com
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <span className="pv-btn pv-btn--ghost" style={{ fontSize: 8, padding: '3px 8px' }}>取消</span>
        <span className="pv-btn" style={{ fontSize: 8, padding: '3px 8px' }}>重新提交</span>
      </div>
    </div>
  ),

  empty: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">EMPTY</span>
        <span className="text-[8px] pv-muted">0 条结果</span>
      </div>
      <div className="mt-2 flex flex-col items-center text-center">
        <div className="pv-avatar h-8 w-8"><Inbox size={16} /></div>
        <p className="mt-2 text-[10px] font-semibold">还没有项目</p>
        <p className="mt-1 text-[8px] leading-3.5 pv-muted">创建第一个项目，开始组织你的组件与规范。</p>
        <span className="pv-btn mt-2" style={{ fontSize: 8.5, padding: '4px 10px' }}>新建项目</span>
      </div>
    </div>
  ),

  selected: () => (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="pv-chip">SELECTED</span>
        <span className="text-[8px] pv-muted">已选 2 项</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {['组件库', '交互规范', '发布记录'].map((item, index) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[8.5px]"
            style={index < 2
              ? { background: 'var(--pv-primary-soft)', color: 'var(--pv-primary)' }
              : { color: 'var(--pv-muted)' }}
          >
            <span
              className="flex h-3.5 w-3.5 items-center justify-center rounded-sm"
              style={index < 2 ? { background: 'var(--pv-primary)', color: 'var(--pv-on-primary)' } : { border: '1px solid var(--pv-line)' }}
            >
              {index < 2 && <Check size={10} />}
            </span>
            {item}
            {index < 2 && <span className="ml-auto text-[7px]">已选</span>}
          </div>
        ))}
      </div>
    </div>
  ),
}
