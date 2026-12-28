/**
 * ============================================================================
 *  PAGE COPY
 * ============================================================================
 *  All visible text for each page lives here, in page order.
 *
 *  Copy rules (v1 + v2 reviews — see docs/MESSAGING.md):
 *   • Speak to the visitor: "you" and "we" — never "LSTN does…"
 *   • Keep it short — "no one is reading long stuff"
 *   • Lead with action words: advance, join, meet
 *   • Every page: what it is → why you should care → the outcome → proof → ONE CTA
 *   • American English ("aging", "organization")
 *
 *  CTA destinations: `to` = page on this site, `href: 'circle'` = a named link
 *  from site.js, any other `href` = external URL.
 * ============================================================================
 */

const JOIN = { label: 'Join the Network', href: 'circle' }

export const home = {
  hero: {
    title: 'Advance yourself. Advance health.', // main tagline (kept in review)
    highlight: 'Advance health.', // shown in lime
    headline: 'A leading network for Life Sciences and Tech, powering the future of health.',
    text: 'Meet the right people, learn what’s next and grow your career or company.',
    phrases: ['Meet the right people.', 'Learn what’s next.', 'Grow your career.', 'Grow your company.'], // shown one at a time
    primary: JOIN,
    image: '/images/photos/events/speed-networking-pairs.webp',
    imagePosition: 'center 40%',
    video: null, // TODO optional, e.g. '/videos/hero.mp4'
  },
  proof: {
    title: 'Connecting the people building the future of health.',
  },
  // 3D scroll scene: three short texts, one per shape (silos, helix, logo)
  convergence: {
    title: 'How separate fields become one network',
    silos: ['Science', 'Technology', 'Data', 'Capital'],
    steps: [
      { title: 'Brilliant people. Separate silos.', text: 'Science, technology, data and capital each hold a piece of the answer.' },
      { title: 'Bring them together.', text: 'The right introductions turn separate fields into shared progress.' },
      { title: 'That’s the network.', text: 'Life Sciences and Tech, advancing health together.' },
    ],
  },
  why: {
    eyebrow: 'Why we exist',
    title: 'From silos to convergence.',
    text: 'Chronic diseases share the same underlying pathways, yet the people tackling them work in silos. We bring science, technology, data and capital together, so you can grow, and health can move faster.',
    infraTitle: 'Community as infrastructure.',
    infraText: 'You grow by being connected. When you grow, so does the future of health.',
    image: '/images/photos/events/table-conversation-lively.webp',
    imageCaption: 'Roundtable conversations in Berlin',
  },
  whatWeDo: {
    eyebrow: 'What we do',
    title: 'One network. Six ways to grow.',
    text: 'Online and in person, everything we build helps you advance today and moves health forward tomorrow.',
  },
  events: {
    eyebrow: 'Events',
    title: 'Skip the noise. Meet the right people.',
    text: [
      'Make new connections in a curated, friendly environment, matched to you, not left to chance.',
    ],
    format: [
      { title: '1:1 speed networking: our flagship', text: 'We match you with the people you should meet. No cold approaching.' },
      { title: 'Expert-led roundtables', text: 'Practical insight on AI, regulation, clinical and go-to-market from people doing the work.' },
      { title: 'Open networking', text: 'Keep the conversations going that matter most to you.' },
    ],
    tunnelLabel: 'Photos from our events: speed networking, expert roundtables and open networking', // photos: public/images/photos/ring/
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
    orgsTitle: 'Some of the organizations in our network',
  },
  community: {
    eyebrow: 'Community',
    title: 'Three hubs and growing.',
    text: 'Meet in person in your hub and stay connected online between events, with mentors, peers and answers when you need them.',
    more: { label: 'Why a community', to: '/community' },
  },
  careers: {
    eyebrow: 'Careers',
    title: 'Hire faster. Get hired smarter.',
    companies: {
      image: '/images/photos/events/roundtable-company-table.webp', title: 'For companies', text: 'Find hard-to-find talent through people who understand your field, at a fraction of agency fees.' },
    talent: {
      image: '/images/photos/events/two-people-table-talk.webp', title: 'For professionals', text: 'Get insider insight and access to a trusted network of companies and roles you won’t find on job boards.' },
    more: { label: 'Explore careers', to: '/careers' },
  },
  partners: {
    eyebrow: 'Partners',
    title: 'Put your brand in the room.',
    text: 'Gain exposure, build your brand and lead the conversation at our expert roundtables.',
    more: { label: 'Partner with us', to: '/partners' },
  },
  finalCta: {
    title: 'Your next connection is waiting.',
    text: 'Join the people advancing their careers, companies and the future of health.',
    primary: JOIN,
  },
}

