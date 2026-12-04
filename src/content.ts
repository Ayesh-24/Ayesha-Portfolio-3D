/**
 * content.ts — ALL site content lives here.
 * Edit this one file to update projects, services, stats, links and copy.
 * Images live in /public (projects/, designs/, videos/, certs/).
 */

export const profile = {
  name: 'Ayesha Madni',
  monogram: 'AM',
  roles: [
    'Graphic Designer',
    'Mobile App Developer',
    'AI Video Generation Artist',
    'Expert Prompt Engineer',
    'Social Media Strategist',
  ],
  location: 'Pakistan',
  email: 'hashmimadni0@gmail.com',
  whatsapp: 'https://wa.me/923348470113',
  cvUrl: '/cv.pdf',
  avatarUrl: '/avatar.png',
  avatarGlbUrl: '/avatar.glb', // optional: drop a GLB here to replace the photo billboard
  aboutIllustration: '/about-illustration.png',
  about:
    'IT professional with a base in Graphic Design and Mobile App Development, creating AI content and videos with generative AI tools.',
};

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ayesha-madni-5953a8302' },
  { label: 'Facebook', url: 'https://www.facebook.com/people/Fireworks-Magic/61594969091105/' },
  { label: 'GitHub', url: 'https://github.com/Ayesh-24' },
  { label: 'Fiverr', url: 'https://www.fiverr.com/ashu1239' },
  { label: 'Guru', url: 'https://www.guru.com/freelancers/ayesha-madni-1' },
  {
    label: 'PeoplePerHour',
    url: 'https://www.peopleperhour.com/freelancer/ayesha-madni-claude-code-expert-and-ai-agent-zvazxmwn',
  },
  { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01194235f6dfffc5d9' },
];

export const stats = [
  { value: '7', label: 'Projects built' },
  { value: '26', label: 'Designs created' },
  { value: '8', label: 'Certificates' },
  { value: '1.4K', label: 'Facebook followers' },
  { value: '1K', label: 'LinkedIn followers' },
];

export interface Service {
  id: string;
  title: string;
  urdu: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 'graphic-design',
    title: 'GRAPHIC DESIGN',
    urdu: 'گرافک ڈیزائن',
    description: 'Logos, branding, social creatives, posters',
  },
  {
    id: 'mobile-apps',
    title: 'MOBILE APPS',
    urdu: 'موبائل ایپس',
    description: 'Android / iOS apps from idea to launch',
  },
  {
    id: 'ai-video',
    title: 'AI VIDEO GENERATION',
    urdu: 'اے آئی ویڈیو',
    description: 'Cinematic AI videos, reels and series',
  },
  {
    id: 'prompt-engineering',
    title: 'PROMPT ENGINEERING',
    urdu: 'پرامپٹ انجینئرنگ',
    description: 'Prompts that get consistent, high-quality AI output',
  },
  {
    id: 'social-media',
    title: 'SOCIAL MEDIA STRATEGY',
    urdu: 'سوشل میڈیا حکمت عملی',
    description: 'Content systems and LinkedIn lead generation',
  },
];

export type Category = 'Apps & Web' | 'Branding & Design' | 'AI Videos' | 'Social Media';

