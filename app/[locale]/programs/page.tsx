import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import PageHero from '../../components/PageHero'
import {
  client,
  SITE_SETTINGS_QUERY,
  settingsFetchOptions,
  SiteSettings,
} from '@/app/lib/sanity'
import { CURRENT_LIT_EDITION as LIT_EDITION } from '@/app/lib/litEdition'
import { resolveLitFlyer } from '@/app/lib/litFlyer'

import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Programs',
  description: 'Explore CanCAF programmes focused on cancer care capacity building — including LIT: Leading Trust in the Age of Health Data & AI (10–12 February 2027).',
  openGraph: {
    title: 'Programs - CanCAF',
    description: 'Our upcoming and past programmes, including LIT: Leading Trust in the Age of Health Data & AI and the CGCP-ON Africa certificate programme.',
    images: ['/home/capacitybuilding.webp'],
  },
}

export default async function ProgramsPage() {
  const t = await getTranslations('programs')
  const tCgcp = await getTranslations('cgcpOnAfrica')

  // Same toggle that gates /programs/lit and the home hero, so this card can't
  // advertise a programme that is no longer accepting registrations
  const settings = await client.fetch<SiteSettings | null>(
    SITE_SETTINGS_QUERY,
    {},
    settingsFetchOptions
  )
  const registrationOpen = settings?.litRegistrationOpen !== false
  const litFlyer = resolveLitFlyer()
  const postponement = registrationOpen ? null : LIT_EDITION.postponement

  const programs = [
    {
      key: 'capacityBuilding',
      tag: t('capacityBuildingTag'),
      title: t('capacityBuilding'),
      description: t('capacityBuildingDesc'),
      image: '/home/capacitybuilding.webp',
    },
    {
      key: 'awareness',
      tag: t('awarenessTag'),
      title: t('awareness'),
      description: t('awarenessDesc'),
      image: '/home/ealydetect.webp',
    },
    {
      key: 'earlyDetection',
      tag: t('earlyDetectionTag'),
      title: t('earlyDetection'),
      description: t('earlyDetectionDesc'),
      image: '/home/excelincare.webp',
    },
    {
      key: 'advocacy',
      tag: t('advocacyTag'),
      title: t('advocacy'),
      description: t('advocacyDesc'),
      image: '/home/advocacy.webp',
    },
    {
      key: 'partnerships',
      tag: t('partnershipsTag'),
      title: t('partnerships'),
      description: t('partnershipsDesc'),
      image: '/home/innandresearch.webp',
    },
  ]

  const PAST_PROGRAMMES: Array<{
    title: string
    subtitle: string
    description: string
    tags: string[]
    image: string
    imagePosition: string
    href?: string
  }> = [
    {
      title: 'LIT edition 1',
      subtitle: 'Leadership Development Series for Nurses & Midwives',
      description:
        'Develop the leader within. Influence others. Transform healthcare. A CPD-accredited series led by the 2025 Aster Guardians Global Nursing Award winner, Mrs. Naomi Oyoe Ohene Oti.',
      tags: ['27 – 29 August 2026', 'Virtual'],
      image: '/litflyer.webp',
      imagePosition: 'object-top',
    },
    {
      title: 'CGCP-ON Africa',
      subtitle: 'Cancer Genetic Counselling Certificate Programme for Oncology Nurses',
      description: t('flagshipBrief'),
      tags: [tCgcp('flagshipProgramme'), 'April – June 2026'],
      image: '/home/capacitybuilding.webp',
      imagePosition: 'object-center',
      href: '/programs/cgcp-on-africa',
    },
  ]

  return (
    <div>
      <PageHero
        tag={t('tag')}
        title={t('title')}
        subtitle={t('subtitle')}
        backgroundImage="/home/capacitybuilding.webp"
      >
        {/* Register CTA above the fold while LIT is open */}
        {registrationOpen && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/programs/lit#register"
              className="inline-flex items-center gap-2.5 pl-7 pr-6 py-4 bg-[#F59E0B] text-zinc-950 rounded-full text-base font-semibold shadow-lg motion-fast hover:bg-[#FBBF24] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              Register for LIT
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <span className="text-white/80 text-sm">
              {LIT_EDITION.title}, {LIT_EDITION.dates}
            </span>
          </div>
        )}
      </PageHero>

      {/* ============================================================
          FEATURED — current LIT edition
          ============================================================ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-[2.5rem] font-bold tracking-[-0.02em] leading-[1.1] text-zinc-900 mb-10">
            {registrationOpen || postponement ? 'Upcoming programme' : 'Latest programme'}
          </h2>

          <Link
            href="/programs/lit"
            className="block group rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-4"
          >
            <article className="relative grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] rounded-[2rem] overflow-hidden bg-[#10242A] text-white">
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                  maskImage: 'linear-gradient(to left, black, transparent 60%)',
                  WebkitMaskImage: 'linear-gradient(to left, black, transparent 60%)',
                }}
                aria-hidden="true"
              />

              {/* Content */}
              <div className="relative p-8 md:p-12 lg:p-14">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
                  {registrationOpen ? (
                    <span className="inline-flex items-center gap-2 pl-2.5 pr-3.5 py-1 rounded-full bg-[#F59E0B]/15 text-[#FBBF24] text-sm font-medium ring-1 ring-inset ring-[#F59E0B]/30">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75 motion-safe:animate-ping"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F59E0B]"></span>
                      </span>
                      Registration open
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 text-white/80 text-sm font-medium">
                      {postponement ? 'Rescheduled to February 2027' : 'Registration closed'}
                    </span>
                  )}
                  <span className="text-sm text-white/60">
                    LIT, edition {LIT_EDITION.number}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.02] mb-5 max-w-2xl">
                  {LIT_EDITION.title}
                </h3>
                <p className="text-lg text-white/80 font-medium mb-3 max-w-xl">{LIT_EDITION.tagline}</p>
                <p className="text-white/55 leading-relaxed max-w-xl mb-10">
                  {postponement
                    ? postponement.short
                    : `${LIT_EDITION.dates}. A three-day programme for health professionals.`}
                </p>

                <span className="inline-flex items-center gap-2.5 pl-7 pr-6 py-3.5 bg-[#F59E0B] text-zinc-950 rounded-full text-base font-semibold group-hover:bg-[#FBBF24] motion-fast">
                  {registrationOpen ? 'Register now' : 'View programme'}
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 motion-fast" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </div>

              {/* Flyer when available, otherwise the three days */}
              {litFlyer ? (
                <div className="flex items-center justify-center px-8 pb-10 md:px-12 lg:py-12 lg:pl-0">
                  <Image
                    src={litFlyer}
                    alt={LIT_EDITION.flyerAlt}
                    width={902}
                    height={1280}
                    sizes="(min-width: 480px) 400px, 100vw"
                    className="w-full max-w-[400px] h-auto rounded-2xl"
                  />
                </div>
              ) : (
                <ol className="relative p-8 md:p-12 lg:p-14 lg:pl-0 flex flex-col justify-center gap-7 border-t lg:border-t-0 border-white/10">
                  {LIT_EDITION.days.map((day) => (
                    <li key={day.isoDate} className="flex items-start gap-5">
                      <span className="font-[family-name:var(--font-montserrat)] text-4xl font-bold tracking-[-0.04em] leading-none w-12 flex-shrink-0">
                        {day.isoDate.slice(-2)}
                      </span>
                      <span className="pt-1 border-l border-white/15 pl-5">
                        <span className="block text-xs text-white/50 mb-1">
                          {new Date(`${day.isoDate}T12:00:00Z`).toLocaleDateString('en-GB', {
                            month: 'short',
                            timeZone: 'UTC',
                          })}
                        </span>
                        <span className="block font-semibold leading-snug">{day.title}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </article>
          </Link>
        </div>
      </section>

      {/* ============================================================
          PAST PROGRAMMES
          ============================================================ */}
      <section className="py-20 md:py-28 bg-[#F4F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-[2.5rem] font-bold tracking-[-0.02em] leading-[1.1] text-zinc-900">
              Past programmes
            </h2>
            <p className="text-zinc-600 max-w-md">
              Programmes that have completed their cohort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PAST_PROGRAMMES.map((programme) => {
              const card = (
                <article className="h-full flex flex-col bg-white rounded-[1.75rem] ring-1 ring-zinc-200 overflow-hidden">
                  <div className="relative aspect-[16/9] bg-zinc-100">
                    <Image
                      src={programme.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className={`object-cover ${programme.imagePosition} grayscale-[40%]`}
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-zinc-800 text-xs font-medium rounded-full">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Completed
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col p-6 md:p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {programme.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-zinc-100 text-zinc-600 text-xs font-medium rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold text-zinc-900 font-[family-name:var(--font-montserrat)] leading-tight mb-1">
                      {programme.title}
                    </h3>
                    <p className="text-zinc-500 mb-4">{programme.subtitle}</p>
                    <p className="text-zinc-600 leading-relaxed mb-6">{programme.description}</p>
                    {programme.href && (
                      <span className="mt-auto text-[#0F766E] font-medium text-sm underline underline-offset-4 decoration-[#0F766E]/30 group-hover:decoration-[#0F766E] motion-fast">
                        View programme
                      </span>
                    )}
                  </div>
                </article>
              )
              return programme.href ? (
                <Link key={programme.title} href={programme.href} className="block group h-full rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-4">
                  {card}
                </Link>
              ) : (
                <div key={programme.title} className="group h-full">
                  {card}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          PROGRAMME AREAS
          ============================================================ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-[2.5rem] font-bold tracking-[-0.02em] leading-[1.1] text-zinc-900 mb-4">
              {t('programAreasTitle')}
            </h2>
            <p className="text-lg text-zinc-600">{t('introText')}</p>
          </div>

          {/* Six-column track so five cards fill as 3 + 2 with no gap */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {programs.map((program, index) => (
              <article
                key={program.key}
                className={`flex flex-col ${
                  index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                } ${index === programs.length - 1 && programs.length % 2 === 1 ? 'sm:col-span-2 lg:col-span-3' : ''}`}
              >
                <div className={`relative aspect-[16/10] rounded-[1.5rem] overflow-hidden ${index >= 3 ? 'lg:aspect-[16/7]' : ''}`}>
                  <Image
                    src={program.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="pt-6 pr-4">
                  <p className="text-sm font-medium text-[#0F766E] mb-2">{program.tag}</p>
                  <h3 className="text-xl font-semibold text-zinc-900 font-[family-name:var(--font-montserrat)] mb-3">
                    {program.title}
                  </h3>
                  <p className="text-zinc-600 leading-relaxed">{program.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership call to action — LIT is already featured above */}
      <section className="py-20 md:py-24 bg-[#F4F7F7] border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.05] text-zinc-900 mb-5">
              Build the next programme with us
            </h2>
            <p className="text-zinc-600 text-lg leading-relaxed">
              We partner with health institutions, governments and organisations to train and
              support the people who deliver cancer care across Africa.
            </p>
          </div>
          <Link
            href="/contact"
            className="self-start md:self-auto flex-shrink-0 inline-flex items-center px-7 py-4 bg-[#10242A] text-white rounded-full text-base font-semibold motion-fast hover:bg-[#1B3740] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            {t('partnerWithUs')}
          </Link>
        </div>
      </section>
    </div>
  )
}
