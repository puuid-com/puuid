import { expect, it } from 'vitest'

import { FOLD_KEEP, FOLD_OVER, parseChangelog } from './changelog'

it('continues a folded zero-based list at the next number', () => {
  const items = Array.from(
    { length: FOLD_OVER + 1 },
    (_, i) => `${i}. Change ${i}`,
  )
  const [entry] = parseChangelog(
    `## [1.0.0] - 2026-12-18\n\n${items.join('\n')}`,
  )
  expect(entry.more?.html).toContain(`<ol start="${FOLD_KEEP}">`)
})
