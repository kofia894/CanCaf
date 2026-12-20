'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Link } from '@/i18n/routing'
import LITRegistrationForm from '../../../components/LITRegistrationForm'
import { CURRENT_LIT_EDITION as EDITION, LIT_PROGRAMME_NAME } from '../../../lib/litEdition'

interface LITClientProps {
  /** Path to the current edition's flyer in /public, or null if it hasn't been added yet. */
  flyerSrc: string | null
  registrationOpen: boolean
  /** Price in USD. 0 means free — no payment step. */
  feeUsd: number
  /**
   * The cedi amount Paystack will actually charge (fee × internal rate), or
   * null if no rate is set.
   */
  feeGhs: number | null
}

/**
 * LIT — Lead, Influence & Transform
 *
 * Reads top to bottom as a decision: what it is (hero + key facts), why it
 * matters (overview), what's covered (the three-day timeline), whether it's
 * for me (audience), then how to join (registration). Content comes from
 * app/lib/litEdition.ts; the form and payment flow are unchanged.
 *
 * Colour: deep slate carries the large surfaces, teal is an accent only
 * (markers, links), gold is reserved for the register action.
 */

const INK = '#10242A'

/** "120" for whole amounts, "110.60" otherwise. */
function formatAmount(value: number): string {
  return Number.isInteger(value) ? `${value}` : value.toFixed(2)
}

function dayParts(isoDate: string) {
  const date = new Date(`${isoDate}T12:00:00Z`)
  return {
    day: date.getUTCDate(),
    weekday: date.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }),
    month: date.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }),
  }
}

function ArrowRight({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  )
}

/** Consistent focus ring for links and buttons. */
const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2'
const focusOnInk = `${focusRing} focus-visible:ring-offset-[#10242A]`

const headingClass =
  'font-[family-name:var(--font-montserrat)] text-3xl md:text-[2.5rem] font-bold tracking-[-0.02em] leading-[1.1] text-zinc-900'

