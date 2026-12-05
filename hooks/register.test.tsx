import { expect, test } from 'claude-code/testing'
import { heat, label } from './register'

test('label is the percentage and the token count', () => {
  expect(label({ percent: 42, tokens: 84000 })).toBe('42% · 84k')
  expect(label({ percent: 100, tokens: 1000000 })).toBe('100% · 1.0M')
})

test('heat runs green to yellow to red', () => {
  expect(heat(0)).toBe('#00c800')
  expect(heat(50)).toBe('#ffc800')
  expect(heat(100)).toBe('#ff0000')
  expect(heat(130)).toBe('#ff0000')
})
