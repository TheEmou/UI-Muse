import { Check, Monitor, Smartphone } from 'lucide-react'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { cn } from '@/lib/utils'

export type WizardPlatform = 'web' | 'app'

interface PlatformStepProps {
  platform: WizardPlatform | null
  onChange: (platform: WizardPlatform) => void
}

const options: {
  id: WizardPlatform
  title: string
  desc: string
  points: string[]
  icon: typeof Monitor
}[] = [
  {
    id: 'web',
    title: 'Web 端',
    desc: '桌面优先，一屏能放更多信息；向下兼容平板与手机断点。',
    points: ['1280 / 768 断点', 'hover 与右键菜单', '表格、侧边导航'],
    icon: Monitor,
  },
  {
    id: 'app',
    title: '移动端',
    desc: '手机优先，单手可达；所有示例按手机比例（9:19.5）展示。',
    points: ['44px 以上触摸区', '底部安全区、手势返回', '全宽表单、底部操作栏'],
    icon: Smartphone,
  },
]

/** 第 1 步：端是后面所有判断的前提，必须显式选一个，不给「两端都要」这种模糊选项 */
export function PlatformStep({ platform, onChange }: PlatformStepProps) {
  return (
    <section>
      <h1 className="text-[24px] font-semibold tracking-tight text-ink">先定做在哪一端</h1>
      <p className="mt-2 text-[13px] text-muted">
        端决定组件范围、断点和示例的展示比例，必须先选一个。选移动端后，后面每一步的预览都会装进手机屏幕里看。
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const active = platform === option.id
          const Icon = option.icon
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              aria-pressed={active}
              className={cn(
                'group overflow-hidden rounded-2xl border text-left transition',
                active
                  ? 'border-accent bg-accent-soft/30 shadow-lift ring-1 ring-accent/25'
                  : 'border-line bg-surface hover:border-accent/40 hover:shadow-card',
              )}
            >
              <span className="relative flex h-[220px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-3">
                {option.id === 'web' ? (
                  <span className="block w-full overflow-hidden rounded-lg border border-line bg-surface shadow-card">
                    <span className="flex h-6 items-center gap-1 border-b border-line bg-elevated px-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-faint/50" />
                      <span className="h-1.5 w-1.5 rounded-full bg-faint/50" />
                      <span className="h-1.5 w-1.5 rounded-full bg-faint/50" />
                      <span className="ml-2 h-3 flex-1 rounded-full bg-canvas" />
                    </span>
                    <span className="block h-[176px]">
                      <PreviewThumb kind="pattern" id="list" />
                    </span>
                  </span>
                ) : (
                  <span className="block h-full">
                    <PreviewThumb kind="pattern" id="list" device="mobile" />
                  </span>
                )}
                {active && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                    <Check size={11} />
                  </span>
                )}
              </span>
              <span className="block p-3.5">
                <span className="flex items-center gap-1.5">
                  <Icon size={14} className={active ? 'text-accent' : 'text-muted'} />
                  <span className="text-[14px] font-semibold text-ink">{option.title}</span>
                </span>
                <span className="mt-1 block text-[11.5px] leading-5 text-muted">{option.desc}</span>
                <span className="mt-2 flex flex-wrap gap-1">
                  {option.points.map((point) => (
                    <span key={point} className="chip !px-1.5 !py-0.5 !text-[9.5px]">
                      {point}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {!platform && (
        <p className="mt-3 text-[11px] text-faint">选一个才能继续，后面所有组件范围和预览比例都跟着它走。</p>
      )}
    </section>
  )
}
