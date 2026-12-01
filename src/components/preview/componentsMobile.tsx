import { Check, ChevronDown, ChevronRight, Search } from 'lucide-react'

/**
 * 移动端组件预览：不是把桌面组件塞进手机壳，而是按 App 的交互形态重画。
 * 下拉 → 底部选择面板，弹窗 → 居中对话框，分页 → 底部加载条，表格 → 卡片列表。
 */
const frame = 'pv-panel relative w-[200px] overflow-hidden'
const line = 'pv-skel h-1.5 rounded-full'

const Sheet = ({ title, children, action = '完成' }: { title: string; children: React.ReactNode; action?: string }) => (
  <div className={`${frame}`}>
    <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
      <span className="text-[7px] pv-muted">取消</span>
      <span className="text-[7.5px] font-semibold">{title}</span>
      <span className="text-[7px] font-semibold" style={{ color: 'var(--pv-primary)' }}>{action}</span>
    </div>
    {children}
  </div>
)

const Field = ({ label, value, chevron = true }: { label: string; value?: string; chevron?: boolean }) => (
  <div className="flex items-center gap-2 px-3 py-2">
    <span className="w-14 shrink-0 text-[7px] pv-muted">{label}</span>
    <span className="flex-1 text-[7.5px]">{value ?? ''}</span>
    {chevron && <ChevronRight size={9} className="pv-muted" />}
  </div>
)

