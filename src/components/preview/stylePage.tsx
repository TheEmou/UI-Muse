import type { PreviewDevice } from './device'
import { m } from '@/i18n/mockCopy'

/**
 * 风格整页预览：一个「工作台」页面的迷你版，把配色、圆角、字阶、阴影、密度一次性摊开。
 * 只做示意不承载内容，尺寸固定，交给 PreviewFrame 的 fit 缩放。
 */

const stat = (value: string, label: string) => (
  <div
    key={label}
    className="flex-1 px-1.5 py-1"
    style={{ background: 'var(--pv-surface-2)', borderRadius: 'var(--pv-radius-sm)', border: '1px solid var(--pv-line)' }}
  >
    <p className="text-[9px] font-semibold leading-none">{value}</p>
    <p className="mt-0.5 text-[5.5px] pv-muted">{label}</p>
  </div>
)

const StatusChip = ({ text, tone = 'soft' }: { text: string; tone?: 'soft' | 'primary' }) => (
  <span
    className="rounded px-1 py-[1px] text-[5.5px]"
    style={
      tone === 'primary'
        ? { background: 'var(--pv-primary-soft)', color: 'var(--pv-primary)', fontWeight: 600 }
        : { border: '1px solid var(--pv-line)', color: 'var(--pv-muted)' }
    }
  >
    {text}
  </span>
)

