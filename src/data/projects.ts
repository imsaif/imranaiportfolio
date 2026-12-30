export interface ProjectStat {
  label: string;
  value: string;
}

export type ProjectLogo =
  | { type: 'image'; src: string }
  | { type: 'icon'; name: 'terminal' | 'lightbulb' | 'folder' | 'writing' | 'mail' };

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  images: string[];
  featured?: boolean;
  tagline: string;
  stats?: ProjectStat[];
  /**
   * When true the card CTA links externally to liveUrl ("Visit site") instead
   * of the internal /casestudy/<slug> route. Used for live products (dwc/aiex/llmsgist).
   */
  external?: boolean;
  /** Optional CTA copy override; defaults to "View Case Study" or "Visit Site". */
  ctaLabel?: string;
  /** Optional logo treatment for live products (rendered in place of images). */
  logo?: ProjectLogo;
  /** Optional internal decision-record page, linked beneath the card. */
  decisionsUrl?: string;
  /** Short factual number shown as a label on the card. Omit when there isn't one worth showing. */
  statLabel?: string;
  /** Role and team, as the case study states them. One quiet line under the description. */
  role?: string;
  /** Scale at a glance: large figures along the foot of a big card. Published facts only. */
  figures?: { value: string; label: string }[];
  /** Tools that cite this product, shown as small marks under the stat label. */
  citedBy?: string[];
  /**
   * Shown when the card is expanded. Products carry problem + decision;
   * index cards carry `inside` instead, since inventing a "problem" for an
   * index would put a position in my mouth I never took.
   */
  detail?: {
    problem?: string;
    chose?: string;
    over?: string;
    inside?: string;
    moreHref?: string;
    moreLabel?: string;
  };
  /**
   * When present the card lists these links instead of a description.
   * A card with its own links cannot also be one big click target.
   */
  links?: {
    label: string;
    href: string;
    /**
     * Medium engagement, read off each post and hardcoded. Medium blocks
     * server-side fetches, so there is no live version of these — they are
     * a snapshot and will drift low as posts keep collecting claps.
     */
    claps?: number;
    responses?: number;
  }[];
}

