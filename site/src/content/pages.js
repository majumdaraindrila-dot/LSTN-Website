/**
 * ============================================================================
 *  PAGE COPY
 * ============================================================================
 *  All visible text for each page lives here, in page order.
 *
 *  Copy rules (from the v1 review — see docs/MESSAGING.md):
 *   • Speak to the visitor: "you" and "we" — never "LSTN does…"
 *   • Every page: what it is → why you should care → the outcome → proof → ONE CTA
 *   • Each benefit from the benefits library appears once per page — no repeats
 *   • American English ("aging", "organization")
 *
 *  CTA destinations: `to` = page on this site, `href: 'circle'` = Circle link
 *  from site.js, any other `href` = external URL.
 * ============================================================================
 */

const JOIN = { label: 'Join the Network', href: 'circle' }

export const home = {
  hero: {
    eyebrow: 'Home',
    title: 'Advance yourself. Advance health.',
    highlight: 'Advance health.', // shown in lime
    text: 'Join a peer-to-peer community of founders, scientists, operators and investors across Life Sciences and Tech. Meet the people you need, learn what comes next — from AI to regulation — and grow your career or your company.',
    primary: JOIN,
    // Active speed-networking shot: one pair in front, more behind (Nov 2026 event).
    image: '/images/photos/events/speed-networking-pairs.webp',
    imagePosition: 'center 40%',
    video: null, // TODO optional, e.g. '/videos/hero.mp4'
  },
  proof: {
    title: 'Connecting the people building the future of health.',
  },
  why: {
    eyebrow: 'Why we exist',
    title: 'From silos to convergence.',
    text: 'The biggest challenges in health won’t be solved by one technology, company or discipline. We bring together the people, knowledge, technology and capital that need to meet — so the ecosystem can move faster, together.',
    infraTitle: 'Community as infrastructure.',
    infraText: 'You grow by being connected. When you grow, so does the future of health.',
    image: '/images/photos/events/table-conversation-lively.webp',
    imageCaption: 'Roundtable conversations in Berlin',
  },
  whatWeDo: {
    eyebrow: 'What we do',
    title: 'One network. Six ways to grow.',
    text: 'Everything we build — online and in person — is designed to give you a tangible result today, while moving health forward tomorrow.',
  },
  events: {
    eyebrow: 'Events',
    title: 'Skip the noise. Meet the right people.',
    text: [
      'Big conferences are expensive, crowded and leave the connecting to chance.',
      'Our evenings are small by design: you’re matched with relevant people, you join a focused conversation with experts, and you leave with follow-ups — not a stack of business cards.',
    ],
    format: [
      { title: 'Matched 1:1 conversations', text: 'We pair you with the people you should be talking to. No cold approaching.' },
      { title: 'Expert-led roundtables', text: 'Practical insight on AI, regulation, clinical and go-to-market from people doing the work.' },
      { title: 'Open networking', text: 'Continue the conversations that matter most to you.' },
    ],
    images: ['/images/photos/events/speed-networking-table.webp', '/images/photos/events/roundtable-group.webp', '/images/photos/events/one-to-one-chat.webp'],
    more: { label: 'How our events work', to: '/events' },
  },
  outcomes: {
    eyebrow: 'Proof',
    title: 'Connections that turn into outcomes.',
    text: 'What members tell us happened after they met someone through us.',
  },
  network: {
    eyebrow: 'The network',
    title: 'Who you’ll meet.',
    text: 'People from global pharma, leading research institutes and fast-growing startups across:',
    orgsTitle: 'Organizations in our network',
  },
  community: {
    eyebrow: 'Community',
    title: 'Local roots. Global reach.',
    text: 'Meet in person in three Life Sciences hubs and stay connected online between events — with mentors, peers and answers when you need them.',
    more: { label: 'Why a community', to: '/community' },
  },
  careers: {
    eyebrow: 'Careers',
    title: 'Hire faster. Get hired smarter.',
    companies: { title: 'For companies', text: 'Find hard-to-find talent through people who understand your field — faster and at a fraction of agency costs.' },
    talent: { title: 'For professionals', text: 'Get access to a trusted network of companies, hiring insights and roles you won’t find on job boards.' },
    more: { label: 'Explore careers', to: '/careers' },
  },
  partners: {
    eyebrow: 'Partners',
    title: 'Put your company in the room.',
    text: 'Reach decision-makers, lead the conversation at roundtables and build relationships that turn into business.',
    more: { label: 'Partner with us', to: '/partners' },
  },
  finalCta: {
    title: 'Your next connection is waiting.',
    text: 'Join thousands of people advancing their careers, companies and the future of health.',
    primary: JOIN,
  },
}