export const categories: ('All' | Category)[] = [
  'All',
  'Apps & Web',
  'Branding & Design',
  'AI Videos',
  'Social Media',
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  image: string;
  description: string;
  tools: string[];
  link?: string;
  linkLabel?: string;
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'buildsync',
    title: 'BuildSync AI',
    subtitle: 'AI-Powered Construction Project Management',
    category: 'Apps & Web',
    image: '/projects/01.jpg',
    description:
      'A full construction management platform: projects, budgets, materials, workers, Gantt schedules, daily logs and an AI assistant with report generation, expense analysis and risk alerts. Live weather, client portal and a MongoDB-backed data layer.',
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'MongoDB', 'Gemini AI'],
    link: 'https://buildsync-ai.vercel.app',
    linkLabel: 'Visit live site',
  },
  {
    id: 'makaanly',
    title: 'Makaanly',
    subtitle: 'Real Estate Marketplace for Pakpattan',
    category: 'Apps & Web',
    image: '/projects/02.jpg',
    description:
      'Property marketplace with verified agents, photo listings, WhatsApp + phone enquiries and English/Urdu UI. Ships with a Node/Express + MongoDB backend and a companion Android app.',
    tools: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Android'],
    link: 'https://makaanly.vercel.app',
    linkLabel: 'Visit live site',
  },
  {
    id: 'moxi',
    title: 'Moxi',
    subtitle: 'Clothing E-Commerce Store',
    category: 'Apps & Web',
    image: '/projects/03.jpg',
    description:
      'A complete fashion e-commerce store with product catalogue, cart, coupon codes and order management, backed by a Turso (libSQL) database.',
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'Turso'],
    link: 'https://moxi-iota.vercel.app',
    linkLabel: 'Visit live site',
  },
  {
    id: 'nexora',
    title: 'Nexora AI',
    subtitle: 'AI Tools Platform for Students & Freelancers',
    category: 'Apps & Web',
    image: '/projects/04.jpg',
    description:
      'An AI innovation platform with six tools: Idea Generator, Website Content Creator, Code Assistant, Project Planner, Career Guidance and Document Summarizer.',
    tools: ['Next.js', 'Tailwind', 'Gemini AI'],
    link: 'https://nexora-ai-sigma-drab.vercel.app',
    linkLabel: 'Visit live site',
  },
  {
    id: 'fyntrica',
    title: 'Fyntrica',
    subtitle: 'Perfume E-Commerce Store',
    category: 'Apps & Web',
    image: '/projects/05.jpg',
    description:
      'A premium perfume storefront with 16 products, cart and checkout flow, and a refined, fragrance-first visual design.',
    tools: ['Next.js', 'TypeScript', 'Tailwind'],
    link: 'https://fyntrica.vercel.app',
    linkLabel: 'Visit live site',
  },
  {
    id: 'mediguide',
    title: 'MediGuide',
    subtitle: 'Symptom-Based Health Guidance App',
    category: 'Apps & Web',
    image: '/projects/06.jpg',
    description:
      'Native Android health app with Firebase login, per-patient history, English/Urdu switching, voice input, Google Maps doctor listings across 7 cities and a Gemini AI assistant.',
    tools: ['Kotlin', 'Android', 'Firebase', 'Gemini AI'],
    link: 'https://github.com/Ayesh-24/MediGuide',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'healthtrack',
    title: 'HealthTrack',
    subtitle: 'Personal Health Dashboard',
    category: 'Apps & Web',
    image: '/projects/07.jpg',
    description:
      'Health tracking dashboard with weight, blood pressure, sugar, steps and water logging, automatic BMI, charts, goals and CSV export.',
    tools: ['JavaScript', 'HTML/CSS', 'Charts'],
    link: 'https://healthtrack-rouge-nu.vercel.app',
    linkLabel: 'Visit live site',
  },
  {
    id: 'dazora',
    title: 'DAZORA',
    subtitle: 'Fashion Brand Identity & Posters',
    category: 'Branding & Design',
    image: '/projects/08.jpg',
    description:
      'Brand identity and poster series for DAZORA — "Stitch • Unstitch Fashion House" — designed for social campaigns and print.',
    tools: ['Canva', 'Photoshop', 'Illustrator'],
  },
  {
    id: 'alex',
    title: 'ALEX',
    subtitle: 'Luxury Brand Campaign',
    category: 'Branding & Design',
    image: '/projects/09.jpg',
    description:
      'Gold-accented luxury fashion campaign: logo, key visuals and magazine-style layouts for the ALEX brand.',
    tools: ['Canva', 'Photoshop', 'Illustrator'],
  },
  {
    id: 'fireworks-crown',
    title: 'Magical Firework Crown',
    subtitle: 'AI Video — 170K views',
    category: 'AI Videos',
    image: '/projects/10.jpg',
    description:
      'AI-generated fireworks spectacle from the Fireworks Magic page — the most-watched reel in the series at 170K views.',
    tools: ['AI Video Generation', 'Prompt Engineering'],
    videoUrl: 'https://www.facebook.com/reel/1439992984802648/',
    linkLabel: 'Watch on Facebook',
  },
  {
    id: 'fireworks-swan',
    title: 'Magical Firework Swan',
    subtitle: 'AI Video — 95K views',
    category: 'AI Videos',
    image: '/projects/11.jpg',
    description:
      'A graceful AI fireworks swan from the Fireworks Magic series, reaching 95K views on Facebook.',
    tools: ['AI Video Generation', 'Prompt Engineering'],
    videoUrl: 'https://www.facebook.com/reel/1730395672225905/',
    linkLabel: 'Watch on Facebook',
  },
  {
    id: 'social-pack',
    title: 'Social Media Design Pack',
    subtitle: 'Posters, Apparel & Campaign Creatives',
    category: 'Social Media',
    image: '/projects/12.jpg',
    description:
      'A 26-piece design portfolio: social media posters, t-shirt and apparel graphics, branding and magazine layouts — built for scroll-stopping campaigns.',
    tools: ['Canva', 'Photoshop', 'Figma'],
    link: 'https://www.fiverr.com/ashu1239',
    linkLabel: 'Order on Fiverr',
  },
];

