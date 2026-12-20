/**
 * The LIT edition currently being promoted and registered for.
 *
 * LIT runs as a series of editions under one name and one /programs/lit URL.
 * Everything edition-specific (theme, dates, agenda, audience, flyer) lives
 * here, so starting the next edition is a matter of editing this file, adding
 * its flyer to /public, and flipping `litRegistrationOpen` in Sanity.
 *
 * `id` is stamped on every registration. Duplicate-email checks are scoped to
 * it, so someone who attended an earlier edition can register again. Use a new
 * id for every edition. Registrations from edition 1 (Aug 2026) predate this
 * field and have no `edition` set.
 */

export interface LitDay {
  /** ISO date, used for the weekday and day-of-month on the agenda. */
  isoDate: string
  date: string
  title: string
  topics: string[]
}

export interface LitEdition {
  id: string
  number: number
  /** Edition theme, shown as the main title. */
  title: string
  tagline: string
  /** Display date range, e.g. "16 – 18 December 2026". */
  dates: string
  /** Daily session time, shown next to the dates, e.g. "1:00 – 3:00 PM GMT daily". */
  time: string
  /** Where sessions run, e.g. "Online, via Zoom". */
  platform: string
  /** Accrediting body, as printed on the flyer. */
  accreditedBy: string
  /** Last day of the programme, ISO. Used for structured data / sitemap only. */
  startDate: string
  endDate: string
  about: string[]
  purpose: string
  days: LitDay[]
  audience: string[]
  callToAction: string
  /**
   * Flyer filename candidates in /public, first match wins. Leave the file out
   * until the artwork is final; pages fall back to a text layout without it.
   */
  flyerCandidates: string[]
  flyerAlt: string
  /**
   * Set while the edition is postponed, null otherwise. Shown only while
   * registration is closed in Sanity. While set, confirmation emails leave out
   * the Zoom details, because those belong to the original dates. Before
   * reopening registration, update the LIT_ZOOM_* env vars and set this to null.
   */
  postponement: LitPostponement | null
}

export interface LitPostponement {
  heading: string
  intro: string
  points: { question: string; answer: string }[]
  closing: string
  /** One-line version for the home and programmes pages. */
  short: string
}

export const LIT_PROGRAMME_NAME = 'Lead, Influence & Transform (LIT)'
export const LIT_MOTTO = 'Lead · Influence · Transform'

export const CURRENT_LIT_EDITION: LitEdition = {
  // Kept through the postponement to Feb 2027: people who paid for December are
  // already registered for the new dates, and must not be asked to pay again
  id: 'lit-2026-12',
  number: 2,
  title: 'Leading Trust in the Age of Health Data & AI',
  tagline: 'Protecting Data. Governing AI. Transforming Healthcare Responsibly.',
  dates: '16 – 18 February 2027',
  time: '1:00 – 3:00 PM GMT daily',
  platform: 'Online, via Zoom',
  accreditedBy: 'NMC, Ghana',
  startDate: '2027-02-16',
  endDate: '2027-02-18',
  about: [
    'The growing use of health data and Artificial Intelligence (AI) is transforming healthcare delivery, creating new opportunities as well as responsibilities. Health professionals need the knowledge and leadership skills to protect sensitive health information, govern AI responsibly and build trust in digital healthcare.',
    'CanCAF invites health professionals to its three-day LIT Leadership Training Programme to explore the principles and practical application of responsible health data and AI governance.',
  ],
  purpose:
    'To equip health professionals with the knowledge, leadership perspectives and practical tools to safeguard health data, promote ethical and responsible AI adoption, manage emerging risks and drive trusted digital transformation in healthcare.',
  days: [
    {
      isoDate: '2027-02-16',
      date: '16 February 2027',
      title: 'Health Data Privacy and Protection',
      topics: [
        'Principles of health data privacy and confidentiality',
        'Patient rights, consent and lawful processing of health information',
        'Data protection responsibilities and regulatory compliance',
        'Health data security, breach prevention and response',
        'Practical approaches to protecting patient information',
      ],
    },
    {
      isoDate: '2027-02-17',
      date: '17 February 2027',
      title: 'Governing Artificial Intelligence in Health',
      topics: [
        'Understanding AI applications in healthcare',
        'Ethical and responsible AI principles',
        'AI risks, algorithmic bias and patient safety',
        'Transparency, accountability and human oversight',
        'AI governance frameworks and institutional readiness',
      ],
    },
    {
      isoDate: '2027-02-18',
      date: '18 February 2027',
      title: 'Operationalizing Responsible Data and AI Governance',
      topics: [
        'Establishing effective data and AI governance structures',
        'Institutional roles, responsibilities and accountability',
        'Data quality, security and responsible use',
        'AI risk assessment, monitoring and assurance',
        'Developing governance policies, controls and implementation roadmaps',
      ],
    },
  ],
  audience: [
    'Nurses',
    'Midwives',
    'Doctors',
    'Pharmacists',
    'Allied Health Professionals',
    'Public Health Practitioners',
    'Healthcare Leaders',
    'Policymakers',
    'Healthcare Researchers & Academics',
    'Hospital Administrators & Managers',
    'Health Informatics Specialists',
  ],
  callToAction:
    'Join CanCAF in building a healthcare environment where data is protected, AI is responsibly governed and innovation strengthens trust and patient care.',
  // Edition 1 used /litflyer.webp — deliberately not listed, so the old
  // artwork can't appear against the new dates. Same for /lit2flyer.webp, which
  // shows the original December dates: add the updated flyer as /lit2flyer-feb2027
  flyerCandidates: ['/lit2flyer-feb2027.webp', '/lit2flyer-feb2027.png', '/lit2flyer-feb2027.jpg'],
  flyerAlt:
    'LIT — Leading Trust in the Age of Health Data & AI. 16–18 February 2027, 1:00–3:00 PM GMT daily on Zoom. Accredited by NMC, Ghana. Guest speakers: Ms. Patricia Adusei-Poku and Bernard Charles Acquah. Organised by CanCAF.',
  postponement: {
    heading: 'New dates: 16 – 18 February 2027',
    intro:
      'By popular request, the second edition of the Lead, Influence & Transform (LIT) programme has been postponed. It will now take place online from Tuesday 16 to Thursday 18 February 2027, 1:00 – 3:00 PM GMT daily, giving more people the chance to plan ahead and take part.',
    points: [
      {
        question: 'Already registered?',
        answer:
          "Your place is secure and your payment carries over to the new dates. You don't need to register again. We will email your joining details before the programme begins.",
      },
      {
        question: 'Not yet registered?',
        answer:
          'Registration is currently paused and will reopen ahead of the new dates. Please check back here for updates.',
      },
    ],
    closing:
      'Thank you for your patience and your interest in LIT. We look forward to welcoming you in February.',
    short:
      'LIT has moved to 16 – 18 February 2027. Registration is currently paused and will reopen ahead of the new dates.',
  },
}
