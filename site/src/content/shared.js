/**
 * Shared content used on several pages: testimonials, people, logos, pillars.
 * Images live in /public/images — replace a file with one of the same name,
 * or change the path here.
 */

/**
 * Testimonials — placeholders from the 2026 sponsorship deck.
 * TODO: collect new testimonials and confirm written permission to publish each one.
 */
export const testimonials = {
  dennis: {
    quote:
      'I generated real opportunities beyond networking, including two startup engagements, a pilot project, and a follow-on contract now in progress.',
    name: 'Dennis K.',
    role: 'Consultant, Temedica', // Home brief lists "Angel Investor and Consultant" — TODO confirm preferred title
    image: '/images/testimonials/dennis-k.webp',
  },
  julian: {
    quote:
      'LSTN created the connection that sparked a new market access project for data- and AI-driven health tech companies.',
    name: 'Julian B.',
    role: 'Associate Principal, Idalab',
    image: '/images/testimonials/julian-b.webp',
  },
  rizgar: {
    quote:
      'We co-organized a roundtable that deepened our ties to Berlin’s life sciences community, connected us with qualified prospects, engaged current clients, and strengthened our market position.',
    name: 'Rizgar S.',
    role: 'Founder, Sciential',
    image: '/images/testimonials/rizgar-s.webp',
  },
  paulina: {
    quote:
      'One event led to a platform feature, a follow-up meeting, market analysis, and a project proposal with a CEO in the AI-for-CRO and pharma space.',
    name: 'Paulina G.',
    role: 'Founder, lifesciences.digital',
    image: '/images/testimonials/paulina-g.webp',
  },
}

export const founders = [
  {
    name: 'Nicholas C. Fiorenza',
    role: 'Co-Founder',
    bio: 'Entrepreneur and community builder with 15+ years of industry experience. Building and growing life sciences startups and communities since 2018.',
    image: '/images/people/nicholas-fiorenza.webp', // TODO replace — brief notes this photo needs to change
    linkedin: '', // TODO add LinkedIn profile URL
  },
  {
    name: 'Csaba Bujna',
    role: 'Co-Founder',
    bio: 'European Director of Life Sciences Business Development with 15+ years of industry experience. Building and growing professional communities since 2011.',
    image: '/images/people/csaba-bujna.webp',
    linkedin: '', // TODO add LinkedIn profile URL
  },
]

/**
 * 2027 Volunteers & Ambassadors roster (About page). Shown as a roster, not group photos.
 * TODO: fill in real names, roles, hubs, headshots (Sasha's photos) and LinkedIn links.
 * Leave image '' to show initials. Remove `placeholder: true` once a row is real.
 */
export const team = [
  { name: 'Belma', role: 'Team', hub: '', image: '', linkedin: '', placeholder: true }, // TODO full name + role
  { name: 'Ambassador', role: 'Ambassador', hub: 'Berlin', image: '', linkedin: '', placeholder: true },
  { name: 'Ambassador', role: 'Ambassador', hub: 'Rhein-Main-Neckar', image: '', linkedin: '', placeholder: true },
  { name: 'Ambassador', role: 'Ambassador', hub: 'Basel–Zürich', image: '', linkedin: '', placeholder: true },
  { name: 'Volunteer', role: 'Volunteer', hub: 'Berlin', image: '', linkedin: '', placeholder: true },
  { name: 'Volunteer', role: 'Volunteer', hub: 'Berlin', image: '', linkedin: '', placeholder: true },
  { name: 'Volunteer', role: 'Volunteer', hub: 'Rhein-Main-Neckar', image: '', linkedin: '', placeholder: true },
  { name: 'Volunteer', role: 'Volunteer', hub: 'Basel–Zürich', image: '', linkedin: '', placeholder: true },
]

const org = (file, name) => ({ name, src: `/images/logos/organizations/${file}.png` })
const sp = (file, name, dark = false) => ({ name, src: `/images/logos/sponsors/${file}.png`, dark })

/**
 * Home-page logo wall — bigger names plus a few strong startups (max 15–18).
 * Approved for use. Roche, Novartis and NVIDIA added (logos from Wikimedia Commons);
 * idalab, Galagos, Capgemini, Glycothera and CheckImmune removed to stay at 18.
 */
export const networkOrganizations = [
  org('roche', 'Roche'),
  org('novartis', 'Novartis'),
  org('bayer', 'Bayer'),
  org('pfizer', 'Pfizer'),
  org('sanofi', 'Sanofi'),
  org('biontech', 'BioNTech'),
  org('merck', 'Merck'),
  org('gsk', 'GSK'),
  org('johnson-johnson', 'Johnson & Johnson Innovative Medicine'),
  org('nvidia', 'NVIDIA'),
  org('charite', 'Charité – Universitätsmedizin Berlin'),
  org('max-delbrueck-center', 'Max Delbrück Center'),
  org('accenture', 'Accenture'),
  org('centogene', 'Centogene'),
  org('aignostics', 'Aignostics'),
  org('tissuse', 'TissUse'),
  org('cellbricks', 'Cellbricks'),
  org('molecule', 'Molecule'),
]

