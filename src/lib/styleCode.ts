import type { DesignStyle, StyleTokens } from '@/types'
import { semanticCssVariables, semanticTailwindColors } from '@/lib/semanticColor'

/** 预览与代码导出共享的唯一一套令牌映射。 */
export const styleCssVariableMap = {
  radius: '--pv-radius',
  radiusSm: '--pv-radius-sm',
  radiusLg: '--pv-radius-lg',
  borderWidth: '--pv-border-w',
  surface: '--pv-surface',
  surface2: '--pv-surface-2',
  line: '--pv-line',
  fg: '--pv-fg',
  muted: '--pv-muted',
  primary: '--pv-primary',
  primarySoft: '--pv-primary-soft',
  onPrimary: '--pv-on-primary',
  success: '--pv-success',
  warning: '--pv-warning',
  danger: '--pv-danger',
  info: '--pv-info',
  shadow: '--pv-shadow',
  shadowLg: '--pv-shadow-lg',
  buttonBg: '--pv-btn-bg',
  buttonFg: '--pv-btn-fg',
  shadowButton: '--pv-shadow-btn',
  fieldShadow: '--pv-field-shadow',
  blur: '--pv-blur',
  font: '--pv-font',
  fontHead: '--pv-font-head',
  letterSpacing: '--pv-letter',
} as const satisfies Record<keyof StyleTokens, string>

export function getStyleCssVariables(tokens: StyleTokens): Record<string, string> {
  const base = Object.fromEntries(
    (Object.keys(styleCssVariableMap) as (keyof StyleTokens)[]).map((key) => [styleCssVariableMap[key], tokens[key]]),
  )
  // 语义色的 hover / active / soft / border 不单独存数据，统一由基准色现算
  return { ...base, ...semanticCssVariables(tokens) }
}

/** 不额外维护第二套颜色：辅助色使用主色的浅色容器，背景使用次级表面。 */
export function deriveColorPalette(tokens: StyleTokens): DesignStyle['colorPalette'] {
  return {
    primary: tokens.primary,
    secondary: tokens.primarySoft,
    background: tokens.surface2,
    surface: tokens.surface,
    text: tokens.fg,
  }
}

const cssDeclarations = (tokens: StyleTokens, indent = '  ') =>
  Object.entries(getStyleCssVariables(tokens))
    .map(([name, value]) => `${indent}${name}: ${value};`)
    .join('\n')

export function buildCssVariables(style: DesignStyle): string {
  return `/* ${style.name} · ${style.nameEn} — generated from style.tokens */\n:root {\n${cssDeclarations(style.tokens)}\n}`
}

export function buildTailwindConfig(style: DesignStyle): string {
  const { tokens } = style
  const blurValue = tokens.blur.match(/\bblur\(([^)]+)\)/)?.[1]
  const saturateValue = tokens.blur.match(/\bsaturate\(([^)]+)\)/)?.[1]
  const config = {
    theme: {
      extend: {
        colors: {
          style: {
            surface: tokens.surface,
            surface2: tokens.surface2,
            line: tokens.line,
            fg: tokens.fg,
            muted: tokens.muted,
            primary: tokens.primary,
            primarySoft: tokens.primarySoft,
            onPrimary: tokens.onPrimary,
            ...semanticTailwindColors(tokens),
            button: {
              DEFAULT: tokens.buttonBg,
              fg: tokens.buttonFg,
            },
          },
        },
        borderRadius: {
          style: {
            DEFAULT: tokens.radius,
            sm: tokens.radiusSm,
            lg: tokens.radiusLg,
          },
        },
        borderWidth: { style: tokens.borderWidth },
        boxShadow: {
          style: {
            DEFAULT: tokens.shadow,
            lg: tokens.shadowLg,
            button: tokens.shadowButton,
            field: tokens.fieldShadow,
          },
        },
        ...(blurValue ? { backdropBlur: { style: blurValue } } : {}),
        ...(saturateValue ? { backdropSaturate: { style: saturateValue } } : {}),
        fontFamily: { style: tokens.font, heading: tokens.fontHead },
        letterSpacing: { style: tokens.letterSpacing },
      },
    },
  }

  return `/** ${style.name} · 将 theme.extend 合并到现有 Tailwind 配置 */\nexport default ${JSON.stringify(config, null, 2)}`
}

export function buildStyleJson(style: DesignStyle): string {
  return JSON.stringify(style, null, 2)
}

const buttonCss = (tokens: StyleTokens) => `.ui-muse-button {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 10px 18px;
  border: ${tokens.borderWidth} solid transparent;
  border-radius: var(--pv-radius);
  background: var(--pv-btn-bg);
  color: var(--pv-btn-fg);
  box-shadow: var(--pv-shadow-btn);
  font-family: var(--pv-font);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: var(--pv-letter);
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
}

.ui-muse-button:hover {
  box-shadow: var(--pv-shadow-lg);
}

.ui-muse-button:active {
  transform: translateY(1px);
}

.ui-muse-button:focus-visible {
  outline: 3px solid var(--pv-primary);
  outline-offset: 3px;
}

.ui-muse-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  box-shadow: none;
}`

export function buildButtonHtml(style: DesignStyle): string {
  return `<!-- ${style.name} · 原生 Button 静态样式，不含提交、加载或业务逻辑 -->
<style>
:root {
${cssDeclarations(style.tokens, '  ')}
}

${buttonCss(style.tokens)}
</style>

<button type="button" class="ui-muse-button">开始使用</button>`
}

export function buildButtonReact(style: DesignStyle): string {
  const css = `:root {\n${cssDeclarations(style.tokens, '  ')}\n}\n\n${buttonCss(style.tokens)}`
  return `import type { ButtonHTMLAttributes } from 'react'

// 仅封装原生 button；加载、图标、提交与业务状态请由调用方按需实现。
const buttonCss = ${JSON.stringify(css)}

export function StyleButton({
  type = 'button',
  disabled = false,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <>
      <style>{buttonCss}</style>
      <button
        {...props}
        type={type}
        disabled={disabled}
        className={['ui-muse-button', className].filter(Boolean).join(' ')}
      />
    </>
  )
}`
}

export type StyleCodeFormatId = 'css' | 'tailwind' | 'json' | 'html' | 'react'

export interface StyleCodeFormat {
  id: StyleCodeFormatId
  label: string
  labelEn: string
  fileSuffix: string
  mime: string
  build: (style: DesignStyle) => string
}

export const styleCodeFormats: StyleCodeFormat[] = [
  { id: 'css', label: 'CSS Variables', labelEn: 'CSS Variables', fileSuffix: 'tokens.css', mime: 'text/css;charset=utf-8', build: buildCssVariables },
  { id: 'tailwind', label: 'Tailwind 配置', labelEn: 'Tailwind config', fileSuffix: 'tailwind.config.js', mime: 'text/javascript;charset=utf-8', build: buildTailwindConfig },
  { id: 'json', label: 'JSON', labelEn: 'JSON', fileSuffix: 'style.json', mime: 'application/json;charset=utf-8', build: buildStyleJson },
  { id: 'html', label: 'Button HTML', labelEn: 'Button HTML', fileSuffix: 'button.html', mime: 'text/html;charset=utf-8', build: buildButtonHtml },
  { id: 'react', label: 'Button React', labelEn: 'Button React', fileSuffix: 'button.tsx', mime: 'text/plain;charset=utf-8', build: buildButtonReact },
]

export function buildStyleCode(formatId: StyleCodeFormatId, style: DesignStyle): string {
  return (styleCodeFormats.find((format) => format.id === formatId) ?? styleCodeFormats[0]).build(style)
}