/** 桌面：左侧导航 + 主区，三张指标卡 + 一张表格 */
function DesktopPage() {
  const nav = [m('工作台', 'Workspace'), m('项目', 'Projects'), m('审批', 'Approvals'), m('成员', 'Members'), m('设置', 'Settings')]
  const rows: Array<[string, string, string]> = [
    [m('设计系统升级', 'Design system upgrade'), m('进行中', 'In progress'), '11/12'],
    [m('移动端改版', 'Mobile redesign'), m('待审核', 'In review'), '11/13'],
    [m('官网升级', 'Website refresh'), m('已完成', 'Done'), '11/14'],
  ]

  return (
    <div
      className="pv-panel w-[292px] overflow-hidden"
      style={{ boxShadow: 'var(--pv-shadow-lg)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div
        className="flex items-center gap-1.5 px-2.5 py-[6px]"
        style={{ borderBottom: '1px solid var(--pv-line)', background: 'var(--pv-surface-2)' }}
      >
        <span className="h-3 w-3 rounded-[3px]" style={{ background: 'var(--pv-primary)' }} />
        <span className="text-[8px] font-semibold" style={{ fontFamily: 'var(--pv-font-head)', letterSpacing: 'var(--pv-letter)' }}>
          UM Studio
        </span>
        <div className="pv-field ml-auto" style={{ padding: '1px 6px', fontSize: 6.5, boxShadow: 'none' }}>
          {m('搜索项目', 'Search projects')}
        </div>
        <span className="pv-avatar h-[14px] w-[14px] text-[5px]">{m('林', 'L')}</span>
      </div>

      <div className="flex">
        <div className="w-[56px] shrink-0 px-1.5 py-1.5" style={{ borderRight: '1px solid var(--pv-line)' }}>
          {nav.map((item, index) => (
            <div
              key={item}
              className="mb-[3px] px-1.5 py-[3px] text-[6.5px]"
              style={
                index === 0
                  ? {
                      background: 'var(--pv-primary-soft)',
                      color: 'var(--pv-primary)',
                      fontWeight: 600,
                      borderRadius: 'var(--pv-radius-sm)',
                    }
                  : { color: 'var(--pv-muted)', borderRadius: 'var(--pv-radius-sm)' }
              }
            >
              {item}
            </div>
          ))}
        </div>

        <div className="min-w-0 flex-1 p-2">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold" style={{ fontFamily: 'var(--pv-font-head)' }}>
              {m('本周概览', 'This week')}
            </span>
            <span className="pv-btn" style={{ padding: '2px 7px', fontSize: 6.5 }}>
              {m('新建', 'New')}
            </span>
          </div>

          <div className="mt-1.5 flex gap-1.5">
            {stat('24', m('进行中', 'In progress'))}
            {stat('8', m('待审核', 'In review'))}
            {stat('96%', m('按期率', 'On time'))}
          </div>

          <div className="mt-1.5 overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
            {rows.map(([name, status, date], index) => (
              <div
                key={name}
                className="flex items-center gap-1.5 px-1.5 py-[4px]"
                style={index === 0 ? { borderBottom: '1px solid var(--pv-line)' } : undefined}
              >
                <span className="text-[6.5px]">{name}</span>
                <span className="ml-auto">
                  <StatusChip text={status} tone={index === 0 ? 'primary' : 'soft'} />
                </span>
                <span className="w-6 text-right text-[5.5px] pv-muted">{date}</span>
              </div>
            ))}
          </div>

          <div className="mt-1.5 flex items-center gap-1.5">
            <div className="pv-track h-[3px] flex-1">
              <div className="h-full rounded-full" style={{ width: '62%', background: 'var(--pv-primary)' }} />
            </div>
            <span className="text-[5.5px] pv-muted">62%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/** 移动端：AppBar + 指标卡 + 列表 + 底部标签栏 */
function MobilePage() {
  const rows: Array<[string, string]> = [
    [m('设计系统升级', 'Design system upgrade'), m('进行中', 'In progress')],
    [m('移动端改版', 'Mobile redesign'), m('待审核', 'In review')],
    [m('官网升级', 'Website refresh'), m('已完成', 'Done')],
  ]
  const tabs = [m('工作台', 'Home'), m('项目', 'Projects'), m('审批', 'Approvals'), m('我的', 'Me')]

  return (
    <div
      className="pv-panel flex w-[200px] flex-col overflow-hidden"
      style={{ height: 356, boxShadow: 'var(--pv-shadow-lg)', borderRadius: 'var(--pv-radius-lg)' }}
    >
      <div className="flex items-center gap-1.5 px-3 pb-1.5 pt-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold" style={{ fontFamily: 'var(--pv-font-head)' }}>
            {m('工作台', 'Workspace')}
          </p>
          <p className="text-[6px] pv-muted">{m('林一 · 产品设计部', 'Lin · Product Design')}</p>
        </div>
        <span className="pv-avatar h-[18px] w-[18px] text-[6px]">{m('林', 'L')}</span>
      </div>

      <div className="px-3">
        <div className="pv-field" style={{ padding: '3px 7px', fontSize: 7 }}>
          {m('搜索项目', 'Search projects')}
        </div>
      </div>

      <div className="flex-1 px-3 pt-2">
        <div className="flex gap-1.5">
          {stat('24', m('进行中', 'In progress'))}
          {stat('8', m('待审核', 'In review'))}
        </div>

        <p className="mt-2.5 text-[7px] font-semibold">{m('最近更新', 'Recently updated')}</p>
        <div className="mt-1 overflow-hidden" style={{ border: '1px solid var(--pv-line)', borderRadius: 'var(--pv-radius-sm)' }}>
          {rows.map(([name, status], index) => (
            <div
              key={name}
              className="flex items-center gap-1.5 px-2 py-[6px]"
              style={index < rows.length - 1 ? { borderBottom: '1px solid var(--pv-line)' } : undefined}
            >
              <span className="h-3.5 w-3.5 rounded-[3px]" style={{ background: 'var(--pv-primary-soft)' }} />
              <span className="text-[6.5px]">{name}</span>
              <span className="ml-auto">
                <StatusChip text={status} tone={index === 0 ? 'primary' : 'soft'} />
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2 rounded px-2 py-1.5" style={{ background: 'var(--pv-primary-soft)' }}>
          <p className="text-[6.5px] font-semibold" style={{ color: 'var(--pv-primary)' }}>
            {m('本周按期率 96%', '96% on time this week')}
          </p>
          <div className="pv-track mt-1 h-[3px]" style={{ background: 'color-mix(in srgb, var(--pv-primary) 18%, transparent)' }}>
            <div className="h-full rounded-full" style={{ width: '96%', background: 'var(--pv-primary)' }} />
          </div>
        </div>
      </div>

      <div className="flex items-center px-1 pb-1.5 pt-1" style={{ borderTop: '1px solid var(--pv-line)' }}>
        {tabs.map((tab, index) => (
          <div key={tab} className="flex-1 text-center">
            <span
              className="mx-auto block h-3 w-3 rounded-[3px]"
              style={{ background: index === 0 ? 'var(--pv-primary)' : 'var(--pv-line)' }}
            />
            <span
              className="mt-[2px] block text-[5.5px]"
              style={index === 0 ? { color: 'var(--pv-primary)', fontWeight: 600 } : { color: 'var(--pv-muted)' }}
            >
              {tab}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function StylePagePreview({ device = 'desktop' }: { device?: PreviewDevice }) {
  return device === 'mobile' ? <MobilePage /> : <DesktopPage />
}