/** "Past event sponsors" — from the 2026 sponsorship deck. TODO confirm approval to display. */
export const pastSponsors = [
  sp('berlin-partner', 'Berlin Partner'),
  sp('castor', 'Castor'),
  sp('cdd-vault', 'CDD Vault'),
  sp('kadans', 'Kadans Science Partner'),
  sp('usdm-life-sciences', 'USDM Life Sciences'),
  sp('merantix-momentum', 'Merantix Momentum'),
  sp('eclinical', 'eClinical Solutions'),
  sp('testblu', 'testblu diagnostics'),
  // sp('longevity-global', 'Longevity Global'), // hidden: logo too grainy — re-enable with a better file
  // sp('efor', 'Efor'), // hidden: logo too grainy — re-enable with a better file
  // sp('plamper-consulting', 'Plamper Consulting'), // hidden: logo too grainy — re-enable with a better file
  // sp('berlin-business-office-usa', 'Berlin Business Office USA'), // hidden: logo too grainy — re-enable with a better file
  sp('sciential', 'Sciential', true),
  sp('frontwell-solutions', 'FrontWell Solutions', true),
]

/** Six pillars of "Community as Infrastructure". `icon` names map to components/ui/Icon.jsx; `to` makes the card a link. */
export const pillars = [
  { icon: 'events', title: 'Events & Networking', text: 'Get matched with the right people in person, and learn from experts at curated roundtables.', to: '/events' },
  { icon: 'platform', title: 'Online Community', text: 'One shared space across all hubs to ask questions, find mentors and keep relationships going.', to: '/community' },
  { icon: 'career', title: 'Career Advancement', text: 'Navigate your next career move — or, if you’re hiring, find specialist talent through people who know the field.', to: '/careers' },
  { icon: 'data', title: 'Data & Intelligence', text: 'Your participation helps us surface the people and opportunities most relevant to you.' },
  { icon: 'venture', title: 'Venture Building', text: 'Meet the co-founders, advisors and investors you need to start and scale a company.' },
  { icon: 'cities', title: 'Multi-City Collaboration', text: 'Tap into peers across Berlin, Rhein-Main-Neckar and Basel–Zürich, not just your own city.' },
]

export const verticals = ['Biotech', 'Pharma', 'Digital Health', 'MedTech', 'AI']

export const cities = [
  {
    city: 'Berlin',
    country: 'Germany',
    text: 'Germany’s startup capital: early-stage biotech, digital health and AI/deep tech, plus Charité research.',
    image: '/images/photos/berlin.webp',
  },
  {
    city: 'Rhein-Main-Neckar',
    country: 'Germany',
    text: 'Key pharma, biotech, industrial innovation and drug development — with physical AI and robotics.',
    image: '/images/photos/frankfurt.webp', // Frankfurt skyline (Wikimedia Commons)
    credit: { text: 'Photo: Nicolas Scheuer, CC BY-SA 2.5 (color-edited)', href: 'https://commons.wikimedia.org/wiki/File:Skyline_Frankfurt_am_Main.jpg' },
  },
  {
    city: 'Basel–Zürich',
    country: 'Switzerland',
    text: 'A global pharma and biotech center with deep pockets of capital and deep tech.',
    image: '/images/photos/basel.webp', // Rhine in Basel (Wikimedia Commons)
    credit: { text: 'Photo: Norbert Aepli, CC BY 4.0 (color-edited)', href: 'https://commons.wikimedia.org/wiki/File:2015-10-04_Basel_0204.JPG' },
  },
]

/**
 * Roundtable topics (Events page). DRAFT list of 12 — compiled from the review
 * call and the 2026 event calendar. TODO: confirm topics and add past companies.
 */
export const roundtableTopics = [
  { topic: 'AI & LLMs in Life Sciences', icon: 'ai' },
  { topic: 'Agentic AI solutions', icon: 'ai' },
  { topic: 'Validating AI in regulated environments', icon: 'shield' },
  { topic: 'Regulatory & quality', icon: 'shield' },
  { topic: 'Clinical development & trials', icon: 'clinical' },
  { topic: 'Go-to-market & commercialization', icon: 'growth' },
  { topic: 'Market access & reimbursement', icon: 'reach' },
  { topic: 'Digital health & DiGA', icon: 'platform' },
  { topic: 'Health data & interoperability', icon: 'data' },
  { topic: 'Startup fundraising & venture building', icon: 'venture' },
  { topic: 'Longevity & healthspan', icon: 'longterm' },
  { topic: 'Sustainability in Life Sciences', icon: 'leaf' },
]

/** Companies whose experts have led roundtables (CDD Vault and Co.Lab from the Life Sciences Startups event slide). */
export const pastRoundtableHosts = ['NVIDIA', 'Nebius', 'Visium', 'Bayer', 'CDD Vault', 'Co.Lab']
