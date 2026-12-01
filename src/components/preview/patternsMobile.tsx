import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  FolderKanban,
  Inbox,
  LockKeyhole,
  MoreHorizontal,
  Search,
  ShieldAlert,
  User,
  UserCheck,
} from 'lucide-react'

/**
 * 移动端页面范式：同一套页面在手机上的真实排布。
 * 不复用桌面骨架 —— 手机没有左右分栏、表格降级为卡片、操作沉到底部。
 */
const screen = 'pv-panel relative flex h-[434px] w-[200px] flex-col overflow-hidden'
const sectionLabel = 'px-4 pt-2.5 pb-1 text-[6.5px] font-semibold uppercase tracking-[0.08em] pv-muted'
const row = 'flex items-center gap-2 px-3.5 py-2'
const line = 'pv-skel h-1.5 rounded-full'

const Status = () => (
  <div className="flex items-center justify-between px-3 pb-0.5 pt-1.5 text-[5.5px] font-semibold" style={{ color: 'var(--pv-muted)' }}>
    <span>9:41</span>
    <span className="flex items-end gap-[1.5px]">
      <span className="block h-[3px] w-[1.5px] rounded-sm" style={{ background: 'currentColor' }} />
      <span className="block h-[4.5px] w-[1.5px] rounded-sm" style={{ background: 'currentColor' }} />
      <span className="block h-[6px] w-[4px] rounded-sm" style={{ background: 'currentColor' }} />
    </span>
  </div>
)

const AppBar = ({ title, back = false, right }: { title: string; back?: boolean; right?: React.ReactNode }) => (
  <div className="flex items-center gap-1.5 px-3 py-1.5">
    {back && <ArrowLeft size={10} className="pv-muted" />}
    <span className="pv-head text-[10.5px] font-semibold">{title}</span>
    {right ? <span className="ml-auto flex items-center gap-1.5">{right}</span> : null}
  </div>
)

const Switch = ({ on = true }: { on?: boolean }) => (
  <span
    className="relative block h-3.5 w-6 rounded-full"
    style={{ background: on ? 'var(--pv-primary)' : 'var(--pv-surface-2)' }}
  >
    <span
      className="absolute top-0.5 block h-2.5 w-2.5 rounded-full bg-white"
      style={{ right: on ? 2 : undefined, left: on ? undefined : 2 }}
    />
  </span>
)

const TabBar = () => (
  <div className="mt-auto flex items-center justify-around border-t px-1 pb-2 pt-1.5" style={{ borderColor: 'var(--pv-line)' }}>
    {[
      { icon: FolderKanban, label: '项目', active: true },
      { icon: UserCheck, label: '审批', active: false },
      { icon: Bell, label: '消息', active: false },
      { icon: User, label: '我的', active: false },
    ].map(({ icon: Icon, label, active }) => (
      <div
        key={label}
        className="flex flex-col items-center gap-0.5 text-[5.5px]"
        style={{ color: active ? 'var(--pv-primary)' : 'var(--pv-muted)' }}
      >
        <Icon size={10} />
        {label}
      </div>
    ))}
  </div>
)