export const about = {
  hero: {
    eyebrow: 'About us',
    title: 'Connecting people. Breaking silos. Advancing health.',
    text: 'We’re a community of people across Life Sciences and Tech who help each other grow — because better-connected people build better health.',
    image: '/images/photos/events/roundtable-women.webp',
    imagePosition: 'center 35%',
  },
  mission: {
    title: 'Our mission',
    text: 'To connect you with the people, knowledge and opportunities you need to grow — and, together, to break down the silos holding health back.',
  },
  vision: {
    title: 'Our vision',
    text: 'A connected global ecosystem where every person who wants to advance health has the network to do it.',
  },
  story: {
    eyebrow: 'Why we started',
    title: 'Great connections shouldn’t depend on expensive conferences.',
    text: [
      'We kept seeing the same thing: talented people and companies who should know each other, scattered across networks that never meet. Big events cost a lot and rarely lead anywhere.',
      'So we built the alternative — small, focused events and an online community where the right introductions happen by design.',
      'Today, founders, scientists, operators, investors and industry leaders use it to learn, find mentors, hire, get hired and close deals.',
    ],
    image: '/images/photos/events/matched-conversation.webp',
  },
  ecosystem: {
    eyebrow: 'Our model',
    title: 'From fragmented ecosystems to one learning system.',
    text: 'Science, technology and data only reach their potential when they feed into each other. Community is the infrastructure that makes that happen.',
  },
  team: {
    eyebrow: 'Founders & team',
    title: 'The people behind the network.',
    text: 'Built by Life Sciences leaders and builders — and powered by volunteers and ambassadors in every hub.',
    volunteersTitle: 'Volunteers & Ambassadors',
    teamPhoto: '/images/photos/events/team-volunteers.webp',
    teamPhotoCaption: 'Part of the team behind our Berlin events.'
  },
  finalCta: {
    title: 'The future of health is built together.',
    text: 'Be part of it.',
    primary: JOIN,
  },
}

export const events = {
  hero: {
    eyebrow: 'Events',
    title: 'Skip the conference and social media noise.',
    text: 'Small, focused evenings where you’re matched with the right peers, hear from people at the cutting edge, and leave with real next steps.',
    image: '/images/photos/events/event-room-welcome.webp',
    video: null, // TODO optional short highlight video, e.g. '/videos/events-hero.mp4'
  },
  formats: {
    eyebrow: 'What it is',
    title: 'Two formats. One evening.',
    text: 'Three hours that combine targeted introductions with practical insight.',
    cards: [
      { title: 'Speed networking', text: 'Short 1:1 conversations with people we’ve matched to you — so every introduction is worth your time.', image: '/images/photos/events/speed-networking-focus.webp' },
      { title: 'Expert roundtables', text: 'Small-group discussions led by practitioners, where you can ask the questions you can’t ask on stage.', image: '/images/photos/events/expert-roundtable.webp' },
    ],
  },
  outcomes: {
    eyebrow: 'What you leave with',
    title: 'Every connection counts.',
    text: 'No one comes for the format. You come for what happens next.',
    items: [
      { icon: 'connections', title: 'The right contacts', text: 'Customers, partners, investors, mentors or your next hire — chosen for relevance, not luck.' },
      { icon: 'knowledge', title: 'An edge on what’s next', text: 'Insight on AI, regulation and market shifts from the people shaping them.' },
      { icon: 'opportunities', title: 'Concrete follow-ups', text: 'Pilots, projects and contracts have started at our tables.' },
    ],
    formatLine: ['3 hours', 'Matched 1:1 conversations', 'Expert-led roundtables', 'Open networking'],
  },
  topics: {
    eyebrow: 'Roundtable topics',
    title: 'What we’ve discussed.',
    text: 'Each event has an overarching theme. These are the conversations our roundtables keep coming back to.',
    pastHostsTitle: 'Roundtables led by experts from',
  },
  cities: {
    eyebrow: 'Where we meet',
    title: 'Three Life Sciences hubs.',
    text: 'Local connections with cross-border reach.',
  },
  highlights: {
    eyebrow: 'Highlights',
    title: 'See it for yourself.',
    text: 'From AI in Life Sciences to startup nights — a look inside the room.',
    items: [
      { topic: 'Life Sciences Startups', image: '/images/photos/events/life-sciences-startups-screen.webp', video: 'lifeSciencesStartups' },
      { topic: 'AI × Life Sciences', image: '/images/photos/events/roundtable-insights.webp', video: 'aiInLifeSciences' },
      { topic: 'Expert roundtables', image: '/images/photos/events/roundtable-circle.webp' },
      { topic: 'Speed networking', image: '/images/photos/events/pairs-networking-room.webp' },
    ],
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'What happened next.',
  },
  finalCta: {
    title: 'Don’t miss the next one.',
    text: 'Events are announced first in our community. Join to get your invite.',
    primary: JOIN,
  },
}