/** Images used on the hero Project Ring (mix of projects, designs, video thumbs). */
export const ringImages: { src: string; label: string }[] = [
  { src: '/projects/01.jpg', label: 'BuildSync AI' },
  { src: '/projects/02.jpg', label: 'Makaanly' },
  { src: '/projects/03.jpg', label: 'Moxi' },
  { src: '/projects/04.jpg', label: 'Nexora AI' },
  { src: '/projects/05.jpg', label: 'Fyntrica' },
  { src: '/projects/08.jpg', label: 'DAZORA' },
  { src: '/projects/10.jpg', label: 'Firework Crown' },
  { src: '/designs/poster-1.jpg', label: 'AI Agents Poster' },
  { src: '/designs/tee-1.jpg', label: 'Apparel Design' },
  { src: '/designs/tee-3.jpg', label: 'Apparel Design' },
  { src: '/designs/design-2.jpg', label: 'DAZORA Poster' },
  { src: '/designs/design-5.jpg', label: 'ALEX Campaign' },
  { src: '/designs/design-7.jpg', label: 'Magazine Layout' },
  { src: '/designs/gen-2.jpg', label: 'VELMARA Fashion' },
  { src: '/designs/gen-3.jpg', label: 'Golden Hour Tee' },
  { src: '/designs/gen-5.jpg', label: 'BREW CO Café Promo' },
  { src: '/videos/video-2.jpg', label: 'Firework Swan' },
  { src: '/videos/video-3.jpg', label: 'Heart Lock & Key' },
  { src: '/videos/video-4.jpg', label: 'Double Heart' },
  { src: '/designs/poster-3.jpg', label: 'Promo Poster' },
  { src: '/designs/gen-6.jpg', label: 'DREAM BIG Sweatshirt' },
  { src: '/designs/tee-5.jpg', label: 'Apparel Design' },
  { src: '/designs/design-9.jpg', label: 'Magazine Page' },
  { src: '/designs/gen-4.jpg', label: 'Coffee Magazine' },
];

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  image?: string;
}

export const certificates: Certificate[] = [
  { title: 'Data Analytics Internship', issuer: 'KPMG / Fluxxion', year: '2026', image: '/certs/cert-1.jpg' },
  { title: 'Introduction to Generative AI', issuer: 'Simplilearn', year: '2026', image: '/certs/cert-2.jpg' },
  { title: 'Technology Job Simulation', issuer: 'Deloitte via Forage', year: '2026', image: '/certs/cert-3.jpg' },
  { title: 'Career Counseling & AI Engineer Roadmap', issuer: 'AIXORA Academy', year: '2026', image: '/certs/cert-4.jpg' },
  { title: 'One Million Prompters', issuer: 'Dubai Future Foundation', year: '2026', image: '/certs/cert-5.jpg' },
  { title: 'AI Essentials', issuer: 'Free Academy', year: '2026', image: '/certs/cert-6.jpg' },
  { title: 'Canva Weekend Program', issuer: 'CanvaFluxx / Fluxxion', year: '2026', image: '/certs/cert-7.jpg' },
  { title: 'AI-Powered Performance Ads', issuer: 'Google Skillshop', year: '2026' },
];

