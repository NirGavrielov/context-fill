import { atom, read, update } from 'claude-code'
import type { Register, SessionContextUsage } from 'claude-code'

import type { Fill } from '../types'

const fill = atom({ plugin: 'context-fill', key: 'fill' } as const, null)

export const label = (f: Fill) =>
  `${f.percent}% · ${f.tokens >= 1e6 ? `${(f.tokens / 1e6).toFixed(1)}M` : `${Math.round(f.tokens / 1e3)}k`}`

// Green at empty, yellow at half, red when full.
export function heat(percent: number): string {
  const p = Math.min(Math.max(percent, 0), 100) / 100
  const hex = (n: number) => Math.round(n).toString(16).padStart(2, '0')
  return `#${hex(p < 0.5 ? 255 * p * 2 : 255)}${hex(p < 0.5 ? 200 : 200 * (1 - p) * 2)}00`
}

const toFill = (c: SessionContextUsage): Fill | null =>
  c.percent === undefined || c.tokens === undefined ? null : { tokens: c.tokens, percent: c.percent }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    $.ui.status(undefined)
    const c = (await $.session.usage()).context
    await update($, fill, () => toFill(c))
    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    const f = toFill(e.context)
    if (f) await update($, fill, () => f)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const f = await read($, fill)
    if (e.props.hasSurvey || f === null) return next(e)
    const { Text } = $.ui.resolve(e)
    return <Text color={heat(f.percent)}>{label(f)}</Text>
  })
}