export const community = {
  hero: {
    eyebrow: 'Community',
    title: 'Your peers in Life Sciences and Tech. All year round.',
    text: 'A place to ask, share, learn and be found — online every day, and in person in your hub.',
    image: '/images/photos/events/host-lstn-banner.webp',
  },
  why: {
    eyebrow: 'Why a community',
    title: 'Not just another event.',
    text: 'At a generic event you meet whoever happens to be there. In a community, you meet people who share your field, your challenges and your ambition — again and again.',
    points: [
      { title: 'Like-minded people', text: 'Everyone is building in Life Sciences and Tech, so conversations go deep, fast.' },
      { title: 'A sense of belonging', text: 'Familiar faces at every event, and people who remember what you’re working on.' },
      { title: 'Help that keeps going', text: 'Relationships continue online long after the evening ends.' },
    ],
  },
  outcomes: {
    eyebrow: 'What you get',
    title: 'Become who you want to be — faster.',
    text: 'Founders become better founders. Business development (BD) people get more shots on goal. Scientists find their way into industry. Here’s how.',
    items: [
      { icon: 'mentor', title: 'Find a mentor — or become one', text: 'Learn from people a few steps ahead, or give back to the next generation of scientists and founders.' },
      { icon: 'knowledge', title: 'Get your questions answered', text: 'Ask the community about regulation, fundraising, hiring or AI and get answers from people who’ve been there.' },
      { icon: 'growth', title: 'Upskill for the age of AI', text: 'Stay current on LLMs, agentic tools, validation and the frameworks reshaping regulated work.' },
      { icon: 'connections', title: 'Build a network that lasts', text: 'Grow relationships across companies, hubs and disciplines that compound over your career.' },
    ],
  },
  hubs: {
    eyebrow: 'Where we meet',
    title: 'Three hubs. One network.',
    text: 'Meet locally, connect globally — with members across Germany, Switzerland and beyond.',
  },
  platform: {
    eyebrow: 'Online platform',
    title: 'Between events, it continues online.',
    text: 'One shared space for every hub, on Circle. Here’s what’s inside.',
    // Real spaces in our Circle community (icon names map to lucide icons in Community.jsx)
    features: [
      { icon: 'megaphone', title: 'Member Central', text: 'Announcements, self-paced onboarding and a member directory to find the right people.' },
      { icon: 'hand', title: 'Introduce Yourself', text: 'Share what you’re building and who you want to meet — so the right people find you.' },
      { icon: 'forum', title: 'Community Forum', text: 'Ask, share and discuss with peers across every hub.' },
      { icon: 'briefcase', title: 'Careers', text: 'Roles, hiring trends and career advice from people in the field.' },
      { icon: 'zap', title: 'Matchmaking Hub', text: 'Speed Circle Live sessions plus Seeking & Offering boards to get exactly what you need.' },
    ],
    // Floating highlights around the screenshot
    callouts: [
      { icon: 'zap', title: 'Speed Circle Live', text: 'Online matchmaking', pos: 'tl' },
      { icon: 'search', title: 'Seeking & Offering', text: 'Ask for what you need', pos: 'r' },
      { icon: 'hand', title: 'Introduce yourself', text: 'Get found by the right people', pos: 'bl' },
    ],
    screenshot: '/images/circle-screenshot.webp',
  },
  finalCta: {
    title: 'Find your people.',
    text: 'Join the network and meet your peers online today.',
    primary: JOIN,
  },
}

