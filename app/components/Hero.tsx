'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'

interface HeroProps {
  /**
   * Upcoming-programme flyer shown beside the headline, or null to hide it.
   * Driven by the `litRegistrationOpen` toggle in Sanity, so the team can
   * retire it from the Studio once the cohort has run instead of needing a
   * deploy, and by the current LIT edition's flyer being present in /public.
   */
  upcomingFlyer?: { src: string; alt: string } | null
  /** Short LIT announcement under the buttons, e.g. a postponement. Links to the full notice. */
  notice?: string
}

/**
 * Hero Section
 *
 * Animation: Simple fade-up with staggered reveal
 */

export default function Hero({ upcomingFlyer = null, notice }: HeroProps) {
  const t = useTranslations('hero')

  return (
    <>
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/home/hero.webp')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content Container - Two Column Layout */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 md:pt-48 pb-12 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(95vh-10rem)]">
          {/* Left - Text Content */}
          <div>
            {/* Headline */}
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white font-[family-name:var(--font-montserrat)] leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {t('title')}
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className="mt-4 md:mt-6 text-base md:text-lg lg:text-xl text-white/85 max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            >
              {t('subtitle')}
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="mt-6 md:mt-8 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0F766E] text-white rounded-full text-sm font-semibold motion-fast hover:bg-[#0D6B64] hover:-translate-y-0.5 active:scale-[0.98] shadow-lg"
              >
                {t('cta')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/donate"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full text-sm font-semibold motion-fast hover:bg-white/20 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                {t('ctaSecondary')}
              </Link>
            </motion.div>

            {notice && (
              <motion.div
                className="mt-8 md:mt-10 max-w-xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
              >
                <Link
                  href="/programs/lit#register"
                  className="block rounded-2xl border border-white/20 bg-black/40 backdrop-blur-sm px-5 py-4 text-white motion-fast hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <span className="block text-sm md:text-base leading-relaxed">{notice}</span>
                  <span className="mt-2 inline-block text-sm font-semibold text-[#FBBF24] underline underline-offset-4">
                    Read the full notice
                  </span>
                </Link>
              </motion.div>
            )}

            {/* Upcoming programme flyer (mobile / tablet) */}
            {upcomingFlyer && (
              <motion.div
                className="lg:hidden mt-10 flex justify-center"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
              >
                <Link href="/programs/lit" className="block relative group">
                  <div className="relative w-[280px] sm:w-[320px] rounded-2xl overflow-hidden bg-white border border-white/20 shadow-xl">
                    <Image
                      src={upcomingFlyer.src}
                      alt={upcomingFlyer.alt}
                      width={762}
                      height={1080}
                      className="w-full h-auto"
                    />
                  </div>
                  {/* Sits on the top edge so it never covers the flyer's logo or title */}
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F59E0B] text-white text-[11px] font-semibold rounded-full shadow-lg">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping"></span>
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white"></span>
                    </span>
                    Registration Open
                  </span>
                  <p className="text-center text-white/60 text-xs mt-3 font-medium">
                    Tap to register for LIT
                  </p>
                </Link>
              </motion.div>
            )}

            {/* Mobile Flyer - commented out for possible future use */}
            {/* <motion.div
              className="lg:hidden mt-8 flex justify-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
            >
              <button onClick={() => setFlyerOpen(true)} className="block relative">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/10 rounded-2xl rotate-2 translate-x-2 translate-y-2 border border-white/5" />
                  <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden w-[320px] sm:w-[360px] md:w-[400px] border border-white/20">
                    <Image
                      src="/launchflyer.webp"
                      alt="CGCP-ON Africa Programme Flyer"
                      width={400}
                      height={533}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
                <p className="text-center text-white/50 text-xs mt-3 font-medium">
                  Tap to view flyer
                </p>
              </button>
            </motion.div> */}
          </div>

          {/* Right - Upcoming programme flyer (desktop) */}
          {upcomingFlyer && (
            <motion.div
              className="hidden lg:flex justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            >
              <Link href="/programs/lit" className="block group">
                <div className="relative">
                  {/* Stacked panels behind, for depth */}
                  <div className="absolute inset-0 bg-white/10 rounded-3xl -rotate-3 translate-x-4 translate-y-4 border border-white/5" />
                  <div className="absolute inset-0 bg-white/5 rounded-3xl rotate-1 -translate-x-2 translate-y-7 border border-white/5" />

                  {/* Flyer */}
                  <div className="relative w-[360px] xl:w-[400px] rounded-3xl overflow-hidden bg-white border border-white/20 shadow-2xl rotate-[3deg] group-hover:rotate-0 group-hover:-translate-y-1.5 motion-slow group-hover:shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
                    <Image
                      src={upcomingFlyer.src}
                      alt={upcomingFlyer.alt}
                      width={762}
                      height={1080}
                      className="w-full h-auto"
                      priority
                    />

                    {/* Caption on hover */}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 motion-slow">
                      <span className="inline-flex items-center gap-2 text-white text-sm font-medium">
                        Register for LIT
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  {/* Registration badge: on the top edge, clear of the flyer's logo and title */}
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-2 px-3 py-1.5 bg-[#F59E0B] text-white text-xs font-semibold rounded-full shadow-lg">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping"></span>
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white"></span>
                    </span>
                    Registration Open
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Right - Flyer (desktop only) - commented out for possible future use */}
          {/* <motion.div
            className="hidden lg:flex justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          >
            <Link href="/programs/cgcp-on-africa" className="block">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 3 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                className="relative"
              >
                <div className="absolute inset-0 bg-white/10 rounded-3xl -rotate-3 translate-x-4 translate-y-4 border border-white/5" />
                <div className="absolute inset-0 bg-white/5 rounded-3xl rotate-1 -translate-x-2 translate-y-7 border border-white/5" />
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden w-[380px] xl:w-[420px] border border-white/20 hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out cursor-pointer group hover:shadow-[0_25px_60px_rgba(0,0,0,0.4)] hover:z-20">
                  <Image
                    src="/launchflyer.webp"
                    alt="CGCP-ON Africa Programme Flyer"
                    width={420}
                    height={560}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
              </motion.div>
            </Link>
          </motion.div> */}
        </div>
      </div>
    </section>
    </>
  )
}