export const mobilePatternPreviews: Record<string, () => JSX.Element> = {
  login: () => (
    <div className={screen}>
      <Status />
      <div className="px-5 pt-9">
        <div className="pv-avatar h-9 w-9 text-[11px]">M</div>
        <p className="pv-head mt-3 text-[13px] font-semibold">欢迎回来</p>
        <p className="mt-1 text-[7px] pv-muted">登录后继续管理你的项目</p>

        <div className="mt-5 space-y-2">
          <div>
            <p className="mb-1 text-[6.5px] font-medium pv-muted">邮箱</p>
            <div className="pv-field w-full" style={{ fontSize: 7.5, padding: '5px 8px' }}>name@company.com</div>
          </div>
          <div>
            <p className="mb-1 text-[6.5px] font-medium pv-muted">密码</p>
            <div className="pv-field w-full" style={{ fontSize: 7.5, padding: '5px 8px' }}>••••••••</div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between text-[6.5px] pv-muted">
          <span>记住登录状态</span>
          <span className="pv-link" style={{ fontSize: 6.5 }}>忘记密码？</span>
        </div>

        <div className="pv-btn mt-4 w-full justify-center" style={{ fontSize: 8.5, padding: '6px' }}>登录</div>
        <div className="pv-btn pv-btn--ghost mt-2 w-full justify-center" style={{ fontSize: 7.5, padding: '5px' }}>
          验证码登录
        </div>
      </div>
      <p className="mt-auto px-6 pb-4 text-center text-[5.5px] leading-3 pv-muted">
        登录即表示同意《服务条款》与《隐私政策》
      </p>
    </div>
  ),

  list: () => (
    <div className={screen}>
      <Status />
      <AppBar title="项目" right={<span className="pv-avatar h-4.5 w-4.5 text-[6px]">林</span>} />
      <div className="px-3">
        <div className="pv-field w-full" style={{ fontSize: 7, padding: '4px 7px' }}>
          <Search size={8} /> 搜索项目
        </div>
      </div>
      <div className="flex gap-1 px-3 pt-2">
        <span className="pv-chip" style={{ fontSize: 6 }}>全部</span>
        <span className="pv-chip" style={{ fontSize: 6, background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>进行中</span>
        <span className="pv-chip" style={{ fontSize: 6, background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>已归档</span>
      </div>
      <div className="mt-2 space-y-1.5 px-3">
        {[
          { name: '设计系统', status: '进行中', meta: '林一 · 11/12 更新' },
          { name: '移动端改版', status: '待审核', meta: '周琦 · 11/13 更新' },
          { name: '官网升级', status: '已完成', meta: '陈默 · 11/14 更新' },
        ].map((item) => (
          <div key={item.name} className="pv-surface-box flex items-center gap-2 px-2.5 py-2">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-[8px] font-semibold">
                {item.name}
                <span className="pv-chip" style={{ fontSize: 5.5, padding: '1px 4px' }}>{item.status}</span>
              </p>
              <p className="mt-0.5 text-[6px] pv-muted">{item.meta}</p>
            </div>
            <ChevronRight size={9} className="pv-muted" />
          </div>
        ))}
      </div>
      <div className="mt-2 px-3 text-center text-[6px] pv-muted">下拉可刷新 · 共 24 个项目</div>
      <TabBar />
    </div>
  ),

  detail: () => (
    <div className={screen}>
      <Status />
      <AppBar
        title="项目详情"
        back
        right={<MoreHorizontal size={11} className="pv-muted" />}
      />
      <div className="px-3.5">
        <div className="flex items-center gap-1.5">
          <span className="pv-head text-[11px] font-semibold">设计系统升级</span>
          <span className="pv-chip" style={{ fontSize: 5.5, padding: '1px 4px' }}>进行中</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-y-1.5 text-[6.5px]">
          <div><span className="pv-muted">负责人 </span>林一</div>
          <div><span className="pv-muted">优先级 </span>高</div>
          <div><span className="pv-muted">创建 </span>11/08</div>
          <div><span className="pv-muted">截止 </span>11/30</div>
        </div>
        <div className="mt-2.5">
          <div className="flex items-center justify-between text-[6px] pv-muted"><span>整体进度</span><span>62%</span></div>
          <div className="pv-track mt-1 h-1.5">
            <div className="h-full rounded-full" style={{ width: '62%', background: 'var(--pv-primary)' }} />
          </div>
        </div>
        <div className="mt-3 flex gap-3 border-b text-[7px]" style={{ borderColor: 'var(--pv-line)' }}>
          <span className="pb-1 font-semibold" style={{ color: 'var(--pv-primary)' }}>概览</span>
          <span className="pb-1 pv-muted">任务</span>
          <span className="pb-1 pv-muted">动态</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className={line} style={{ width: '92%' }} />
          <div className={line} style={{ width: '78%' }} />
          <div className={line} style={{ width: '85%' }} />
        </div>
        <div className="mt-2.5 space-y-1.5">
          {['组件库评审', '令牌同步'].map((task) => (
            <div key={task} className="flex items-center gap-1.5 text-[6.5px]">
              <span className="flex h-3 w-3 items-center justify-center rounded-[3px]" style={{ background: 'var(--pv-primary)', color: 'white' }}>
                <Check size={7} />
              </span>
              {task}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-auto flex gap-2 border-t px-3.5 py-2" style={{ borderColor: 'var(--pv-line)' }}>
        <div className="pv-btn pv-btn--ghost flex-1 justify-center" style={{ fontSize: 7.5, padding: '5px' }}>收藏</div>
        <div className="pv-btn flex-1 justify-center" style={{ fontSize: 7.5, padding: '5px' }}>编辑</div>
      </div>
    </div>
  ),

  settings: () => (
    <div className={screen}>
      <Status />
      <AppBar title="设置" />
      {/* 手机是单列：分组折叠，没有左侧分栏 */}
      <div className="px-3">
        <div className="pv-surface-box">
          <div className={row}>
            <span className="pv-avatar h-6 w-6 text-[7px]">林</span>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] font-semibold">林一</p>
              <p className="text-[6px] pv-muted">linyi@company.com</p>
            </div>
            <ChevronRight size={9} className="pv-muted" />
          </div>
        </div>

        <p className={sectionLabel}>通知</p>
        <div className="pv-surface-box">
          <div className={`${row} border-b`} style={{ borderColor: 'var(--pv-line)' }}>
            <span className="flex-1 text-[7.5px]">系统通知</span>
            <Switch />
          </div>
          <div className={row}>
            <span className="flex-1 text-[7.5px]">邮件摘要</span>
            <Switch on={false} />
          </div>
        </div>

        <p className={sectionLabel}>通用</p>
        <div className="pv-surface-box">
          <div className={`${row} border-b`} style={{ borderColor: 'var(--pv-line)' }}>
            <span className="flex-1 text-[7.5px]">外观</span>
            <span className="text-[6.5px] pv-muted">深色</span>
            <ChevronRight size={9} className="pv-muted" />
          </div>
          <div className={row}>
            <span className="flex-1 text-[7.5px]">语言</span>
            <span className="text-[6.5px] pv-muted">简体中文</span>
            <ChevronRight size={9} className="pv-muted" />
          </div>
        </div>

        <p className={sectionLabel}>安全</p>
        <div className="pv-surface-box">
          <div className={`${row} border-b`} style={{ borderColor: 'var(--pv-line)' }}>
            <span className="flex-1 text-[7.5px]">隐私</span>
            <ChevronRight size={9} className="pv-muted" />
          </div>
          <div className={row}>
            <span className="flex-1 text-[7.5px]">关于</span>
            <span className="text-[6.5px] pv-muted">v2.4.0</span>
            <ChevronRight size={9} className="pv-muted" />
          </div>
        </div>

        <div className="mt-3 text-center text-[7px]" style={{ color: 'var(--pv-primary)' }}>退出登录</div>
      </div>
    </div>
  ),

  approval: () => (
    <div className={screen}>
      <Status />
      <AppBar title="采购审批" back right={<MoreHorizontal size={11} className="pv-muted" />} />
      <div className="px-3">
        <div className="pv-surface-box p-2.5">
          <div className="flex items-center justify-between">
            <span className="pv-chip" style={{ fontSize: 6 }}>待审批</span>
            <span className="text-[11px] font-semibold">¥ 12,800</span>
          </div>
          <p className="mt-1.5 text-[7.5px] font-medium">设计协作 seats × 20</p>
          <p className="mt-0.5 text-[6px] pv-muted">申请人：林一 · 产品设计部 · 11/28 提交</p>
        </div>

        <p className={sectionLabel}>审批流程</p>
        <div className="relative pl-4">
          <span className="absolute left-[5px] top-1 bottom-1 w-px" style={{ background: 'var(--pv-line)' }} />
          {[
            { name: '林一 提交申请', meta: '11/28 09:12', done: true },
            { name: '主管 已通过', meta: '11/29 10:24', done: true },
            { name: '财务 审核中', meta: '等待处理', done: false },
            { name: '完成', meta: '', done: false },
          ].map((step) => (
            <div key={step.name} className="relative mb-2 text-[6.5px]">
              <span
                className="absolute -left-4 top-0.5 flex h-2.5 w-2.5 items-center justify-center rounded-full"
                style={{
                  background: step.done ? 'var(--pv-primary)' : 'var(--pv-surface-2)',
                  color: 'white',
                  border: '1px solid var(--pv-line)',
                }}
              >
                {step.done ? <Check size={6} /> : null}
              </span>
              <p className={step.done ? 'font-medium' : 'pv-muted'}>{step.name}</p>
              {step.meta && <p className="text-[5.5px] pv-muted">{step.meta}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-auto flex gap-2 border-t px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
        <div className="pv-btn pv-btn--ghost flex-1 justify-center" style={{ fontSize: 7.5, padding: '5px' }}>退回</div>
        <div className="pv-btn flex-[1.4] justify-center" style={{ fontSize: 7.5, padding: '5px' }}>通过</div>
      </div>
    </div>
  ),

  'search-results': () => (
    <div className={screen}>
      <Status />
      <div className="flex items-center gap-1.5 px-3 py-1.5">
        <ArrowLeft size={10} className="pv-muted" />
        <div className="pv-field flex-1" style={{ fontSize: 7, padding: '4px 7px' }}>
          <Search size={8} /> 设计系统
        </div>
      </div>
      <div className="flex gap-1 px-3">
        <span className="pv-chip" style={{ fontSize: 6 }}>全部</span>
        <span className="pv-chip" style={{ fontSize: 6, background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>组件</span>
        <span className="pv-chip" style={{ fontSize: 6, background: 'var(--pv-surface-2)', color: 'var(--pv-muted)' }}>指南</span>
      </div>
      <div className="flex items-center justify-between px-3 py-1.5 text-[6px] pv-muted">
        <span>找到 128 条</span><span>相关度</span>
      </div>
      <div className="space-y-2 px-3">
        {['设计系统组件库', '表单状态与校验', '跨平台导航规范'].map((title) => (
          <div key={title} className="pb-1.5" style={{ borderBottom: '1px solid var(--pv-line)' }}>
            <p className="text-[8px] font-medium" style={{ color: 'var(--pv-primary)' }}>{title}</p>
            <div className={`${line} mt-1`} style={{ width: '90%' }} />
            <div className={`${line} mt-1`} style={{ width: '68%' }} />
            <span className="mt-1 inline-block rounded px-1 text-[5.5px] pv-muted" style={{ background: 'var(--pv-surface-2)' }}>
              组件
            </span>
          </div>
        ))}
      </div>
    </div>
  ),

  'notification-center': () => (
    <div className={screen}>
      <Status />
      <AppBar title="消息" right={<span className="text-[6.5px]" style={{ color: 'var(--pv-primary)' }}>全部已读</span>} />
      <div className="mx-3 flex rounded-lg p-0.5" style={{ background: 'var(--pv-surface-2)' }}>
        {['全部', '未读 3', '系统'].map((tab, index) => (
          <span
            key={tab}
            className="flex-1 rounded-md py-1 text-center text-[6.5px]"
            style={
              index === 0
                ? { background: 'var(--pv-surface)', fontWeight: 600, boxShadow: '0 1px 2px rgb(0 0 0 / .08)' }
                : { color: 'var(--pv-muted)' }
            }
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="mt-2 divide-y" style={{ borderColor: 'var(--pv-line)' }}>
        {[
          { title: '审批已通过', desc: '你的采购申请已由主管通过', time: '10:24', unread: true, icon: Inbox },
          { title: '新评论', desc: '周琦在「设计系统」里提到了你', time: '09:10', unread: true, icon: Bell },
          { title: '系统维护', desc: '今晚 23:00 起维护 30 分钟', time: '昨天', unread: false, icon: ShieldAlert },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className="flex items-start gap-2 px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
              <span className="pv-surface-box mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center" style={{ color: 'var(--pv-primary)' }}>
                <Icon size={9} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[7.5px] font-semibold">
                  {item.title}
                  {item.unread && <span className="h-1 w-1 rounded-full" style={{ background: 'var(--pv-primary)' }} />}
                </p>
                <p className="mt-0.5 text-[6px] leading-3 pv-muted">{item.desc}</p>
              </div>
              <span className="shrink-0 text-[5.5px] pv-muted">{item.time}</span>
            </div>
          )
        })}
      </div>
    </div>
  ),

  onboarding: () => (
    <div className={screen}>
      <Status />
      <div className="flex justify-end px-3 py-1">
        <span className="text-[6.5px] pv-muted">跳过</span>
      </div>
      <div className="mx-6 mt-4 flex h-[150px] flex-col items-center justify-center gap-2 rounded-2xl" style={{ background: 'var(--pv-primary-soft)' }}>
        <div className="h-9 w-9 rounded-xl" style={{ background: 'var(--pv-primary)' }} />
        <div className="flex gap-1.5">
          <span className="pv-skel h-2 w-8 rounded-full" />
          <span className="pv-skel h-2 w-5 rounded-full" />
        </div>
        <span className={`${line} w-14`} />
      </div>
      <div className="mt-5 px-6 text-center">
        <p className="pv-head text-[12px] font-semibold">三步搭出统一界面</p>
        <p className="mt-1.5 text-[6.5px] leading-3 pv-muted">
          选页面、定风格、配组件，直接生成可粘贴的设计规格。
        </p>
      </div>
      <div className="mt-3 flex justify-center gap-1">
        <span className="h-1 w-4 rounded-full" style={{ background: 'var(--pv-primary)' }} />
        <span className="h-1 w-1 rounded-full" style={{ background: 'var(--pv-line)' }} />
        <span className="h-1 w-1 rounded-full" style={{ background: 'var(--pv-line)' }} />
      </div>
      <div className="mt-auto px-6 pb-5">
        <div className="pv-btn w-full justify-center" style={{ fontSize: 8.5, padding: '6px' }}>下一步</div>
      </div>
    </div>
  ),

  'permission-error': () => (
    <div className={screen}>
      <Status />
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{ background: 'var(--pv-primary-soft)', color: 'var(--pv-primary)' }}
        >
          <LockKeyhole size={16} />
        </span>
        <p className="pv-head mt-3 text-[11px] font-semibold">没有访问权限</p>
        <p className="mt-1.5 text-[6.5px] leading-3 pv-muted">
          你的账号还没有这个项目的查看权限，联系项目管理员开通后再试一次。
        </p>
        <div className="pv-btn mt-4 w-full justify-center" style={{ fontSize: 8, padding: '5px' }}>申请权限</div>
        <div className="pv-btn pv-btn--ghost mt-2 w-full justify-center" style={{ fontSize: 7.5, padding: '5px' }}>返回首页</div>
      </div>
      <p className="pb-4 text-center text-[5.5px] pv-muted">错误码 403 · AUTH_DENIED</p>
    </div>
  ),
}