export const mobileComponentPreviews: Record<string, () => JSX.Element> = {
  select: () => (
    <div className="space-y-2">
      <div className={frame}>
        <div className="border-b" style={{ borderColor: 'var(--pv-line)' }}>
          <Field label="所属部门" value="产品设计部" />
          <Field label="汇报对象" value="周琦" />
        </div>
        <p className="px-3 pb-1.5 pt-2 text-[6px] pv-muted">选择部门</p>
      </div>
      <Sheet title="选择部门">
        <div className="px-2 py-1.5">
          {['产品设计部', '研发中心', '市场部', '财务部'].map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-md px-2 py-1.5 text-[7.5px]"
              style={index === 0 ? { background: 'var(--pv-primary-soft)', color: 'var(--pv-primary)' } : undefined}
            >
              {item}
              {index === 0 && <Check size={9} />}
            </div>
          ))}
        </div>
      </Sheet>
    </div>
  ),

  dropdown: () => (
    <div className={frame}>
      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-[8px] font-semibold">项目设置</span>
        <span className="pv-chip" style={{ fontSize: 6 }}>
          更多 <ChevronDown size={7} />
        </span>
      </div>
      {/* 手机上的下拉不是浮层菜单，而是从底部升起的操作面板 */}
      <div style={{ background: 'var(--pv-surface-2)' }} className="px-3 py-2">
        <div className={line} style={{ width: '82%' }} />
        <div className={`${line} mt-1.5`} style={{ width: '64%' }} />
      </div>
      <div className="border-t" style={{ borderColor: 'var(--pv-line)', background: 'var(--pv-surface-2)' }}>
        <div className="flex items-center justify-between px-3 py-1.5 text-[6.5px] pv-muted">
          <span>重命名</span>
        </div>
      </div>
      <div className="mt-1 px-2 py-1.5">
        {['复制项目', '导出数据', '归档项目'].map((item) => (
          <div key={item} className="border-b py-2 text-center text-[8px]" style={{ borderColor: 'var(--pv-line)' }}>
            {item}
          </div>
        ))}
        <div className="mt-1 rounded-md py-2 text-center text-[8px] font-semibold" style={{ background: 'var(--pv-surface-2)' }}>
          取消
        </div>
      </div>
    </div>
  ),

  menu: () => (
    <div className={`${frame} flex`}>
      <div className="relative flex-1">
        <div className="px-3 py-2">
          <span className="text-[8px] font-semibold">工作台</span>
        </div>
        <div className="space-y-1.5 px-3">
          <div className={line} style={{ width: '78%' }} />
          <div className={line} style={{ width: '60%' }} />
          <div className={line} style={{ width: '70%' }} />
        </div>
        {/* 侧滑抽屉盖住内容，这是手机上的主菜单形态 */}
        <div className="absolute inset-0" style={{ background: 'rgb(0 0 0 / .28)' }} />
      </div>
      <div className="w-[124px] border-l py-2" style={{ borderColor: 'var(--pv-line)', background: 'var(--pv-surface)' }}>
        <div className="flex items-center gap-1.5 px-2.5 pb-2">
          <span className="pv-avatar h-5 w-5 text-[6px]">林</span>
          <span className="text-[7.5px] font-semibold">林一</span>
        </div>
        {['工作台', '我的项目', '审批中心', '设置'].map((item, index) => (
          <div
            key={item}
            className="px-2.5 py-1.5 text-[7px]"
            style={index === 0 ? { color: 'var(--pv-primary)', fontWeight: 600, background: 'var(--pv-primary-soft)' } : undefined}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  ),

  tabs: () => (
    <div className={frame}>
      <div className="flex border-b" style={{ borderColor: 'var(--pv-line)' }}>
        {['概览', '任务', '动态', '设置'].map((tab, index) => (
          <div key={tab} className="flex-1 py-2 text-center text-[7.5px]" style={index === 0 ? { fontWeight: 600, color: 'var(--pv-primary)' } : { color: 'var(--pv-muted)' }}>
            {tab}
            {index === 0 && <span className="mx-auto mt-1 block h-0.5 w-5 rounded-full" style={{ background: 'var(--pv-primary)' }} />}
          </div>
        ))}
      </div>
      <div className="space-y-1.5 p-3">
        {/* 分段内容区，切换后原地替换，不做整页跳转 */}
        <div className="pv-surface-box p-2">
          <div className="flex items-center justify-between text-[7px]">
            <span>本周进度</span>
            <span style={{ color: 'var(--pv-primary)' }}>62%</span>
          </div>
          <div className="pv-track mt-1.5 h-1.5">
            <div className="h-full rounded-full" style={{ width: '62%', background: 'var(--pv-primary)' }} />
          </div>
        </div>
        <div className={`${line}`} style={{ width: '88%' }} />
        <div className={line} style={{ width: '72%' }} />
      </div>
    </div>
  ),

  steps: () => (
    <div className={`${frame} px-3 py-2.5`}>
      {/* 手机上步骤条竖向排列，横向 4 段在 375 宽里放不下 */}
      <div className="relative pl-5">
        <span className="absolute bottom-2 left-[7px] top-2 w-px" style={{ background: 'var(--pv-line)' }} />
        {[
          { name: '填写信息', meta: '09:12 完成', done: true },
          { name: '主管审批', meta: '10:24 完成', done: true },
          { name: '财务审核', meta: '进行中', done: false },
          { name: '完成', meta: '', done: false },
        ].map((step, index) => (
          <div key={step.name} className="relative mb-2.5 last:mb-0">
            <span
              className="absolute -left-5 top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[5.5px]"
              style={{
                background: step.done ? 'var(--pv-primary)' : 'var(--pv-surface-2)',
                color: step.done ? 'white' : 'var(--pv-muted)',
              }}
            >
              {step.done ? <Check size={7} /> : index + 1}
            </span>
            <p className="text-[7.5px] font-medium" style={step.done ? undefined : { color: 'var(--pv-muted)' }}>{step.name}</p>
            {step.meta && <p className="mt-0.5 text-[6px] pv-muted">{step.meta}</p>}
          </div>
        ))}
      </div>
    </div>
  ),

  modal: () => (
    <div className={`${frame} relative`} style={{ height: 148 }}>
      <div className="space-y-1.5 px-3 py-2 opacity-40">
        <div className={line} style={{ width: '80%' }} />
        <div className={line} style={{ width: '62%' }} />
        <div className={line} style={{ width: '70%' }} />
      </div>
      {/* 手机上的对话框居中、窄于屏宽，遮罩盖满整屏 */}
      <div className="absolute inset-0 flex items-center justify-center px-6" style={{ background: 'rgb(0 0 0 / .32)' }}>
        <div className="w-full p-3 text-center" style={{ background: 'var(--pv-surface)', borderRadius: 'var(--pv-radius-lg)' }}>
          <p className="text-[8.5px] font-semibold">删除这个项目？</p>
          <p className="mt-1 text-[6.5px] leading-3 pv-muted">删除后 30 天内可在回收站恢复。</p>
          <div className="mt-2.5 flex gap-2">
            <div className="pv-btn pv-btn--ghost flex-1 justify-center" style={{ fontSize: 7, padding: '4px' }}>取消</div>
            <div className="pv-btn flex-1 justify-center" style={{ fontSize: 7, padding: '4px' }}>删除</div>
          </div>
        </div>
      </div>
    </div>
  ),

  datepicker: () => (
    <div className={frame}>
      <div className="border-b" style={{ borderColor: 'var(--pv-line)' }}>
        <Field label="开始日期" value="2026-12-01" />
      </div>
      <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
        <span className="text-[7px] pv-muted">取消</span>
        <span className="text-[7.5px] font-semibold">选择日期</span>
        <span className="text-[7px] font-semibold" style={{ color: 'var(--pv-primary)' }}>确定</span>
      </div>
      {/* 底部滚轮，不是桌面日历 */}
      <div className="relative flex h-[92px] items-center overflow-hidden px-2">
        <span className="pointer-events-none absolute inset-x-1 top-1/2 h-6 -translate-y-1/2 rounded-md" style={{ background: 'var(--pv-primary-soft)' }} />
        {[
          ['2025', '2026', '2027', '2028'],
          ['10', '11', '12', '01'],
          ['29', '30', '01', '02'],
        ].map((column, index) => (
          <div key={index} className="relative z-10 flex-1 space-y-2 text-center text-[7px]" style={{ color: 'var(--pv-muted)' }}>
            {column.map((value, rowIndex) => (
              <div
                key={`${column[0]}-${value}`}
                style={rowIndex === 1 ? { color: 'var(--pv-fg)', fontWeight: 600, fontSize: 8.5 } : undefined}
              >
                {value}
                {index === 0 && rowIndex === 1 ? ' 年' : index === 1 && rowIndex === 1 ? ' 月' : index === 2 && rowIndex === 1 ? ' 日' : ''}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  ),

  cascader: () => (
    <div className={frame}>
      <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
        <span className="text-[7px] pv-muted">取消</span>
        <span className="text-[7.5px] font-semibold">选择地区</span>
        <span className="text-[7px] font-semibold" style={{ color: 'var(--pv-primary)' }}>下一步</span>
      </div>
      {/* 手机上级联是两列并排 + 逐级推进，不是横向弹出的树 */}
      <div className="flex divide-x" style={{ borderColor: 'var(--pv-line)' }}>
        <div className="w-1/2 py-1">
          {['辽宁省', '吉林省', '黑龙江省', '北京市'].map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between px-2 py-1.5 text-[7px]"
              style={index === 0 ? { background: 'var(--pv-surface-2)', fontWeight: 600 } : undefined}
            >
              {item}
              {index === 0 && <ChevronRight size={8} className="pv-muted" />}
            </div>
          ))}
        </div>
        <div className="w-1/2 py-1">
          {['沈阳市', '大连市', '鞍山市', '抚顺市'].map((item, index) => (
            <div key={item} className="flex items-center justify-between px-2 py-1.5 text-[7px]" style={index === 0 ? { color: 'var(--pv-primary)' } : undefined}>
              {item}
              {index === 0 && <Check size={8} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  tree: () => (
    <div className={`${frame} py-1.5`}>
      {/* 手机上树形结构靠缩进 + 展开箭头，不显示连接线 */}
      {[
        { name: '设计中心', depth: 0, open: true },
        { name: '产品设计部', depth: 1, open: true },
        { name: '交互组', depth: 2, open: false },
        { name: '视觉组', depth: 2, open: false },
        { name: '研发中心', depth: 0, open: false },
      ].map((node) => (
        <div
          key={node.name}
          className="flex items-center gap-1 py-1 text-[7.5px]"
          style={{ paddingLeft: 10 + node.depth * 12 }}
        >
          {node.depth < 2 ? (
            <ChevronRight size={8} className="pv-muted" style={node.open ? { transform: 'rotate(90deg)' } : undefined} />
          ) : (
            <span className="h-3 w-3 rounded-[3px] border" style={{ borderColor: 'var(--pv-line)' }} />
          )}
          {node.name}
        </div>
      ))}
    </div>
  ),

  collapse: () => (
    <div className={`${frame} divide-y`} style={{ borderColor: 'var(--pv-line)' }}>
      {[
        { title: '基础信息', open: true },
        { title: '权限设置', open: false },
        { title: '高级选项', open: false },
      ].map((item) => (
        <div key={item.title}>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-[7.5px] font-medium">{item.title}</span>
            <ChevronDown size={9} className="pv-muted" style={item.open ? { transform: 'rotate(180deg)' } : undefined} />
          </div>
          {item.open && (
            <div className="space-y-1.5 px-3 pb-2">
              <div className={line} style={{ width: '86%' }} />
              <div className={line} style={{ width: '64%' }} />
            </div>
          )}
        </div>
      ))}
    </div>
  ),

  list: () => (
    <div className={frame}>
      <div className="flex items-center gap-1.5 px-3 py-2">
        <div className="pv-field flex-1" style={{ fontSize: 6.5, padding: '3px 6px' }}>
          <Search size={7} /> 搜索
        </div>
      </div>
      {[0, 1, 2].map((index) => (
        <div key={index} className="flex items-center gap-2 border-t px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
          <span className="pv-avatar h-5 w-5 text-[6px]">{['林', '周', '陈'][index]}</span>
          <div className="min-w-0 flex-1">
            <div className={line} style={{ width: '70%' }} />
            <div className={`${line} mt-1`} style={{ width: '45%' }} />
          </div>
          <ChevronRight size={9} className="pv-muted" />
        </div>
      ))}
    </div>
  ),

  usercenter: () => (
    <div className={`${frame} pb-2`}>
      {/* 手机的个人中心是单列：头部资料 + 数据 + 分组入口，没有左侧导航 */}
      <div className="flex items-center gap-2.5 px-3 py-3" style={{ background: 'var(--pv-primary-soft)' }}>
        <span className="pv-avatar h-8 w-8 text-[9px]">林</span>
        <div className="min-w-0 flex-1">
          <p className="text-[8.5px] font-semibold">林一</p>
          <p className="mt-0.5 text-[6px] pv-muted">产品设计部 · 设计系统负责人</p>
        </div>
        <ChevronRight size={9} style={{ color: 'var(--pv-primary)' }} />
      </div>
      <div className="flex border-b px-1 py-2 text-center" style={{ borderColor: 'var(--pv-line)' }}>
        {[
          ['收藏', '12'],
          ['配方', '4'],
          ['足迹', '28'],
        ].map(([label, value]) => (
          <div key={label} className="flex-1">
            <p className="text-[8px] font-semibold">{value}</p>
            <p className="text-[5.5px] pv-muted">{label}</p>
          </div>
        ))}
      </div>
      {['我的配方', '收藏夹', '通知设置', '账号与安全'].map((item, index) => (
        <div
          key={item}
          className="flex items-center justify-between px-3 py-1.5 text-[7.5px]"
          style={index === 0 ? undefined : { borderTop: '1px solid var(--pv-line)' }}
        >
          {item}
          <ChevronRight size={9} className="pv-muted" />
        </div>
      ))}
    </div>
  ),

  card: () => (
    <div className={`${frame} space-y-2 p-2.5`}>
      {/* 手机上的卡片默认通栏，不做多列瀑布 */}
      {[0, 1].map((index) => (
        <div key={index} className="pv-surface-box overflow-hidden">
          <div className="h-9" style={{ background: index === 0 ? 'var(--pv-primary-soft)' : 'var(--pv-surface-2)' }} />
          <div className="p-2">
            <div className={line} style={{ width: '62%' }} />
            <div className={`${line} mt-1`} style={{ width: '88%' }} />
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="pv-avatar h-3.5 w-3.5 text-[5px]">林</span>
              <span className="text-[5.5px] pv-muted">2 小时前</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  ),

  drawer: () => (
    <div className={`${frame} relative`} style={{ height: 148 }}>
      <div className="space-y-1.5 px-3 py-2 opacity-40">
        <div className={line} style={{ width: '74%' }} />
        <div className={line} style={{ width: '58%' }} />
        <div className={line} style={{ width: '66%' }} />
      </div>
      {/* 手机上的抽屉从底部升起，占屏幕下半部分 */}
      <div className="absolute inset-0" style={{ background: 'rgb(0 0 0 / .28)' }} />
      <div className="absolute inset-x-0 bottom-0">
        <div className="rounded-t-xl px-3 pb-2 pt-2" style={{ background: 'var(--pv-surface)' }}>
          <span className="mx-auto mb-2 block h-1 w-8 rounded-full" style={{ background: 'var(--pv-line)' }} />
          <p className="text-[8.5px] font-semibold">筛选条件</p>
          <div className="mt-1.5 space-y-1.5">
            <div className="flex items-center justify-between text-[7px]">
              <span className="pv-muted">类型</span>
              <span className="pv-chip" style={{ fontSize: 6 }}>全部</span>
            </div>
            <div className="flex items-center justify-between text-[7px]">
              <span className="pv-muted">状态</span>
              <span className="pv-chip" style={{ fontSize: 6 }}>进行中</span>
            </div>
          </div>
          <div className="pv-btn mt-2 w-full justify-center" style={{ fontSize: 7.5, padding: '5px' }}>查看 24 个结果</div>
        </div>
      </div>
    </div>
  ),

  timepicker: () => (
    <div className={frame}>
      <div className="border-b" style={{ borderColor: 'var(--pv-line)' }}>
        <Field label="提醒时间" value="09:30" />
      </div>
      <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: 'var(--pv-line)' }}>
        <span className="text-[7px] pv-muted">取消</span>
        <span className="text-[7.5px] font-semibold">选择时间</span>
        <span className="text-[7px] font-semibold" style={{ color: 'var(--pv-primary)' }}>确定</span>
      </div>
      {/* 时/分双列滚轮 */}
      <div className="relative flex h-[92px] items-center overflow-hidden px-6">
        <span className="pointer-events-none absolute inset-x-2 top-1/2 h-6 -translate-y-1/2 rounded-md" style={{ background: 'var(--pv-primary-soft)' }} />
        {[
          ['08', '09', '10', '11'],
          ['00', '15', '30', '45'],
        ].map((column, index) => (
          <div key={index} className="relative z-10 flex-1 space-y-2 text-center text-[7px]" style={{ color: 'var(--pv-muted)' }}>
            {column.map((value, rowIndex) => (
              <div key={value} style={rowIndex === 1 ? { color: 'var(--pv-fg)', fontWeight: 600, fontSize: 8.5 } : undefined}>
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  ),
}
