/**
 * ============================================================================
 *  LSTN — GLOBAL SITE SETTINGS
 * ============================================================================
 *  Edit links, contact details, statistics and form settings here.
 *  Every value marked  // TODO  is a placeholder that must be confirmed
 *  before launch (see docs/CONTENT-CHECKLIST.md).
 * ============================================================================
 */

export const site = {
  name: 'Life Sciences Tech Network',
  shortName: 'LSTN',
  tagline: 'Advancing health by connecting the Life Sciences and Tech ecosystems.',
  // Final production domain, no trailing slash. Used for canonical URLs,
  // sitemap.xml and social-sharing tags.
  url: 'https://www.lifesciencestechnetwork.com', // TODO confirm final domain
  email: 'info@lifesciencestechnetwork.com',
  defaultShareImage: '/images/photos/events/speed-networking-pairs.webp',
}

/**
 * External links. The "Join the Network" button on every page uses `circle`.
 */
export const links = {
  // Global LSTN community on Circle (link supplied in the website brief)
  circle: 'https://bit.ly/lstn-circle',

  // Regional hubs — TODO: replace with the confirmed Germany / Switzerland hub URLs.
  // Until then they fall back to the global Circle community.
  circleGermany: 'https://bit.ly/lstn-circle', // TODO confirm Germany hub URL
  circleSwitzerland: 'https://bit.ly/lstn-circle', // TODO confirm Switzerland hub URL

  // Careers buttons → Circle spaces
  talentForm: 'https://lstn-a0a479.circle.so/c/offering', // "Get matched" (professionals)
  findTalent: 'https://lstn-a0a479.circle.so/c/dealmakers', // "Find talent" (companies)

  // LinkedIn company pages per region. `linkedin` is the default used for the LinkedIn icon.
  linkedinGermany: 'https://www.linkedin.com/company/lifesciencestechnetwork-germany/',
  linkedinSwitzerland: 'https://www.linkedin.com/company/lifesciencestechnetwork-switzerland/',
  linkedin: 'https://www.linkedin.com/company/lifesciencestechnetwork-germany/',

  // Newsletter sign-up (Mailchimp)
  newsletter: 'https://mailchi.mp/techspeednetworking/lstn-berlin-newsletter',
  linktree: 'https://linktr.ee/lifesciencestechnetwork',

  // Regional sponsorship decks. Put an approved PDF in /public/downloads/ and
  // set the path, e.g. '/downloads/LSTN-Berlin-Sponsorship-2026.pdf'.
  // While null, the button links to the contact form instead.
  sponsorshipDecks: {
    berlin: null, // TODO add approved public Berlin deck
    frankfurt: null,
    basel: null,
  },

  // Event highlight reels (YouTube / Vimeo URLs). While null, the "Watch
  // highlights" button is shown as "Coming soon".
  highlightVideos: {
    aiInLifeSciences: null, // TODO add highlight reel URL
    lifeSciencesStartups: null, // TODO add highlight reel URL
  },
}

/**
 * Headline statistics. One source of truth used across Home, Events and Partners.
 */
export const stats = {
  followers: { value: 5000, suffix: '+', label: 'Unique followers across the globe' }, // TODO confirm with latest LinkedIn/Circle numbers
  connections: { value: 3000, suffix: '+', label: 'Connections made between members' }, // TODO confirm
  hubs: { value: 3, suffix: '', label: 'Life Sciences hubs: Berlin, Frankfurt Rhein-Main, Basel–Zürich' },
  sponsors: { value: 15, suffix: '+', label: 'Organizations have sponsored our events' },
}

/**
 * Contact form delivery.
 *
 *  endpoint: where the form POSTs.
 *    - '/api/contact.php'  → the PHP script shipped in /public/api (works on
 *                             Blacknight shared hosting; configure it first)
 *    - 'https://formspree.io/f/XXXXXXX' → a hosted form service instead
 *  See docs/CONTACT-FORM.md.
 */
export const contactForm = {
  endpoint: '/api/contact.php',
}

export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Community', to: '/community' },
  { label: 'Careers', to: '/careers' },
  { label: 'Partners', to: '/partners' },
  { label: 'Contact', to: '/contact' },
]

export const footer = {
  explore: [
    { label: 'About', to: '/about' },
    { label: 'Events', to: '/events' },
    { label: 'Community', to: '/community' },
    { label: 'Careers', to: '/careers' },
    { label: 'Partners', to: '/partners' },
    { label: 'Contact', to: '/contact' },
  ],
  connect: [
    { label: 'Global Community / Circle', href: links.circle },
    { label: 'Join our Newsletter', href: links.newsletter },
    { label: 'LinkedIn — Germany', href: links.linkedinGermany },
    { label: 'LinkedIn — Switzerland', href: links.linkedinSwitzerland },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Imprint', to: '/imprint' },
    { label: 'Cookie Settings', to: '/privacy#cookies' },
  ],
}

/**
 * Page titles & descriptions for search engines and social sharing.
 */
export const seo = {
  '/': {
    title: 'Life Sciences Tech Network — Advance yourself. Advance health.',
    description:
      'A peer-to-peer community for founders, scientists, operators and investors in Life Sciences and Tech. Meet the right people, learn what’s next and grow your career or company.',
  },
  '/about': {
    title: 'About us — Life Sciences Tech Network',
    description:
      'Why we exist, our mission and vision, our community model and the people behind the network.',
  },
  '/events': {
    title: 'Events — Speed networking & expert roundtables | Life Sciences Tech Network',
    description:
      'Small, focused evenings in Berlin, Frankfurt Rhein-Main and Basel–Zürich: matched 1:1 conversations, expert roundtables and real follow-ups.',
  },
  '/community': {
    title: 'Community — Your peers in Life Sciences and Tech | Life Sciences Tech Network',
    description:
      'Find mentors, get answers, upskill for the age of AI and build a lasting network — online and in person.',
  },
  '/careers': {
    title: 'Careers — Hire faster. Get hired smarter. | Life Sciences Tech Network',
    description:
      'Community-based recruitment for Life Sciences and Tech: specialist talent for companies, trusted opportunities for professionals.',
  },
  '/partners': {
    title: 'Partners & Sponsors | Life Sciences Tech Network',
    description:
      'Reach decision-makers across biotech, pharma, digital health, medtech and AI through events, roundtables and our community.',
  },
  '/contact': {
    title: 'Contact us | Life Sciences Tech Network',
    description:
      'Get in touch about partnerships, sponsorship, community, careers or events.',
  },
  '/privacy': { title: 'Privacy Policy | Life Sciences Tech Network', description: 'Privacy policy of Life Sciences Tech Network.' },
  '/imprint': { title: 'Imprint | Life Sciences Tech Network', description: 'Legal notice (Impressum) of Life Sciences Tech Network.' },
  '/404': { title: 'Page not found | Life Sciences Tech Network', description: 'The page you were looking for could not be found.' },
}
