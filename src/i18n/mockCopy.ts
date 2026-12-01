import { getActiveLang } from './contentLocale'

/**
 * 预览示意里的小段文案：交给调用点成对给出中英文。
 * 预览组件是无 hook 的纯函数，直接读当前生效语言即可；
 * 语言切换时页面会重渲染，示意也会跟着换。
 */
export const m = (zh: string, en: string) => (getActiveLang() === 'en' ? en : zh)