export const projects: Project[] = [
  {
    id: 5,
    slug: 'cognition',
    title: 'Cognition: Conversational AI for Education Leaders',
    description: 'An AI assistant that answers questions about national programme data, and declines everything else.',
    fullDescription: `
      Government education leaders had dashboards over a rich daily dataset, and used them. What the
      dashboards gave back was numbers to interpret, not answers to repeat. I designed Cognition as
      a conversational surface scoped strictly to programme data, where refusing out-of-scope
      questions is the product rather than a limitation. Unveiled at the Education World Forum in
      London in May 2026 as part of NewGlobe's enterprise AI suite.
    `,
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'],
    // The primary CTA goes to NewGlobe's own announcement, which is the outside
    // proof the product is real. The case study sits behind the secondary link.
    liveUrl: 'https://newglobe.education/enterprise-ai.html',
    githubUrl: '',
    images: [
      '/images/casestudy/cognition/welcome.jpg',
      '/images/casestudy/cognition/refusal.jpg',
      '/images/casestudy/cognition/answer-table.jpg',
      '/images/casestudy/cognition/reasoning.jpg',
    ],
    featured: true,
    external: true,
    ctaLabel: 'Visit site',
    tagline: 'AI PRODUCT DESIGN, CONVERSATIONAL UX',
    statLabel: 'Unveiled at the Education World Forum, London 2026',
    // Role and team exactly as the case study's facts table gives them.
    role: 'Design lead, with a product director, solution architect and engineers',
    // Same figures as the case study's opening paragraph.
    figures: [
      { value: '2', label: 'states live' },
      { value: 'Bayelsa', label: 'and Jigawa, Nigeria' },
    ],
    detail: {
      problem:
        'Officials who answer to ministers had dashboards, but a dashboard hands back numbers to interpret, not an answer they can say out loud in the next meeting.',
      // Imran's own call, in the case study's words (section 07). Scoping to
      // programme data was an executive decision, so it is not claimed here.
      chose:
        'Two modes named for the question, not the machine: Lite for a question you can sanity-check yourself, Pro for one you intend to act on.',
      over: "The solution architect's three modes (fast, medium and deep), which told an official nothing.",
      moreHref: '/casestudy/cognition',
      moreLabel: 'Read how I designed it',
    },
  },
  {
    id: 101,
    slug: 'designwithclaude',
    title: 'designwithclaude',
    description:
      'A free plugin of written design knowledge. Claude uses it to judge whether a design is heading the right way, and to help improve it.',
    statLabel: '48 design specialists inside Claude Code',
    detail: {
      problem:
        'Claude Code will happily generate UI that breaks your design system. Contrast failures, token drift and off-grid spacing ship silently, and the review that would catch them lands too late.',
      chose:
        'Every finding cites its evidence: the token name, the computed contrast ratio, the off-grid value, the offending selector.',
      over: 'A severity label and a vague description, the way most linters do.',
      moreHref: '/decisions/dwic',
      moreLabel: 'Read the full decision record',
    },
    fullDescription: '',
    technologies: [],
    liveUrl: 'https://designwithclaude.com',
    githubUrl: '',
    images: [],
    featured: false,
    external: true,
    ctaLabel: 'Visit site',
    logo: { type: 'image', src: '/images/logos/dwic-icon.svg' },
    decisionsUrl: '/decisions/dwic',
    tagline: 'AI DESIGN TOOLING',
  },
  {
    id: 102,
    slug: 'aiex',
    title: 'aiuxdesign.guide',
    description:
      // Follows the live homepage (checked 17 Dec 2026): skills lead, the audit follows.
      '38 AI UX patterns as skills for Claude, Cursor, Copilot and Codex, so they build AI features people trust. Plus a free audit that scores a screenshot against the same patterns.',
    statLabel: '3,000+ monthly visitors',
    citedBy: ['Claude', 'Perplexity'],
    detail: {
      problem: 'Designers shipping AI features still judge them with heuristics written before AI existed.',
      // Matches the case study's homepage section and Imran's own account (21 Dec 2026).
      chose:
        "Skills first on the homepage. People weren't looking for another tool, and one user told me to just say these are skills.",
      over: 'Starting with an audit, or downloading the patterns.',
      moreHref: '/casestudy/aiex',
      moreLabel: 'Read how it got here',
    },
    fullDescription: '',
    technologies: [],
    liveUrl: 'https://aiuxdesign.guide',
    githubUrl: '',
    images: [],
    featured: true,
    external: true,
    ctaLabel: 'Visit site',
    logo: { type: 'image', src: '/images/logos/aiux-logo.svg' },
    tagline: 'AI UX PATTERNS',
  },
  {
    id: 103,
    slug: 'llmsgist',
    title: 'llmsgist.org',
    description:
      'I built llmsgist as a structured spec format for AI coding tools. .gist.design files give Claude, Cursor, and Copilot the design context they otherwise lack.',
    fullDescription: '',
    technologies: [],
    liveUrl: 'https://llmsgist.org',
    githubUrl: '',
    images: [],
    // Temporarily demoted: the third card slot now points at the projects index.
    featured: false,
    external: true,
    ctaLabel: 'Visit site',
    logo: { type: 'image', src: '/images/logos/llmsgist-icon.svg' },
    tagline: 'STRUCTURED DESIGN SPECS',
  },
  {
    id: 104,
    slug: 'projects',
    title: 'Case studies',
    // No description: the three links below say what this is better than a line
    // introducing them would.
    description: '',
    // All three lowercase. Two of these are brands written lowercase everywhere
    // else on the site, so matching them beats capitalising them into line.
    links: [
      { label: 'cognition', href: '/casestudy/cognition' },
      { label: 'designwithclaude', href: '/casestudy/designwithclaude' },
      { label: 'aiuxdesign.guide', href: '/casestudy/aiex' },
      { label: 'dwic design decisions', href: '/decisions/dwic' },
    ],
    fullDescription: '',
    technologies: [],
    liveUrl: '/projects',
    githubUrl: '',
    images: [],
    featured: false, // Cognition and aiuxdesign.guide already link their case studies above.
    external: false,
    // No summary line either. Three named links are the clearest thing this card
    // can say about itself.
    detail: {},
    ctaLabel: 'All case studies',
    logo: { type: 'icon', name: 'folder' },
    tagline: 'CASE STUDIES',
  },
  {
    id: 105,
    slug: 'writing',
    title: 'Writing',
    description: 'Thoughts on AI interfaces and what breaks in them, published in Design Bootcamp.',
    statLabel: '4,000+ readers',
    fullDescription: '',
    technologies: [],
    liveUrl: '/writing',
    githubUrl: '',
    images: [],
    featured: true,
    external: false,
    detail: {},
    links: [
      {
        label: 'AI is finally learning to shut up',
        href: 'https://medium.com/design-bootcamp/ai-is-finally-learning-to-shut-up-62af1d2c01c8',
        claps: 276,
        responses: 9,
      },
      {
        label: 'AI learned to shut up. It forgot to say what it was doing',
        href: 'https://medium.com/design-bootcamp/ai-learned-to-shut-up-it-forgot-to-say-what-it-was-doing-91df21ad2742',
        claps: 275,
        responses: 8,
      },
      {
        label: "AI can't see your design, so it guesses",
        href: 'https://medium.com/design-bootcamp/ai-cant-see-your-design-so-it-guesses-c50e3695f01a',
        claps: 114,
        responses: 2,
      },
      {
        label: 'Who is designing the boundary for AI?',
        href: 'https://medium.com/design-bootcamp/who-is-designing-the-boundary-for-ai-3a51b18b5fc7',
        claps: 132,
        responses: 3,
      },
      {
        label: 'The AI you use for design feedback is guessing',
        href: 'https://medium.com/design-bootcamp/the-ai-you-use-for-design-feedback-is-guessing-b4b9cfeaf7ee',
        claps: 105,
        responses: 2,
      },
      {
        label: 'Most AIUX is just search with extra steps?',
        href: 'https://medium.com/design-bootcamp/most-aiux-is-just-search-with-extra-steps-3faaae035ab8',
        claps: 215,
        responses: 2,
      },
    ],
    ctaLabel: 'All writing',
    logo: { type: 'icon', name: 'writing' },
    tagline: 'WRITING',
  },
  {
    id: 106,
    slug: 'contact',
    title: 'Get in touch',
    description: 'Open to senior product design and design engineering roles.',
    fullDescription: '',
    technologies: [],
    liveUrl: 'mailto:imranrizom@gmail.com',
    githubUrl: '',
    images: [],
    featured: true,
    external: true,
    ctaLabel: 'Email me',
    detail: {},
    links: [
      { label: 'GitHub', href: 'https://github.com/imsaif' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/imsaif/' },
      { label: 'Medium', href: 'https://medium.com/@imsaif' },
      { label: 'Join my daily newsletter', href: 'https://www.aiuxdesign.guide/news' },
    ],
    logo: { type: 'icon', name: 'mail' },
    tagline: 'CONTACT',
  },
  {
    id: 3,
    slug: 'uhg',
    title: 'Optum Bank',
    description: 'Led HSA reimbursement platform redesign, achieving 27x improvement in task completion.',
    fullDescription: `
      As Lead UX Designer at UnitedHealth Group, I led the redesign of the HSA reimbursement system serving 450K users.
      The platform had a critical 1.1% task completion rate with 98.9% abandonment, causing significant support costs.
      Through comprehensive user research, cross-functional collaboration, and systematic design improvements, I delivered
      measurable business impact while navigating strict healthcare compliance requirements.

      Key Achievements:
      - Improved task completion from 1.1% to 30% (27x improvement)
      - Reduced customer service calls by 30% (saving $800K annually)
      - Increased mobile completion from 0.3% to 18% (60x improvement)
      - Reduced average completion time from 18 to 10 minutes
      - Led design team of 6, collaborated across engineering and compliance
      - Established healthcare UX patterns adopted across Optum products
    `,
    technologies: ['React', 'Node.js', 'Healthcare APIs', 'OCR Processing', 'HIPAA Compliance'],
    liveUrl: 'https://optumbank.com',
    githubUrl: '#',
    images: [
      '/images/casestudy/uhg/uhg-hospital-bank.png',
      '/images/casestudy/uhg/mobile-flow.svg',
      '/images/casestudy/uhg/desktop-interface.svg',
      '/images/casestudy/uhg/user-journey.svg',
    ],
    featured: false,
    tagline: 'ENTERPRISE UX, HEALTHCARE FINTECH',
    stats: [
      { label: 'Task Completion', value: '1.1% → 30%' },
      { label: 'Support Calls', value: '30% ↓' },
      { label: 'Mobile Completion', value: '0.3% → 18%' },
    ],
  },
  {
    id: 2,
    slug: 'scheduler',
    title: 'EduScheduler: Intelligent Academic Planning System',
    description: 'Automates teaching schedules for schools using smart algorithms.',
    fullDescription: `
      The Automated Instructional Planning System revolutionizes how educational institutions manage their scheduling needs.
      By leveraging advanced algorithms and machine learning, the system creates optimal schedules while considering
      multiple constraints such as teacher availability, room capacity, and student preferences.

      Key Features:
      - AI-powered schedule optimization
      - Real-time conflict resolution
      - Resource allocation management
      - Interactive schedule visualization
      - Multi-institution support
    `,
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Python', 'TensorFlow'],
    liveUrl: 'https://scheduler-demo.vercel.app',
    githubUrl: 'https://github.com/yourusername/scheduler',
    images: [
      '/images/casestudy/scheduler/teacherafri1.png',
      '/images/casestudy/scheduler/scheduler-icon.svg',
      '/images/casestudy/scheduler/classroom-icon.svg',
      '/images/casestudy/scheduler/conflict-icon.svg',
    ],
    featured: false,
    tagline: 'EDUTECH, PRODUCT DESIGN',
    stats: [
      { label: 'Schools Automated', value: '120+' },
      { label: 'Scheduling Time Saved', value: '85%' },
      { label: 'User Satisfaction', value: '4.7★' },
    ],
  },
  {
    id: 1,
    slug: 'lessonloom',
    title: 'LessonLoom: Automated Lesson Generation Platform',
    description: 'AI platform that quickly creates custom educational materials for teachers.',
    fullDescription: `
      As a product designer for LessonLoom, I led the design process for an innovative platform that automates 
      the creation of educational materials using AI and templating systems. This case study walks through how our 
      design team approached this complex challenge, from understanding user needs and pain points to crafting an 
      intuitive interface that empowers educators to create high-quality content at scale.
    `,
    technologies: ['Vue.js', '.NET Core', 'Python', 'Azure OpenAI', 'AWS S3'],
    liveUrl: 'https://lessonloom-demo.vercel.app',
    githubUrl: 'https://github.com/yourusername/lessonloom',
    images: [
      '/images/casestudy/lessonloom/lessonloomboard.png',
      '/images/casestudy/lessonloom/lessonloom-icon.svg',
      '/images/casestudy/lessonloom/creator.svg',
      '/images/casestudy/lessonloom/content-view.svg',
    ],
    featured: false,
    tagline: 'AI DESIGN, AUTOMATION',
    stats: [
      { label: 'Lessons Generated', value: '10,000+' },
      { label: 'Time Saved per Teacher', value: '6h/week' },
      { label: 'Adoption Rate', value: '92%' },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(project => project.featured);
}

export function getAllProjects(): Project[] {
  return projects;
}