export const careers = {
  hero: {
    eyebrow: 'Careers',
    title: 'Hire faster. Get hired smarter.',
    text: 'Community-based recruitment for Life Sciences and Tech — built on relationships, not keyword searches.',
    image: '/images/photos/events/speed-networking-room.webp',
    imageA: '/images/photos/events/speed-networking-room.webp',
    imageB: '/images/photos/events/table-conversations.webp',
  },
  why: {
    eyebrow: 'Why it works',
    title: 'Beyond job boards and generalist recruiters.',
    text: 'We already know the people. That changes who you can reach and how fast.',
    community: ['Connection first, then the role', 'An industry-native network', 'Introductions based on knowledge and trust', 'Reaches people who aren’t actively looking'],
    traditional: ['Job posting first', 'Broad, generic candidate searches', 'CV-led introductions', 'Limited to active applicants'],
    note: 'These describe the two approaches, not guaranteed results.',
  },
  companies: {
    eyebrow: 'For companies',
    title: 'Cheaper. Faster. Better.',
    text: 'Specialist roles take months to fill. Generalist recruiters don’t understand the science, send irrelevant CVs and charge a fortune. We work differently.',
    image: '/images/photos/events/roundtable-company-table.webp',
    benefits: [
      { icon: 'reach', title: 'People who get the role', text: 'We understand Life Sciences and Tech, so you only see candidates who fit.' },
      { icon: 'speed', title: 'Shortlists in days', text: 'We already know our talent pool and can identify potential hires fast.' },
      { icon: 'cost', title: 'A fraction of agency fees', text: 'And we only take on searches where we know we can help.' },
    ],
  },
  professionals: {
    eyebrow: 'For professionals',
    title: 'Opportunities you won’t find elsewhere.',
    text: 'Get matched with roles through a network of companies we know and trust — with less competition than on job boards.',
    image: '/images/photos/events/two-people-table-talk.webp',
    benefits: [
      { icon: 'trusted', title: 'Trusted company network', text: 'Direct access to hiring managers at companies we’ve worked with.' },
      { icon: 'insight', title: 'Inside insight', text: 'Know what a company is really like before you apply.' },
      { icon: 'globe', title: 'Unique roles', text: 'Including English-speaking jobs in the DACH region for international talent.' },
    ],
  },
  resources: {
    eyebrow: 'Career community',
    title: 'Get guidance from peers who’ve done it.',
    text: 'Our career space on Circle keeps you ahead between opportunities.',
    items: [
      { icon: 'growth', title: 'Hiring trends', text: 'What companies are hiring for, and where.' },
      { icon: 'insight', title: 'Positioning', text: 'CV, LinkedIn and interview advice for Life Sciences roles.' },
      { icon: 'connections', title: 'Ask & share', text: 'Questions answered by peers and hiring managers.' },
    ],
  },
  finalCta: {
    title: 'Great careers and great teams start with the right people.',
    companies: { title: 'Hiring?', text: 'Share the role in our Dealmakers space and meet people who already know the field.', cta: { label: 'Find talent', href: 'findTalent' } },
    professionals: { title: 'Looking?', text: 'Tell us what you offer in our Offering space so we can match you with the right companies.', cta: { label: 'Get matched', href: 'talentForm' } },
  },
}

