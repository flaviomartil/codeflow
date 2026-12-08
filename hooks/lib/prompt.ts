import type { Limits } from './limits'

export function operationsSection(limits: Limits, trimNotice = true): string {
  const trimLines = [
    'Read and search results that the mod recognizes may be reduced',
    `to ${limits.maxFileLines} lines, ${limits.maxListItems} entries or ${limits.maxToolResultChars} characters.`,
  ]
  return [
    'Codeflow is active. In tasks with many calls, use targeted searches,',
    'process data locally and return the counts and evidence you need.',
    'Group independent steps when the executor allows it. If native Code',
    'Mode is available, reuse state from one block in another.',
    'For batch edits, check the real diff and run the tests.',
    'Permissions and project instructions still apply.',
    ...(trimNotice ? trimLines : []),
    'When the output indicates truncation, read a section with offset or refine the search.',
  ].join('\n')
}