/** Placeholder testimonials — swap in real client quotes when available. */
export const testimonials = [
  {
    quote:
      '[Placeholder] Ayesha turned our rough idea into a polished, working product faster than we expected. Communication was clear at every step.',
    name: '[Client Name]',
    role: '[Role, Company]',
  },
  {
    quote:
      '[Placeholder] The designs stopped the scroll and the AI videos outperformed everything else on our page. Highly recommended.',
    name: '[Client Name]',
    role: '[Role, Company]',
  },
  {
    quote:
      '[Placeholder] One person handled design, development and content — no handoffs, no delays. Exactly what a small team needs.',
    name: '[Client Name]',
    role: '[Role, Company]',
  },
];

export const gigs = [
  { label: 'Claude Code & AI Agents', price: '$90' },
  { label: 'AI Prompt Writing', price: '$5' },
  { label: 'Canva Social Design', price: '$5' },
  { label: 'Excel Data Cleaning', price: '$15' },
];

/** EN/UR strings for HUD + headlines. */
export const strings = {
  en: {
    nav: ['WORK', 'SERVICES', 'ABOUT', 'CONTACT'],
    letsTalk: "Let's talk",
    heroLine1: "I'm Ayesha.",
    heroLine2a: 'A',
    heroLine2b: 'creative',
    heroLine2c: 'technologist.',
    heroLeft:
      'Graphic designer and app developer turning ideas into visuals, apps and AI-powered videos.',
    heroRight: 'From the first prompt to the final publish. One creator, no handoffs.',
    scrollHint: 'Scroll to step into my work',
    servicesEyebrow: '01 — WHAT I DO',
    servicesHeadlineA: 'Design, code and',
    servicesHeadlineB: 'AI,',
    servicesHeadlineC: 'under one roof.',
    servicesPara:
      'Five crafts, one pair of hands. Every project moves from first sketch to final publish without handoffs, delays or lost context.',
    workEyebrow: '02 — SELECTED WORK',
    workHeadlineA: 'Step into',
    workHeadlineB: 'my work.',
    aboutEyebrow: '03 — ABOUT & PROOF',
    finaleHeadlineA: "Let's build something",
    finaleHeadlineB: 'unforgettable.',
    bookCall: 'Book a call',
    downloadCv: 'Download CV',
    sound: 'SOUND',
  },
  ur: {
    nav: ['کام', 'خدمات', 'تعارف', 'رابطہ'],
    letsTalk: 'بات کریں',
    heroLine1: 'میں عائشہ ہوں۔',
    heroLine2a: 'ایک',
    heroLine2b: 'تخلیقی',
    heroLine2c: 'ٹیکنالوجسٹ۔',
    heroLeft: 'گرافک ڈیزائنر اور ایپ ڈویلپر — خیالات کو بصریات، ایپس اور اے آئی ویڈیوز میں بدلتی ہوں۔',
    heroRight: 'پہلے پرامپٹ سے آخری اشاعت تک۔ ایک ہی تخلیق کار، کوئی حوالگی نہیں۔',
    scrollHint: 'میرے کام میں قدم رکھنے کے لیے اسکرول کریں',
    servicesEyebrow: '01 — میں کیا کرتی ہوں',
    servicesHeadlineA: 'ڈیزائن، کوڈ اور',
    servicesHeadlineB: 'اے آئی،',
    servicesHeadlineC: 'ایک ہی چھت تلے۔',
    servicesPara: 'پانچ ہنر، ایک ہی جوڑی ہاتھ۔ ہر منصوبہ پہلے خاکے سے آخری اشاعت تک بغیر حوالگی کے مکمل ہوتا ہے۔',
    workEyebrow: '02 — منتخب کام',
    workHeadlineA: 'میرے کام میں',
    workHeadlineB: 'قدم رکھیں۔',
    aboutEyebrow: '03 — تعارف و ثبوت',
    finaleHeadlineA: 'آئیے کچھ',
    finaleHeadlineB: 'ناقابلِ فراموش',
    bookCall: 'کال بک کریں',
    downloadCv: 'سی وی ڈاؤن لوڈ کریں',
    sound: 'آواز',
  },
};

export type Lang = keyof typeof strings;