export default function LITClient({
  flyerSrc,
  registrationOpen,
  feeUsd,
  feeGhs,
}: LITClientProps) {
  const reduceMotion = useReducedMotion()
  const postponement = registrationOpen ? null : EDITION.postponement
  const hasFee = feeUsd > 0
  const feePrimary = !hasFee
    ? 'Free'
    : feeGhs !== null
      ? `GHS ${formatAmount(feeGhs)}`
      : `USD ${formatAmount(feeUsd)}`
  const feeSecondary = hasFee && feeGhs !== null ? `USD ${formatAmount(feeUsd)}` : null
  const feeInline = feeSecondary ? `${feePrimary} (${feeSecondary})` : feePrimary

  // Mobile register bar: shown once the hero has scrolled away, hidden again
  // while the registration section is on screen so it never covers the form
  const [heroVisible, setHeroVisible] = useState(true)
  const [registerVisible, setRegisterVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('lit-hero')
    const register = document.getElementById('register')
    if (!hero || !register) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting)
        if (entry.target === register) setRegisterVisible(entry.isIntersecting)
      }
    })
    observer.observe(hero)
    observer.observe(register)
    return () => observer.disconnect()
  }, [])

  const showMobileBar = registrationOpen && !heroVisible && !registerVisible

  // The one orchestrated moment: the hero settles in on load
  // Always animate to visible: the server renders opacity 0 (it can't know the
  // motion preference), so skipping `animate` would leave the hero blank.
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
  })

  const facts = [
    { label: 'When', value: EDITION.dates },
    { label: 'Time', value: EDITION.time },
    { label: 'Length', value: `${EDITION.days.length} days` },
    { label: 'Where', value: EDITION.platform },
    { label: 'Fee', value: feeInline },
    { label: 'Open to', value: 'All health professionals' },
    { label: 'Accredited by', value: EDITION.accreditedBy },
    { label: 'Organised by', value: 'CanCAF' },
  ]

  const steps = [
    { title: 'Fill in the form', body: 'Four short steps, about five minutes.' },
    ...(hasFee ? [{ title: 'Pay securely', body: 'Card or mobile money, through Paystack.' }] : []),
    { title: 'Check your inbox', body: 'Your confirmation, with the Zoom link to join.' },
  ]

  return (
    <div className="bg-white">
      {/* ============================================================
          HERO
          ============================================================ */}
      <section
        id="lit-hero"
        className="relative w-full pt-[132px] overflow-hidden text-white"
        style={{ backgroundColor: INK }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.18] mix-blend-luminosity"
          style={{ backgroundImage: "url('/home/excelincare.webp')" }}
          aria-hidden="true"
        />
        {/* Fine dot field: a quiet nod to data, fading out toward the text */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(to left, black 0%, transparent 65%)',
            WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 65%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(100deg, ${INK} 35%, rgba(16,36,42,0.75) 70%, rgba(16,36,42,0.55))`,
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-12 lg:gap-20 items-end">
            <div>
              <motion.div {...rise(0)} className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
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
                  Edition {EDITION.number} of {LIT_PROGRAMME_NAME}
                </span>
              </motion.div>

              <motion.h1
                {...rise(0.08)}
                className="font-[family-name:var(--font-montserrat)] font-bold tracking-[-0.03em] leading-[0.98] text-[2.6rem] sm:text-6xl lg:text-7xl max-w-4xl mb-7"
              >
                {EDITION.title}
              </motion.h1>

              <motion.p {...rise(0.16)} className="text-lg md:text-xl text-white/85 font-medium max-w-2xl mb-8">
                {EDITION.tagline}
              </motion.p>


              <motion.div {...rise(0.22)} className="flex flex-wrap items-center gap-x-7 gap-y-4">
                {registrationOpen ? (
                  <a
                    href="#register"
                    className={`inline-flex items-center gap-2.5 pl-7 pr-6 py-4 bg-[#F59E0B] text-zinc-950 rounded-full text-base font-semibold motion-fast hover:bg-[#FBBF24] active:scale-[0.98] ${focusOnInk}`}
                  >
                    Register for {feePrimary}
                    <ArrowRight />
                  </a>
                ) : postponement ? (
                  <a
                    href="#register"
                    className={`inline-flex items-center gap-2.5 pl-7 pr-6 py-4 bg-white text-zinc-900 rounded-full text-base font-semibold motion-fast hover:bg-white/90 ${focusOnInk}`}
                  >
                    Read about the new dates
                    <ArrowRight />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className={`inline-flex items-center px-7 py-4 bg-white text-zinc-900 rounded-full text-base font-semibold motion-fast hover:bg-white/90 ${focusOnInk}`}
                  >
                    Contact us
                  </Link>
                )}
                <a
                  href="#programme"
                  className={`text-base font-medium text-white/80 underline decoration-white/30 underline-offset-[6px] hover:text-white hover:decoration-white motion-fast rounded-sm ${focusOnInk}`}
                >
                  See the three days
                </a>
              </motion.div>

              <motion.p {...rise(0.3)} className="text-base md:text-lg text-white/60 leading-relaxed max-w-2xl mt-10">
                {EDITION.about[1]}
              </motion.p>
            </div>

            {/* Key facts */}
            <motion.dl {...rise(0.32)} className="border-t border-white/15 lg:mb-2">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4 border-b border-white/15 last:border-b-0">
                  <dt className="text-sm text-white/50">{fact.label}</dt>
                  <dd className="text-right font-medium text-white">{fact.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      {/* ============================================================
          OVERVIEW
          ============================================================ */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`grid gap-12 lg:gap-20 items-start ${
              flyerSrc ? 'lg:grid-cols-[minmax(0,1fr)_420px]' : 'lg:grid-cols-2'
            }`}
          >
            <div className="max-w-xl">
              <h2 className={`${headingClass} mb-6`}>
                Health data and AI are changing care. Leadership has to keep pace.
              </h2>
              <p className="text-lg text-zinc-600 leading-[1.75]">{EDITION.about[0]}</p>
              {flyerSrc && (
                <div className="mt-12">
                  <PurposeQuote />
                </div>
              )}
            </div>

            {flyerSrc ? (
              <div className="rounded-2xl overflow-hidden ring-1 ring-zinc-200 shadow-[0_30px_60px_-30px_rgba(16,36,42,0.45)]">
                <Image src={flyerSrc} alt={EDITION.flyerAlt} width={902} height={1280} className="w-full h-auto" />
              </div>
            ) : (
              <div className="lg:pt-2">
                <PurposeQuote />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          PROGRAMME — the three days as a timeline
          ============================================================ */}
      <section id="programme" className="scroll-mt-32 py-20 md:py-28 bg-[#F4F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 md:mb-20">
            <h2 className={`${headingClass} mb-4`}>Three days, from principles to practice</h2>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Protect the data, govern the AI, then put both to work in your institution. Each day
              builds on the one before.
            </p>
          </div>

          <ol className="relative grid md:grid-cols-3 gap-14 md:gap-10 lg:gap-14">
            {EDITION.days.map((day, index) => {
              const { day: dayOfMonth, weekday, month } = dayParts(day.isoDate)
              return (
                <li key={day.isoDate} className="relative">
                  <div className="flex items-end gap-3 mb-6">
                    <span className="font-[family-name:var(--font-montserrat)] text-7xl md:text-[5.5rem] font-bold tracking-[-0.05em] leading-[0.8] text-zinc-900">
                      {dayOfMonth}
                    </span>
                    <span className="pb-0.5 text-sm leading-tight text-zinc-500">
                      {month}
                      <br />
                      {weekday}
                    </span>
                  </div>

                  {/* Marker on the timeline; the rule runs on into the next day */}
                  <div className="relative flex items-center gap-3 mb-6 h-3">
                    <span
                      className={`hidden md:block absolute top-1/2 left-0 h-px bg-zinc-300 ${
                        index < EDITION.days.length - 1 ? '-right-10 lg:-right-14' : 'right-0'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative w-3 h-3 rounded-full bg-[#F4F7F7] ring-[3px] ring-[#0F766E]" />
                    <span className="relative pr-2 bg-[#F4F7F7] text-xs font-semibold text-[#0F766E]">
                      Day {index + 1}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold leading-snug text-zinc-900 mb-5 md:min-h-[3.5rem]">
                    {day.title}
                  </h3>

                  <ul className="space-y-3">
                    {day.topics.map((topic) => (
                      <li key={topic} className="flex gap-3 text-[0.95rem] text-zinc-700 leading-relaxed">
                        <span className="mt-[0.6rem] w-1.5 h-1.5 rounded-full bg-zinc-400 flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* ============================================================
          WHO IT'S FOR
          ============================================================ */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-10 lg:gap-20">
            <div className="max-w-md">
              <h2 className={`${headingClass} mb-5`}>Who it&apos;s for</h2>
              <p className="text-lg text-zinc-600 leading-relaxed">
                Anyone involved in healthcare delivery, leadership or digital transformation:
                clinical, administrative, technical or policy.
              </p>
            </div>

            <ul className="flex flex-wrap content-start gap-2.5">
              {EDITION.audience.map((role) => (
                <li
                  key={role}
                  className="px-4 py-2.5 rounded-full bg-white text-zinc-800 ring-1 ring-inset ring-zinc-200 font-medium"
                >
                  {role}
                </li>
              ))}
              <li className="px-4 py-2.5 rounded-full text-zinc-500 border border-dashed border-zinc-300">
                Other health professionals
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ============================================================
          LEAD-IN TO REGISTRATION
          ============================================================ */}
      <section className="py-20 md:py-24 text-white" style={{ backgroundColor: INK }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.05] mb-5">
              Lead the change. Shape the future.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed">{EDITION.callToAction}</p>
          </div>
          {registrationOpen && (
            <a
              href="#register"
              className={`self-start md:self-auto flex-shrink-0 inline-flex items-center gap-2.5 pl-7 pr-6 py-4 bg-[#F59E0B] text-zinc-950 rounded-full text-base font-semibold motion-fast hover:bg-[#FBBF24] active:scale-[0.98] ${focusOnInk}`}
            >
              Register now
              <ArrowRight />
            </a>
          )}
        </div>
      </section>

      {/* ============================================================
          REGISTRATION
          ============================================================ */}
      <section id="register" className="scroll-mt-32 py-20 md:py-28 bg-[#F4F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {registrationOpen ? (
            <div className="grid lg:grid-cols-[300px_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
              <aside className="lg:sticky lg:top-[148px]">
                <h2 className={`${headingClass} mb-8`}>Register</h2>

                {hasFee && (
                  <div className="mb-10">
                    <p className="font-[family-name:var(--font-montserrat)] text-5xl font-bold tracking-[-0.03em] text-zinc-900">
                      {feePrimary}
                    </p>
                    {feeSecondary && (
                      <p className="mt-2 text-zinc-500">or {feeSecondary}, by card or mobile money</p>
                    )}
                  </div>
                )}

                <ol className="relative space-y-7 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-zinc-300">
                  {steps.map((step, index) => (
                    <li key={step.title} className="relative flex gap-4">
                      <span className="relative w-6 h-6 rounded-full bg-[#F4F7F7] ring-1 ring-zinc-400 text-xs font-semibold text-zinc-700 flex items-center justify-center flex-shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-zinc-900 leading-6">{step.title}</p>
                        <p className="text-sm text-zinc-600">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="mt-10 text-sm text-zinc-500">
                  Questions before you register?{' '}
                  <Link
                    href="/contact"
                    className="text-[#0F766E] font-medium underline underline-offset-4 decoration-[#0F766E]/30 hover:decoration-[#0F766E]"
                  >
                    Contact the team
                  </Link>
                </p>
              </aside>

              <div className="bg-white rounded-[1.75rem] ring-1 ring-zinc-200 shadow-[0_24px_60px_-36px_rgba(16,36,42,0.35)] p-6 sm:p-8 md:p-12">
                <p className="text-sm text-zinc-500 mb-8">
                  {EDITION.title}, {EDITION.dates}
                </p>
                <LITRegistrationForm />
              </div>
            </div>
          ) : postponement ? (
            <div className="max-w-3xl mx-auto bg-white rounded-[1.75rem] ring-1 ring-zinc-200 shadow-[0_24px_60px_-36px_rgba(16,36,42,0.35)] p-6 sm:p-8 md:p-12">
              <h2 className={`${headingClass} mb-6`}>{postponement.heading}</h2>
              <p className="text-lg text-zinc-600 leading-[1.75]">{postponement.intro}</p>

              <dl className="my-8 border-y border-zinc-200 divide-y divide-zinc-200">
                {postponement.points.map((point) => (
                  <div key={point.question} className="py-6 grid sm:grid-cols-[190px_minmax(0,1fr)] gap-2 sm:gap-8">
                    <dt className="font-semibold text-zinc-900">{point.question}</dt>
                    <dd className="text-zinc-600 leading-relaxed">{point.answer}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-zinc-600 leading-relaxed">{postponement.closing}</p>
              <p className="mt-4 text-zinc-600">
                Questions? Contact us at{' '}
                <a
                  href="mailto:info@cancaf.org"
                  className={`text-[#0F766E] font-medium underline underline-offset-4 decoration-[#0F766E]/30 hover:decoration-[#0F766E] rounded-sm ${focusRing}`}
                >
                  info@cancaf.org
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="max-w-xl">
              <h2 className={`${headingClass} mb-4`}>Registration is closed</h2>
              <p className="text-lg text-zinc-600 mb-8">
                Send us a message and we&apos;ll let you know when registration opens.
              </p>
              <Link
                href="/contact"
                className={`inline-flex items-center px-7 py-4 bg-zinc-900 text-white rounded-full text-base font-semibold motion-fast hover:bg-zinc-800 ${focusRing}`}
              >
                Contact us
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Mobile register bar */}
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { y: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: '100%' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-zinc-200 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between gap-4 max-w-xl mx-auto">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 truncate">{EDITION.dates}</p>
                {hasFee && <p className="text-xs text-zinc-500">{feeInline}</p>}
              </div>
              <a
                href="#register"
                className="inline-flex items-center px-5 py-2.5 bg-[#F59E0B] text-zinc-950 rounded-full text-sm font-semibold flex-shrink-0 active:scale-[0.98]"
              >
                Register
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** The edition's purpose as a pull quote: gold rule and display type, no fill. */
function PurposeQuote() {
  return (
    <figure className="border-l-[3px] border-[#F59E0B] pl-6 md:pl-8">
      <figcaption className="text-sm font-semibold text-zinc-500 mb-3">Purpose</figcaption>
      <blockquote className="font-[family-name:var(--font-montserrat)] text-xl md:text-2xl font-semibold leading-[1.45] tracking-[-0.01em] text-zinc-900">
        {EDITION.purpose}
      </blockquote>
    </figure>
  )
}
