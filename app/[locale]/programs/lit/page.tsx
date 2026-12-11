import { Metadata } from 'next'
import {
  client,
  SITE_SETTINGS_QUERY,
  settingsFetchOptions,
  SiteSettings,
} from '@/app/lib/sanity'
import { CURRENT_LIT_EDITION as EDITION } from '@/app/lib/litEdition'
import { resolveLitFlyer } from '@/app/lib/litFlyer'
import LITClient from './LITClient'

const DESCRIPTION = `${EDITION.title} — a three-day CanCAF LIT leadership training programme on health data privacy, AI governance and responsible digital transformation in healthcare. ${EDITION.dates}.`

export function generateMetadata(): Metadata {
  const flyer = resolveLitFlyer()
  return {
    title: `LIT - ${EDITION.title}`,
    description: DESCRIPTION,
    keywords: [
      'LIT',
      'Lead Influence Transform',
      'health data privacy',
      'health data protection',
      'AI governance healthcare',
      'responsible AI in health',
      'digital health leadership',
      'CanCAF programme',
      'health professionals training Africa',
    ],
    openGraph: {
      title: `LIT - ${EDITION.title}`,
      description: `${EDITION.tagline} ${EDITION.dates}. Registration is now open.`,
      ...(flyer ? { images: [flyer] } : {}),
    },
  }
}

/**
 * LIT Programme Page
 *
 * Lead, Influence & Transform — the current edition (see app/lib/litEdition.ts)
 * with its registration form, on one page.
 *
 * Fee and open/closed state come from Sanity site settings, so the team can
 * change the price or close registration without a deploy. A fee of 0 means
 * registration is free and the Paystack step is skipped entirely.
 */
export default async function LITPage() {
  const settings = await client.fetch<SiteSettings | null>(
    SITE_SETTINGS_QUERY,
    {},
    settingsFetchOptions
  )

  const feeUsd = settings?.litRegistrationFee ?? 0
  const rate = settings?.litUsdToGhsRate ?? 0
  // Same rounding as the server action, so the quoted cedi price is exactly
  // what Paystack charges. Null when the rate isn't set (registration then
  // refuses to charge, so there's nothing honest to quote).
  const feeGhs = feeUsd > 0 && rate > 0 ? Math.round(feeUsd * rate * 100) / 100 : null

  return (
    <LITClient
      flyerSrc={resolveLitFlyer()}
      registrationOpen={settings?.litRegistrationOpen ?? true}
      feeUsd={feeUsd}
      feeGhs={feeGhs}
    />
  )
}
