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
    company: { name: 'Temedica' }, // TODO add logo file
    role: 'Consultant, Temedica', // Home brief lists "Angel Investor and Consultant" — TODO confirm preferred title
    image: '/images/testimonials/dennis-k.webp',
  },
  julian: {
    quote:
      'LSTN created the connection that sparked a new market access project for data- and AI-driven health tech companies.',
    name: 'Julian B.',
    company: { name: 'idalab', src: '/images/logos/organizations/idalab.png' },
    role: 'Associate Principal, Idalab',
    image: '/images/testimonials/julian-b.webp',
  },
  rizgar: {
    quote:
      'We co-organized a roundtable that deepened our ties to Berlin’s life sciences community, connected us with qualified prospects, engaged current clients, and strengthened our market position.',
    name: 'Rizgar S.',
    company: { name: 'Sciential', src: '/images/logos/sponsors/sciential.png', mono: true },
    role: 'Founder, Sciential',
    image: '/images/testimonials/rizgar-s.webp',
  },
  paulina: {
    quote:
      'One event led to a platform feature, a follow-up meeting, market analysis, and a project proposal with a CEO in the AI-for-CRO and pharma space.',
    name: 'Paulina G.',
    company: { name: 'lifesciences.digital' }, // TODO add logo file
    role: 'Founder, lifesciences.digital',
    image: '/images/testimonials/paulina-g.webp',
  },
}

export const founders = [
  {
    name: 'Nicholas C. Fiorenza',
    role: 'Co-Founder',
    bio: 'Entrepreneur and community builder with 15+ years of industry experience. Building and growing life sciences startups and communities since 2018.',
    image: '/images/people/nicholas-fiorenza.webp',
    linkedin: 'https://www.linkedin.com/in/nicholascharlesfiorenza/',
  },
  {
    name: 'Csaba Bujna',
    role: 'Co-Founder',
    bio: 'European Director of Life Sciences Business Development with 15+ years of industry experience. Building and growing professional communities since 2011.',
    image: '/images/people/csaba-bujna.webp',
    linkedin: 'https://www.linkedin.com/in/csababujna/',
  },
]

/**
 * Volunteers & Ambassadors (About page), in three groups.
 * Photos: save a square headshot as /images/people/<first-last>.webp and set `image`
 * to that path. Leave image '' to show initials.
 */
export const chapterLeads = [
  { name: 'Nicholas Fiorenza', hub: 'Berlin', image: '/images/people/nicholas-fiorenza-avatar.webp', linkedin: 'https://www.linkedin.com/in/nicholascharlesfiorenza/' },
  { name: 'Csaba Bujna', hub: 'Switzerland', image: '/images/people/csaba-bujna.webp', linkedin: 'https://www.linkedin.com/in/csababujna/' },
  { name: 'Belma Alispahić', hub: 'Rhein-Main', image: '/images/people/belma-alispahic.webp', linkedin: 'https://www.linkedin.com/in/balispahic/' },
]

export const volunteers = [
  { name: 'Aindrila Majumdar', image: '/images/people/aindrila-majumdar.webp', linkedin: 'https://www.linkedin.com/in/aindrila-majumdar-5b48721b4/' },
  { name: 'Alexandra Vasilyeva', image: '/images/people/alexandra-vasilyeva.webp', linkedin: 'https://www.linkedin.com/in/alexandra-vasilyeva-dphil-146b031a9/' },
  { name: 'Avani Srivastava', image: '/images/people/avani-srivastava.webp', linkedin: 'https://www.linkedin.com/in/avani-srivastava-a60b021b1/' },
  { name: 'Benjamin Adeline', image: '/images/people/benjamin-adeline.webp', linkedin: 'https://www.linkedin.com/in/benjamin-adeline-cybersecurity/' },
  { name: 'Ishwari Katwe', image: '/images/people/ishwari-katwe.webp', linkedin: 'https://www.linkedin.com/in/ishwari-katwe/' },
  { name: 'Nerea Lopez', image: '/images/people/nerea-lopez.webp', linkedin: 'https://www.linkedin.com/in/nerea-lopez-berlin/' },
  { name: 'Pooja Sarngadharan', image: '/images/people/pooja-sarngadharan.webp', linkedin: 'https://www.linkedin.com/in/pooja-sarngadharan-phd-b36b64211/' },
  { name: 'Priya Bose', image: '', linkedin: 'https://www.linkedin.com/in/priyabose/' },
  { name: 'Rana Madanat', image: '/images/people/rana-madanat.webp', linkedin: 'https://www.linkedin.com/in/ranamadanat/' },
  { name: 'Rita Moldován', image: '/images/people/rita-moldovan.webp', linkedin: 'https://www.linkedin.com/in/rita-moldovan/' },
]