export const partners = {
  hero: {
    eyebrow: 'Partners & sponsors',
    title: 'Get in front of the people who decide.',
    text: 'Partner with us to meet founders, executives and buyers across Life Sciences and Tech — in rooms small enough for real conversations.',
    image: '/images/photos/events/speed-networking-rows.webp',
  },
  audience: {
    eyebrow: 'Who you’ll reach',
    title: 'Decision-makers, not passers-by.',
    text: 'Our audience spans biotech, pharma, digital health, medtech and AI — and most are senior.',
    note: 'Audience composition based on 2026 sponsorship-deck figures.', // TODO update with current Circle data
    composition: [
      { label: 'Vertical', parts: [['Biotech', 30], ['Pharma', 25], ['Digital Health', 25], ['MedTech', 20]] },
      { label: 'Company type', parts: [['Startups', 40], ['Scale-ups', 25], ['Growth', 20], ['Corporate', 15]] },
      { label: 'Seniority', parts: [['Executive', 35], ['Senior', 30], ['Manager', 25], ['Academic', 10]] },
      { label: 'Function', parts: [['Commercial', 30], ['R&D', 25], ['Leadership', 25], ['IT', 20]] },
    ],
  },
  benefits: {
    eyebrow: 'What you get',
    title: 'Visibility that turns into business.',
    text: 'Every partnership is built around outcomes you can measure.',
    items: [
      { icon: 'bizdev', title: 'Pipeline', text: 'Meet qualified prospects and collaborators face to face.' },
      { icon: 'leadership', title: 'Thought leadership', text: 'Host a roundtable on the topic you want to own.' },
      { icon: 'match', title: 'Targeted introductions', text: 'We connect you with the profiles that matter to your business.' },
      { icon: 'visibility', title: 'Presence', text: 'Be seen before, during and after each event — online and offline.' },
    ],
  },
  sponsorship: {
    eyebrow: 'Sponsorship by region',
    title: 'Choose your hub.',
    text: 'Each region has its own audience and calendar.',
    regions: [
      { key: 'berlin', title: 'Berlin', country: 'Germany', text: 'Founders, operators and industry leaders in Germany’s startup capital.', deckLabel: 'View Berlin deck' },
      { key: 'frankfurt', title: 'Frankfurt Rhein-Main', country: 'Germany', text: 'One of Germany’s key pharma, biotech and innovation regions.', deckLabel: 'View deck' },
      { key: 'basel', title: 'Basel–Zürich', country: 'Switzerland', text: 'Switzerland’s Life Sciences and technology ecosystem.', deckLabel: 'View deck' },
    ],
  },
  sponsors: {
    eyebrow: 'Past event sponsors',
    title: 'In good company.',
  },
  stories: {
    eyebrow: 'Success stories',
    title: 'What partners got out of it.',
  },
  finalCta: {
    title: 'Let’s grow your business together.',
    text: 'Tell us what you want to achieve and we’ll put together the right package.',
    primary: { label: 'Become a Partner', to: '/contact?topic=partnerships' },
  },
}

export const contact = {
  hero: {
    eyebrow: 'Contact',
    title: 'Let’s talk.',
    text: 'A question, an idea or a partnership in mind? We’d love to hear from you.',
    image: '/images/photos/events/business-handshake.webp',
    imagePosition: 'center 40%',
  },
  types: {
    title: 'How can we help?',
    text: 'Pick a topic and we’ll make sure your message reaches the right person.',
    cards: [
      { icon: 'mail', title: 'General', text: 'Anything else on your mind.', topic: 'general' },
      { icon: 'bizdev', title: 'Partnerships', text: 'Sponsorship and partnership opportunities.', topic: 'partnerships' },
      { icon: 'connections', title: 'Community', text: 'Hubs, membership and volunteering.', topic: 'community' },
      { icon: 'events', title: 'Careers & Events', text: 'Hiring through us, or event questions.', topic: 'careers' },
    ],
  },
  form: {
    title: 'Send us a message.',
    text: 'We usually reply within two working days.', // TODO confirm response time
    topics: [
      { value: 'general', label: 'General' },
      { value: 'partnerships', label: 'Partnerships & Sponsorships' },
      { value: 'community', label: 'Community' },
      { value: 'events', label: 'Events' },
      { value: 'careers', label: 'Careers & Recruitment' },
    ],
    success: 'Thank you — your message has been sent. We’ll get back to you soon.',
    error: 'Sorry, something went wrong sending your message. Please try again or email us directly.',
  },
  social: {
    title: 'Prefer to reach out directly?',
    text: 'Email us, or follow along where the community lives.',
  },
  next: {
    title: 'What happens next',
    steps: [
      'We read every message ourselves.',
      'The right person on the team replies, usually within two working days.',
      'If it makes sense, we set up a short call.',
    ],
  },
  hubsTitle: 'Where we meet',
}
