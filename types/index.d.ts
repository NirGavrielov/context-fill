export type Fill = { tokens: number; percent: number }

declare module 'claude-code' {
  interface PluginState {
    'context-fill': { fill: Fill | null }
  }
}