export const ambassadors = [
  { name: 'Angelina Lesnikova', image: '/images/people/angelina-lesnikova.webp', linkedin: 'https://www.linkedin.com/in/angelina-lesnikova/' },
  { name: 'Anita Puppe', image: '/images/people/anita-puppe.webp', linkedin: 'https://www.linkedin.com/in/dr-anita-puppe/' },
  { name: 'Bertram Weiss', image: '/images/people/bertram-weiss.webp', linkedin: 'https://www.linkedin.com/in/drbertramweiss/' },
  { name: 'Daniela Nippraschk', image: '/images/people/daniela-nippraschk.webp', linkedin: 'https://www.linkedin.com/in/daniela-nippraschk-a21a20212/' },
  { name: 'Dennis Kwiatkowski', image: '/images/people/dennis-kwiatkowski.webp', linkedin: 'https://www.linkedin.com/in/dennis-kwiatkowski/' },
  { name: 'Giulio Napolitano', image: '/images/people/giulio-napolitano.webp', linkedin: 'https://www.linkedin.com/in/giulio-napolitano/' },
  { name: 'Henrik Seidel', image: '/images/people/henrik-seidel.webp', linkedin: 'https://www.linkedin.com/in/henrikseidel/' },
  { name: 'Ilya Vladimirskiy', image: '/images/people/ilya-vladimirskiy.webp', linkedin: 'https://www.linkedin.com/in/ilya-vladimirskiy/' },
  { name: 'Luka Nićin', image: '/images/people/luka-nicin.webp', linkedin: 'https://www.linkedin.com/in/lukanicin/' },
  { name: 'Niklas Laasch', image: '/images/people/niklas-laasch.webp', linkedin: 'https://www.linkedin.com/in/laasch/' },
  { name: 'Oliver Mende', image: '/images/people/oliver-mende.webp', linkedin: 'https://www.linkedin.com/in/oliver-mende/' },
  { name: 'Pablo-David Rojas', image: '/images/people/pablo-david-rojas.webp', linkedin: 'https://www.linkedin.com/in/pablo-rojas/' },
  { name: 'Holger Brämer', image: '/images/people/holger-braemer.webp', linkedin: 'https://www.linkedin.com/in/holgerbraemer/' },
  { name: 'Nikolai Genov', image: '/images/people/nikolai-genov.webp', linkedin: 'https://www.linkedin.com/in/dr-nikolai-genov-61a69b12b/' },
  { name: 'Thibault Geoui', image: '/images/people/thibault-geoui.webp', linkedin: 'https://www.linkedin.com/in/thibaultgeoui/' },
  { name: 'Nuno Valério', image: '/images/people/nuno-valerio.webp', linkedin: 'https://www.linkedin.com/in/nunovalerio/' },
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
  { icon: 'events', title: 'Events & Networking', image: '/images/photos/events/speed-networking-pairs.webp', text: 'Get matched with the right people in person, and learn from experts at curated roundtables.', to: '/events' },
  { icon: 'platform', title: 'Online Community', image: '/images/photos/events/community-laughing.webp', text: 'One shared space across all hubs to ask questions, find mentors and keep relationships going.', to: '/community' },
  { icon: 'career', title: 'Career Advancement', image: '/images/photos/events/careers-conversation.webp', text: 'Navigate your next career move or, if you’re hiring, find specialist talent through people who know the field.', to: '/careers' },
  { icon: 'data', title: 'Data & Intelligence', image: '/images/photos/events/roundtable-insights.webp', text: 'Your participation helps us surface the people and opportunities most relevant to you.' },
  { icon: 'venture', title: 'Venture Building', image: '/images/photos/events/roundtable-company-table.webp', text: 'Meet the co-founders, advisors and investors you need to start and scale a company.' },
  { icon: 'cities', title: 'Multi-City Collaboration', image: '/images/photos/events/open-networking.webp', text: 'Tap into peers across Berlin, Rhein-Main-Neckar and Basel–Zürich, not just your own city.' },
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
    text: 'Key pharma, biotech, industrial innovation and drug development, with physical AI and robotics.',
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
export const pastRoundtableHosts = [
  { name: 'NVIDIA', src: '/images/logos/organizations/nvidia.png' },
  { name: 'Nebius', src: '/images/logos/organizations/nebius.svg' },
  { name: 'Visium' }, // TODO add logo file (src), shown as text until then
  { name: 'Bayer', src: '/images/logos/organizations/bayer.png' },
  { name: 'CDD Vault', src: '/images/logos/sponsors/cdd-vault.png' },
  { name: 'Co.Lab' }, // TODO add logo file (src), shown as text until then
]
