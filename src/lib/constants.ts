export const SITE = {
  name: "Lambdata",
  tagline: "Infrastructure Souveraine Africaine de Données pour l'IA",
  url: "https://lambdata.africa",
  email: "hello@lambdata.africa",
} as const;

export const NAV_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/datasets", label: "Datasets" },
  { href: "/research", label: "Research" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partners" },
] as const;

export const HERO_STATS = [
  { value: 2.4, suffix: "M+", label: "Data points collected", decimals: 1 },
  { value: 48, suffix: "+", label: "African languages", decimals: 0 },
  { value: 120, suffix: "K+", label: "Hours of audio", decimals: 0 },
  { value: 34, suffix: "", label: "Countries represented", decimals: 0 },
] as const;

export const PROBLEM_POINTS = [
  {
    title: "Africa absent from AI datasets",
    description:
      "Less than 0.5% of global training data represents African languages, cultures, and contexts.",
    stat: "< 0.5%",
  },
  {
    title: "Western bias in models",
    description:
      "Mainstream AI systems fail on African dialects, accents, and cultural nuance — perpetuating digital inequality.",
    stat: "87%",
  },
  {
    title: "Missing African languages",
    description:
      "Over 2,000 living African languages remain largely undocumented for machine learning pipelines.",
    stat: "2,000+",
  },
  {
    title: "Digital sovereignty gap",
    description:
      "Without sovereign data infrastructure, Africa's AI future depends on foreign datasets and foreign models.",
    stat: "Critical",
  },
] as const;

export const SOLUTION_MODULES = [
  {
    title: "Voice Data",
    description: "Capture authentic African voices, accents, and oral traditions at scale.",
    icon: "Mic",
    gradient: "from-emerald-500/20 to-cyan-500/10",
  },
  {
    title: "African NLP",
    description: "Tokenizers, embeddings, and language models built for African linguistic diversity.",
    icon: "Languages",
    gradient: "from-violet-500/20 to-purple-500/10",
  },
  {
    title: "Translation",
    description: "Cross-lingual bridges between African languages and global AI systems.",
    icon: "ArrowLeftRight",
    gradient: "from-amber-500/20 to-orange-500/10",
  },
  {
    title: "Computer Vision",
    description: "Visual datasets reflecting African faces, environments, and cultural contexts.",
    icon: "Eye",
    gradient: "from-emerald-500/20 to-teal-500/10",
  },
  {
    title: "Video Understanding",
    description: "Multimodal video data for gesture, expression, and contextual African intelligence.",
    icon: "Video",
    gradient: "from-violet-500/20 to-indigo-500/10",
  },
  {
    title: "Multimodal AI",
    description: "Unified pipelines combining voice, text, image, and video for African AI training.",
    icon: "Layers",
    gradient: "from-orange-500/20 to-gold-500/10",
  },
] as const;

export const AFRICAN_LANGUAGES = [
  { name: "Bambara", speakers: "14M", region: "West Africa" },
  { name: "Wolof", speakers: "12M", region: "Senegal" },
  { name: "Swahili", speakers: "200M", region: "East Africa" },
  { name: "Hausa", speakers: "80M", region: "West Africa" },
  { name: "Yoruba", speakers: "45M", region: "Nigeria" },
  { name: "Lingala", speakers: "45M", region: "Central Africa" },
  { name: "Peulh", speakers: "40M", region: "Sahel" },
  { name: "Dioula", speakers: "12M", region: "Côte d'Ivoire" },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Contribute",
    description: "Communities, researchers, and partners submit voice, text, and visual data.",
  },
  {
    step: "02",
    title: "Validate",
    description: "Expert linguists and AI researchers verify quality, consent, and cultural accuracy.",
  },
  {
    step: "03",
    title: "Process",
    description: "Data is cleaned, annotated, and structured in sovereign African pipelines.",
  },
  {
    step: "04",
    title: "Train AI",
    description: "Datasets power African NLP, speech, and multimodal model development.",
  },
  {
    step: "05",
    title: "Deploy African AI",
    description: "Models serve governments, startups, and institutions across the continent.",
  },
] as const;

export const ENTERPRISE_TARGETS = [
  { title: "Governments", description: "Sovereign AI policy and national language digitization." },
  { title: "Universities", description: "Research-grade datasets for African AI labs." },
  { title: "AI Labs", description: "Benchmarks and training pipelines for frontier models." },
  { title: "Startups", description: "API access to production-ready African language data." },
  { title: "Enterprises", description: "Custom datasets for African market intelligence." },
] as const;

export const FOOTER_LINKS = {
  Platform: [
    { href: "/platform", label: "Overview" },
    { href: "/datasets", label: "Datasets" },
    { href: "/research", label: "API" },
  ],
  Research: [
    { href: "/research", label: "Publications" },
    { href: "/research#benchmarks", label: "Benchmarks" },
    { href: "/research#models", label: "Models" },
  ],
  Community: [
    { href: "/community", label: "Contributors" },
    { href: "/community#leaderboard", label: "Leaderboard" },
    { href: "/community#rewards", label: "Rewards" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/partners", label: "Partners" },
    { href: "/contact", label: "Contact" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/ethics", label: "Ethics" },
  ],
} as const;
