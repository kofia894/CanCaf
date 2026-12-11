import { existsSync } from 'node:fs'
import path from 'node:path'
import { CURRENT_LIT_EDITION } from './litEdition'

/**
 * Public path of the current edition's flyer, or null if it hasn't been added
 * to /public yet. Pages render a text-only layout when this is null, so the
 * site can go live before the artwork is final.
 */
export function resolveLitFlyer(): string | null {
  return (
    CURRENT_LIT_EDITION.flyerCandidates.find((candidate) =>
      existsSync(path.join(process.cwd(), 'public', candidate.replace(/^\//, '')))
    ) ?? null
  )
}
