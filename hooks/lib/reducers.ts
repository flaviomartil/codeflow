export type TrimNotice = 'auto' | 'on' | 'off'

const KNOWN_REDUCER_TOOLS: readonly RegExp[] = [/^mcp__.*token-saver.*__tk_raw$/]

export function resolveTrimNotice(value: unknown): TrimNotice {
  return value === 'on' || value === 'off' ? value : 'auto'
}

export function hasOtherReducer(toolNames: readonly string[]): boolean {
  return toolNames.some(name => KNOWN_REDUCER_TOOLS.some(pattern => pattern.test(name)))
}
