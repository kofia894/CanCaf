/**
 * Option lists for the LIT registration form.
 *
 * Single source of truth for the client form and the server action's
 * validation, so the two can't drift apart.
 *
 * The Sanity schema at studio-cancaf/schemaTypes/litRegistrationType.ts mirrors
 * these values manually — it lives in a separate package and can't import from
 * here. If you change a list, update the schema's matching `options.list` too,
 * or Sanity will reject the write with "did not match any allowed values".
 */

export const AGE_RANGES = [
  'Under 25',
  '25 - 34',
  '35 - 44',
  '45 - 54',
  '55 and above',
] as const

// Edition 2 (health data & AI) opened LIT to all health professionals.
// The Sanity schema keeps edition 1's values too so older records stay valid.
export const PROFESSIONS = [
  'Nurse',
  'Midwife',
  'Doctor',
  'Pharmacist',
  'Allied Health Professional',
  'Healthcare Administrator',
  'Health Informatics Specialist',
  'Policymaker',
  'Other',
] as const

/** Focus areas for the current edition; stored in the `leadershipArea` field. */
export const LEADERSHIP_AREAS = [
  'Health data privacy & protection',
  'Health data security & breach response',
  'Ethical & responsible AI',
  'AI risk, bias & patient safety',
  'Data & AI governance structures',
  'Governance policies & implementation',
  'Other',
] as const

export const YES_NO = ['Yes', 'No'] as const
