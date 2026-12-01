import { ArrowLeft, Bell, Check, ChevronRight, LockKeyhole, MoreHorizontal, Plus, Search } from 'lucide-react'

const page = 'pv-panel relative h-[164px] w-[256px] overflow-hidden'
const line = 'pv-skel h-1.5 rounded-full'

/** 页面范式骨架预览：只表达布局差异，不绑定具体业务数据与视觉风格。 */
export const patternPreviews: Record<string, () => JSX.Element> = {
  login: () => (
    <div className={`${page} flex flex-col items-center p-2`}>
      <div className="pv-avatar h-6 w-6 text-[10px]">M</div>
      <p className="pv-head mt-1 text-[10.5px] font-semibold">欢迎回来</p>
      <div className="mt-2 w-[158px] space-y-1">
        <div className="pv-field" style={{ fontSize: 8, padding: '3px 7px' }}>name@company.com</div>
        <div className="pv-field" style={{ fontSize: 8, padding: '3px 7px' }}>••••••••</div>
        <div className="flex items-center justify-between text-[7px] pv-muted">
          <span>记住登录状态</span><span className="pv-link">忘记密码？</span>
        </div>
        <div className="pv-btn w-full justify-center" style={{ fontSize: 8.5, padding: '3px' }}>登录</div>
      </div>
    </div>
  ),

  list: () => (
    <div className={page}>
      <div className="flex h-8 items-center gap-2 border-b px-2.5" style={{ borderColor: 'var(--pv-line)' }}>
        <span className="text-[9px] font-semibold">项目列表</span>
        <span className="pv-btn ml-auto" style={{ fontSize: 7, padding: '3px 7px' }}><Plus size={8} /> 新建</span>
      </div>
      <div className="flex gap-1.5 p-2">
        <div className="pv-field flex-1" style={{ fontSize: 7, padding: '3px 6px' }}><Search size={8} /> 搜索项目</div>
        <div className="pv-field" style={{ fontSize: 7, padding: '3px 6px' }}>状态</div>
      </div>
      <div className="px-2 text-[7px]">
        {['设计系统', '移动端改版', '官网升级'].map((name, index) => (
          <div key={name} className="grid grid-cols-[1.4fr_.7fr_.7fr] items-center gap-2 border-t py-1.5" style={{ borderColor: 'var(--pv-line)' }}>
            <span className="flex items-center gap-1.5"><span className={`${line} w-2.5`} />{name}</span>
            <span className="pv-muted">{['进行中', '待审核', '已完成'][index]}</span>
            <span className="text-right pv-muted">2026/11/{12 + index}</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-2 bottom-1.5 flex justify-end gap-1 text-[7px] pv-muted"><span>‹</span><span>1</span><span>2</span><span>›</span></div>
    </div>
  ),

  detail: () => (
    <div className={page}>
      <div className="flex h-7 items-center gap-1.5 border-b px-2" style={{ borderColor: 'var(--pv-line)' }}>
        <ArrowLeft size={9} /><span className="text-[8px]">返回列表</span><MoreHorizontal size={10} className="ml-auto" />
      </div>
      <div className="p-2">
        <div className="flex items-center gap-2"><span className="text-[10px] font-semibold">设计系统升级</span><span className="pv-chip" style={{ fontSize: 6.5 }}>进行中</span></div>
        <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-[7px]">
          <div><span className="pv-muted">负责人 </span>林一</div><div><span className="pv-muted">优先级 </span>高</div>
          <div><span className="pv-muted">创建时间 </span>11/08</div><div><span className="pv-muted">截止时间 </span>11/30</div>
        </div>
        <div className="mt-1.5 flex gap-3 border-b text-[7px]" style={{ borderColor: 'var(--pv-line)' }}>
          <span className="pb-1 font-semibold" style={{ color: 'var(--pv-primary)' }}>概览</span><span className="pb-1 pv-muted">任务</span><span className="pb-1 pv-muted">记录</span>
        </div>
        <div className="mt-1.5 space-y-1"><div className={line} style={{ width: '90%' }} /><div className={line} style={{ width: '72%' }} /></div>
      </div>
    </div>
  ),

  settings: () => (
    <div className={`${page} grid grid-cols-[58px_1fr]`}>
      <div className="border-r p-1.5" style={{ borderColor: 'var(--pv-line)', background: 'var(--pv-surface-2)' }}>
        {['账号', '通知', '外观', '安全'].map((item, index) => (
          <div key={item} className={`pv-nav-item mb-0.5 ${index === 1 ? 'pv-nav-item--active' : ''}`} style={{ fontSize: 7, padding: '3px 5px' }}>{item}</div>
        ))}
      </div>
      <div className="p-1.5">
        <p className="text-[9px] font-semibold">通知设置</p>
        {['系统通知', '邮件摘要', '协作提醒'].map((item) => (
          <div key={item} className="mt-1.5 flex items-center justify-between border-b pb-1.5 text-[7px]" style={{ borderColor: 'var(--pv-line)' }}>
            <span>{item}<span className="mt-0.5 block text-[6px] pv-muted">接收重要更新</span></span>
            <span className="relative h-3 w-5 rounded-full" style={{ background: 'var(--pv-primary)' }}><span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-white" /></span>
          </div>
        ))}
        <div className="mt-2 flex justify-end"><span className="pv-btn" style={{ fontSize: 7, padding: '3px 8px' }}>保存更改</span></div>
      </div>
    </div>
  ),

  approval: () => (
    <div className={page}>
      <div className="flex h-7 items-center px-2.5"><span className="text-[9px] font-semibold">采购申请</span><span className="pv-chip ml-auto" style={{ fontSize: 6.5 }}>待审批</span></div>
      <div className="mx-3 flex items-center justify-between">
        {['提交', '主管', '财务', '完成'].map((item, index) => (
          <div key={item} className="flex items-center gap-1 text-[6px]" style={{ color: index < 2 ? 'var(--pv-primary)' : 'var(--pv-muted)' }}>
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full" style={{ background: index < 2 ? 'var(--pv-primary)' : 'var(--pv-surface-2)', color: 'white' }}>{index < 2 ? <Check size={8} /> : index + 1}</span>
            {item}{index < 3 && <span className="mx-1 h-px w-4" style={{ background: 'var(--pv-line)' }} />}
          </div>
        ))}
      </div>
      <div className="pv-surface-box mx-3 mt-1.5 p-1.5 text-[7px]">
        <div className="flex justify-between"><span>设计协作 seats × 20</span><span className="font-semibold">¥ 12,800</span></div>
        <div className="mt-1 pv-muted">申请人：林一 · 产品设计部 · 11/28 提交</div>
      </div>
      <div className="mx-3 mt-1.5 flex items-center gap-1.5 text-[6.5px] pv-muted"><span className="pv-avatar h-4 w-4 text-[6px]">林</span><span>主管已通过 · 11/29 10:24</span></div>
      <div className="absolute inset-x-3 bottom-2 flex justify-end gap-1.5"><span className="pv-btn pv-btn--ghost" style={{ fontSize: 7, padding: '3px 8px' }}>退回</span><span className="pv-btn" style={{ fontSize: 7, padding: '3px 8px' }}>通过</span></div>
    </div>
  ),

  'search-results': () => (
    <div className={page}>
      <div className="flex h-8 items-center gap-1.5 border-b px-2.5" style={{ borderColor: 'var(--pv-line)' }}>
        <div className="pv-field flex-1" style={{ fontSize: 7.5, padding: '4px 7px' }}><Search size={9} />设计系统<ChevronRight size={8} className="ml-auto" /></div>
      </div>
      <div className="flex gap-1 px-2.5 py-1"><span className="pv-chip" style={{ fontSize: 6.5 }}>全部</span><span className="pv-chip" style={{ fontSize: 6.5, background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>组件</span><span className="pv-chip" style={{ fontSize: 6.5, background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>指南</span></div>
      <div className="flex items-center justify-between px-2.5 pb-0.5 text-[6.5px] pv-muted"><span>找到 128 条结果</span><span>按相关度排序</span></div>
      <div className="space-y-1 px-2.5">
        {['设计系统组件库', '表单状态与校验', '跨平台导航规范'].map((title) => (
          <div key={title} className="border-t pt-0.5" style={{ borderColor: 'var(--pv-line)' }}><p className="text-[8px] font-medium" style={{ color: 'var(--pv-primary)' }}>{title}</p><div className={`${line} mt-0.5`} style={{ width: '86%' }} /></div>
        ))}
      </div>
    </div>
  ),

  'notification-center': () => (
    <div className={page}>
      <div className="flex h-7 items-center px-2.5"><Bell size={11} /><span className="ml-1.5 text-[9px] font-semibold">通知中心</span><span className="ml-auto text-[7px] pv-link">全部已读</span></div>
      <div className="flex gap-4 border-b px-2.5 text-[7px]" style={{ borderColor: 'var(--pv-line)' }}><span className="pb-1 font-semibold" style={{ color: 'var(--pv-primary)' }}>全部 6</span><span className="pb-1 pv-muted">待办 2</span><span className="pb-1 pv-muted">系统 4</span></div>
      <div className="p-1.5">
        <p className="mb-0.5 text-[6.5px] pv-muted">今天</p>
        {['林一提到了你', '审批结果已更新', '系统维护通知'].map((title, index) => (
          <div key={title} className="flex items-start gap-1.5 border-t py-1" style={{ borderColor: 'var(--pv-line)' }}>
            <span className="pv-avatar h-4 w-4 shrink-0 text-[6px]">{index === 2 ? <Bell size={9} /> : title[0]}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-[7px] font-medium">{title}</p><div className={`${line} mt-0.5`} style={{ width: '78%' }} /></div>
            <div className="text-right"><span className="block text-[6px] pv-muted">{10 + index} 分钟前</span>{index === 0 && <span className="ml-auto mt-0.5 block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pv-primary)' }} />}</div>
          </div>
        ))}
      </div>
    </div>
  ),

  onboarding: () => (
    <div className={`${page} flex flex-col p-3`}>
      <div className="flex items-center justify-between"><span className="pv-link" style={{ fontSize: 7 }}>跳过</span><div className="flex gap-1">{[0, 1, 2].map((index) => <span key={index} className="h-1 w-4 rounded-full" style={{ background: index === 0 ? 'var(--pv-primary)' : 'var(--pv-line)' }} />)}</div><span className="text-[6.5px] pv-muted">1 / 3</span></div>
      <div className="mx-auto mt-2 flex h-12 w-[148px] items-center justify-center rounded-lg" style={{ background: 'var(--pv-primary-soft)' }}><div className="pv-panel grid grid-cols-2 gap-1 p-2">{[0, 1, 2, 3].map((item) => <div key={item} className="h-4 w-6 rounded-sm" style={{ background: 'var(--pv-surface)', border: '1px solid var(--pv-line)' }} />)}</div></div>
      <div className="mt-2 text-center"><p className="text-[10px] font-semibold">把组件与规范放在一起</p><p className="mx-auto mt-1 text-[7px] leading-3 pv-muted">收藏常用组件，逐步建立适合团队的设计语言。</p></div>
      <div className="mt-auto flex items-center justify-between"><span className="text-[7px] pv-muted">下一步</span><span className="pv-btn" style={{ fontSize: 8, padding: '4px 12px' }}>继续 <ChevronRight size={8} /></span></div>
    </div>
  ),

  'permission-error': () => (
    <div className={`${page} flex flex-col items-center justify-center p-3 text-center`}>
      <div className="pv-avatar h-10 w-10"><LockKeyhole size={19} /></div>
      <p className="mt-2 font-mono text-[16px] font-semibold">403</p>
      <p className="mt-0.5 text-[10px] font-semibold">你没有访问此页面的权限</p>
      <p className="mt-1 max-w-[188px] text-[7.5px] leading-3.5 pv-muted">此项目仅对设计团队成员开放。请联系管理员申请权限，或返回已有页面。</p>
      <div className="mt-2.5 flex gap-1.5"><span className="pv-btn pv-btn--ghost" style={{ fontSize: 7.5, padding: '4px 9px' }}>返回首页</span><span className="pv-btn" style={{ fontSize: 7.5, padding: '4px 9px' }}>申请权限</span></div>
    </div>
  ),
}