export const about = {
  hero: {
    eyebrow: 'About us',
    title: 'Connecting people. Breaking silos. Advancing health.',
    text: 'A community of people across Life Sciences and Tech who help each other grow.',
    image: '/images/photos/events/roundtable-women.webp',
    imagePosition: 'center 35%',
  },
  mission: {
    title: 'Our mission',
    text: 'To connect you with the people, knowledge and opportunities you need to grow and, together, to break down the silos holding health back.',
  },
  vision: {
    title: 'Our vision',
    text: 'A connected global ecosystem where everyone who wants to advance health has the network to do it.',
  },
  story: {
    eyebrow: 'Why we started',
    title: 'Great connections shouldn’t depend on expensive conferences.',
    text: [
      'Talented people who should know each other were scattered across networks that never meet. So we built the alternative: curated events and an online community where the right introductions happen by design.',
    ],
    image: '/images/photos/events/matched-conversation.webp',
  },
  team: {
    eyebrow: 'Founders',
    title: 'The people behind the network.',
    text: 'Built by Life Sciences leaders and builders, and powered by volunteers and ambassadors in every hub.',
  },
  crew: {
    eyebrow: 'Volunteers and Ambassadors',
    title: 'The people who make it happen.',
    text: 'Chapter leads run each hub, volunteers bring every event to life, and ambassadors open doors across the industry.',
    photoCaption: 'The Berlin team, 2026',
    groups: {
      leads: { title: 'Chapter Leads', text: 'Running each hub.' },
      volunteers: { title: 'Volunteers', text: 'Making every event happen.' },
      ambassadors: { title: 'Ambassadors', text: 'Opening doors across the industry.' },
    },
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
    title: 'Skip the noise. Make connections that matter.',
    text: 'Curated evenings where you meet the right peers in a friendly setting, hear from people at the cutting edge and leave with real next steps.',
    image: '/images/photos/events/event-room-welcome.webp',
    video: null, // TODO optional short highlight video, e.g. '/videos/events-hero.mp4'
  },
  formats: {
    eyebrow: 'What it is',
    title: 'Our flagship: 1:1 speed networking.',
    text: 'Targeted introductions, practical insight and time to keep talking.',
    cards: [
      { title: '1:1 speed networking', badge: 'Flagship', text: 'Conversations with people we’ve matched to you, so every introduction is worth your time.', image: '/images/photos/events/speed-networking-rows.webp' },
      { title: 'Expert roundtables', text: 'Focused group discussions led by practitioners, where you can ask the questions you can’t ask on stage.', image: '/images/photos/events/expert-roundtable.webp' },
    ],
  },
  outcomes: {
    eyebrow: 'What you leave with',
    title: 'Every connection counts.',
    text: 'You come for what happens next.',
    items: [
      { icon: 'connections', title: 'The right contacts', text: 'Partners, investors, mentors or your next hire, chosen for relevance, not luck.' },
      { icon: 'knowledge', title: 'An edge on what’s next', text: 'Insight on AI, regulation and market shifts from the people shaping them.' },
      { icon: 'opportunities', title: 'Concrete follow-ups', text: 'Pilots, projects and contracts have started at our tables.' },
    ],
    formatLine: ['1:1 speed networking', 'Expert-led roundtables', 'Open networking'],
  },
  topics: {
    eyebrow: 'Roundtable topics',
    title: 'What we’ve discussed.',
    text: 'Each event has an overarching theme. These are the conversations our roundtables keep coming back to.',
    pastHostsTitle: 'Roundtables led by experts from',
  },
  cities: {
    eyebrow: 'Where we meet',
    title: 'Three hubs and growing.',
    text: 'Local connections with cross-border reach.',
    comingSoon: { title: 'More coming online soon', text: 'New hubs are on the way. Join the network to hear first, or help start one in your city.' },
  },
  highlights: {
    eyebrow: 'Highlights',
    title: 'See it for yourself.',
    text: 'From AI in Life Sciences to startup nights: a look inside the room.',
    items: [
      { topic: 'Life Sciences Startups', image: '/images/photos/events/life-sciences-startups-screen.webp', video: 'lifeSciencesStartups' },
      { topic: 'AI × Life Sciences', image: '/images/photos/events/roundtable-insights.webp', video: 'aiInLifeSciences' },
      { topic: 'Expert roundtables', image: '/images/photos/events/roundtable-circle.webp' },
      { topic: '1:1 speed networking', image: '/images/photos/events/pairs-networking-room.webp' },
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
    title: 'Your virtual home in Life Sciences and Tech.',
    text: 'One place across every hub to ask, share, learn and be found. Online 24/7, and in person at our events.',
    image: '/images/photos/events/host-lstn-banner.webp',
  },
  platform: {
    eyebrow: 'Online platform',
    title: 'Between events, connect 24/7.',
    text: 'Our community lives on Circle. Here’s what’s inside.',
    // Real spaces in our Circle community (icon names map to lucide icons in Community.jsx)
    features: [
      { icon: 'megaphone', title: 'Member Central', text: 'Announcements, onboarding and a member directory to find the right people.' },
      { icon: 'hand', title: 'Introduce Yourself', text: 'Share what you’re building and who you want to meet.' },
      { icon: 'forum', title: 'Community Forum', text: 'Ask, share and discuss with peers across every hub.' },
      { icon: 'briefcase', title: 'Careers', text: 'Roles, hiring trends and career advice from people in the field.' },
      { icon: 'zap', title: 'Matchmaking Hub', text: 'Speed Circle Live sessions plus Seeking & Offering boards.' },
    ],
    callouts: [
      { icon: 'zap', title: 'Speed Circle Live', text: 'Online matchmaking', pos: 'tl' },
      { icon: 'search', title: 'Seeking & Offering', text: 'Ask for what you need', pos: 'r' },
      { icon: 'hand', title: 'Introduce yourself', text: 'Get found by the right people', pos: 'bl' },
    ],
    screenshot: '/images/circle-screenshot.webp', // TODO update with Nicholas's new Circle screenshots
  },
  tribe: {
    eyebrow: 'Why a community',
    title: 'Not just another event. Your tribe.',
    text: 'At a generic event you meet whoever happens to be there. Here you belong to a group that shares your field, your challenges and your ambition.',
    pillars: [
      { title: 'Togetherness', text: 'People building in Life Sciences and Tech, side by side.' },
      { title: 'Rituals', text: 'Regular events, Speed Circle Live and intros that keep you connected.' },
      { title: 'Identity', text: 'A network you’re proud to be part of.' },
      { title: 'Belonging', text: 'Familiar faces who remember what you’re working on.' },
      { title: 'Engagement', text: 'Members who show up, share and help each other.' },
    ],
  },
  outcomes: {
    eyebrow: 'What you get',
    title: 'Level up.',
    text: 'Founders become better founders. Business development (BD) people get more shots on goal. Scientists find their way into industry.',
    items: [
      { icon: 'growth', title: 'Upskill for the age of AI', text: 'Stay current on LLMs, agentic tools, validation and the rules reshaping regulated work.' },
      { icon: 'mentor', title: 'Find a mentor, or become one', text: 'Learn from people a few steps ahead, or give back to the next generation.' },
      { icon: 'connections', title: 'Build a network that lasts', text: 'Relationships across companies, hubs and disciplines that compound over your career.' },
      { icon: 'knowledge', title: 'Get your questions answered', text: 'Regulation, fundraising, hiring or AI, answered by people who’ve been there.' },
    ],
  },
  hubs: {
    eyebrow: 'Where we meet',
    title: 'Three hubs and growing.',
    text: 'Meet locally, connect globally, with members across Germany, Switzerland and beyond.',
  },
  photos: [ // 3D photo stack next to the numbers
    { src: '/images/photos/events/roundtable-talk-room.webp', alt: 'A full room of members listening to speakers' },
    { src: '/images/photos/events/community-laughing.webp', alt: 'Members sharing a laugh' },
    { src: '/images/photos/events/table-conversation-lively.webp', alt: 'A lively roundtable conversation' },
    { src: '/images/photos/events/speed-networking-rows.webp', alt: 'Rows of members in 1:1 speed networking' },
    { src: '/images/photos/events/team-berlin-2026.webp', alt: 'Our Berlin volunteer team in LSTN shirts' },
    { src: '/images/photos/events/two-people-table-talk.webp', alt: 'Two members talking across a table' },
  ],
  proof: {
    // TODO: replace with a platform-focused member quote (with permission)
    quotePlaceholder: 'Platform-focused member quote, to be supplied',
  },
  finalCta: {
    title: 'Ready to get started?',
    text: 'Find your people, get support and grow, starting today.',
    primary: JOIN,
  },
}

export const careers = {
  hero: {
    eyebrow: 'Careers',
    title: 'Hire faster. Get hired smarter.',
    text: 'Recruitment that leverages the community, built on relationships, not keyword searches.',
    image: '/images/photos/events/speed-networking-room.webp',
  },
  why: {
    eyebrow: 'Why it works',
    title: 'The power of a community behind you.',
    text: 'We already know the people. That changes who you meet, and how fast.',
    audiences: [
      {
        title: 'If you’re hiring',
        community: ['Meet people who already know the field', 'Introductions based on trust, not keywords', 'Reach talent who isn’t actively looking'],
        traditional: ['Post a job and wait', 'Sift through generic CVs', 'Only active applicants'],
      },
      {
        title: 'If you’re looking',
        community: ['Get introduced by people who know you', 'Insider insight before you apply', 'Roles that never reach job boards'],
        traditional: ['Send CVs into the void', 'Little idea of what a company is like', 'Compete with everyone online'],
      },
    ],
    note: 'These describe the two approaches, not guaranteed results.',
  },
  companies: {
    eyebrow: 'For companies',
    title: 'Faster. Better-matched.',
    text: 'Specialist roles take months to fill, and generalist recruiters don’t always understand the science. We work through the community instead.',
    image: '/images/photos/events/roundtable-company-table.webp',
    benefits: [
      { icon: 'reach', title: 'People who get the role', text: 'We understand Life Sciences and Tech, so you meet candidates who fit.' },
      { icon: 'speed', title: 'Shortlists in days', text: 'We already know our talent pool and can spot potential hires fast.' },
      { icon: 'cost', title: 'A fraction of agency fees', text: 'And we only take on searches where we know we can help.' },
    ],
  },
  professionals: {
    eyebrow: 'For professionals',
    title: 'Opportunities you won’t find elsewhere.',
    text: 'Get matched with roles through companies we know and trust, with insider insight to help you choose well.',
    image: '/images/photos/events/careers-conversation.webp',
    benefits: [
      { icon: 'trusted', title: 'Trusted company network', text: 'Direct access to hiring managers at companies we’ve worked with.' },
      { icon: 'insight', title: 'Insider insight', text: 'Know what a company is really like before you apply.' },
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
    companies: { title: 'Hiring?', text: 'Tell us who you’re looking for and our team will get in touch.', cta: { label: 'Email our team', href: 'findTalent' } },
    professionals: { title: 'Looking?', text: 'Tell us what you offer in our Offering space so we can match you with the right companies.', cta: { label: 'Get matched', href: 'talentForm' } },
  },
}

export const partners = {
  hero: {
    eyebrow: 'Partners & sponsors',
    title: 'Get seen. Get known. Lead the conversation.',
    text: 'Meet leaders, experts and innovators across Life Sciences and Tech, and build your brand where it matters.',
    image: '/images/photos/events/speed-networking-rows.webp',
  },
  audience: {
    eyebrow: 'Who you’ll reach',
    title: 'The people shaping Life Sciences and Tech.',
    text: 'Scientists, founders, operators and leaders from pharma, biotech and health tech.',
    note: 'Audience mix across our events and community.', // TODO confirm with the latest sponsorship deck
    composition: [
      { label: 'Vertical', parts: [['Biotech', 35], ['Pharma', 35], ['HealthTech', 20], ['MedTech', 10]] },
      { label: 'Company type', parts: [['Scale-ups', 35], ['Startups', 30], ['Corporate', 25], ['Other', 10]] },
      { label: 'Seniority', parts: [['Executive', 35], ['Senior', 30], ['Manager', 25], ['Academic', 10]] },
      { label: 'Function', parts: [['R&D', 40], ['Leadership', 25], ['IT', 20], ['Commercial', 15]] },
    ],
  },
  benefits: {
    eyebrow: 'What you get',
    title: 'Exposure, visibility and thought leadership.',
    text: 'Every partnership is shaped around what you want to achieve.',
    items: [
      { icon: 'visibility', title: 'Brand visibility', image: '/images/photos/events/host-lstn-banner.webp', text: 'Be seen before, during and after each event, online and offline.' },
      { icon: 'leadership', title: 'Thought leadership', image: '/images/photos/events/roundtable-insights.webp', text: 'Host an expert-led roundtable on the topic you want to own.' },
      { icon: 'match', title: 'Meet the right people', image: '/images/photos/events/speed-networking-pairs.webp', text: 'Connect with leaders, experts and innovators in your field.' },
      { icon: 'bizdev', title: 'New opportunities', image: '/images/photos/events/business-handshake.webp', text: 'Conversations that open doors to collaborations and projects.' },
    ],
    journey: 'Start as a sponsor. If we’re a good fit, we take you on the journey with us as a long-term partner.',
  },
  sponsorship: {
    eyebrow: 'Sponsorship by region',
    title: 'Choose your hub.',
    text: 'Each region has its own audience and calendar.',
    regions: [
      { key: 'berlin', title: 'Berlin', country: 'Germany', text: 'Germany’s startup capital: early-stage biotech, digital health and AI.', deckLabel: 'View Berlin deck' },
      { key: 'frankfurt', title: 'Rhein-Main-Neckar', country: 'Germany', text: 'Pharma, biotech, drug development and industrial innovation.', deckLabel: 'View Rhein-Main deck' },
      { key: 'basel', title: 'Basel–Zürich', country: 'Switzerland', text: 'A global pharma and biotech center with deep capital and deep tech.', deckLabel: 'View Basel deck' },
    ],
  },
  sponsors: {
    eyebrow: 'Past event sponsors',
    title: 'Some of the companies we’ve worked with.',
  },
  stories: {
    eyebrow: 'Success stories',
    title: 'What partners got out of it.',
  },
  finalCta: {
    title: 'Let’s build something together.',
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
    text: 'Pick a topic so your message reaches the right person.',
    cards: [
      { icon: 'mail', title: 'General', image: '/images/photos/events/two-people-table-talk.webp', text: 'Anything else on your mind.', topic: 'general' },
      { icon: 'bizdev', title: 'Partnerships', image: '/images/photos/events/business-handshake.webp', text: 'Sponsorship and partnerships.', topic: 'partnerships' },
      { icon: 'connections', title: 'Community', image: '/images/photos/events/community-laughing.webp', text: 'Hubs, membership, volunteering.', topic: 'community' },
      { icon: 'events', title: 'Careers & Events', image: '/images/photos/events/mentor-conversation.webp', text: 'Hiring, or event questions.', topic: 'careers' },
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
    success: 'Thank you! Your message has been sent. We’ll get back to you soon.',
    error: 'Sorry, something went wrong sending your message. Please try again or email us directly.',
  },
  social: {
    title: 'Prefer to reach out directly?',
    text: 'Email us, or follow along where the community lives.',
  },
}
