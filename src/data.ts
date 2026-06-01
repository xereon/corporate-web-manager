import { SiteContent, BlogPost } from './types';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  home: {
    heroTitle: "Architecting Next-Generation Digital Legacies.",
    heroSubtitle: "We partner with visionary enterprises to engineer robust, scalable systems and define modern commercial excellence.",
    heroCtaText: "Explore Services",
    featuresTitle: "Core Competencies",
    featuresSubtitle: "Our focused expertise delivers compounding growth and engineering resilience.",
    features: [
      {
        id: "feat_1",
        title: "Enterprise Architecture",
        description: "Designing high-throughput, low-latency infrastructure optimized for long-term strategic execution.",
        icon: "Cpu"
      },
      {
        id: "feat_2",
        title: "Strategic Consulting",
        description: "Providing qualitative and quantitative insights that drive clear corporate restructuring and operations.",
        icon: "TrendingUp"
      },
      {
        id: "feat_3",
        title: "AI & Cognitive Computing",
        description: "Deploying secure, custom language models and decision intelligence systems directly into operational flows.",
        icon: "Radio"
      }
    ],
    trustedByTitle: "ENGINEERING TRUST WITH THE WORLD'S LEADING CORPORATIONS",
    trustedByLogos: ["Vanguard", "Meridian Group", "Aether Capital", "Horizon Biotech", "Nova Corp"]
  },
  about: {
    title: "The Vanguard Standard.",
    subtitle: "We believe in relentless precision, architectural rigor, and uncompromising integrity.",
    ourStory: "Founded in 2018, Vanguard Group was established to bridge the gap between traditional corporate strategy and rapid technological adaptation. Our multidisciplinary team is composed of veteran system architects, strategic financial planners, and operational researchers who understand that digital transformation is first and foremost a structural discipline.\n\nToday, we advise Fortune 500 boards and fast-growing capital firms on technical risk, business restructuring, and product innovation. We operate globally, but our ethos remains boutique: highly focused, deeply specialized, and completely centered on real-world outcomes.",
    missionTitle: "Our Mission",
    missionText: "To build systems that endure—helping enterprise businesses navigate systemic complexity with sound engineering principles and executive clarity.",
    values: [
      {
        id: "val_1",
        title: "Relentless Rigor",
        description: "We verify before we deploy. Our assessments are data-backed, mathematically sound, and operationally realistic."
      },
      {
        id: "val_2",
        title: "Client-First Confidentiality",
        description: "Our engagements are strictly secure. We build the infrastructure you own, ensuring maximum intellectual sovereignty."
      },
      {
        id: "val_3",
        title: "Sustainable Scaling",
        description: "We refuse to implement short-term hacks. Every line of code, organizational policy, and process must be structurally sustainable."
      }
    ],
    leadershipTitle: "Our Executive Leadership",
    leadershipTeam: [
      {
        id: "lead_1",
        name: "Eleanor Vance, PhD",
        role: "Chief Executive & Co-Founder",
        bio: "Former Director of System Strategy at Horizon Dynamics. Eleanor holds an MS and PhD in Computer Science from Stanford University, specializing in large-scale decentralized algorithms.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "lead_2",
        name: "Marcus Thorne",
        role: "Head of Technical Systems",
        bio: "Marcus has spent over 18 years designing fault-tolerant financial databases. Formerly Chief Architect at Zenith FinTech, he leads Vanguard's engineering and cloud operations.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "lead_3",
        name: "Sophia Chen",
        role: "VP of Product Engineering",
        bio: "An industry pioneer in design systems and accessible client software. Sophia oversees our custom interface engineering, ensuring pristine user experience and responsive platform parity.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  services: {
    title: "Engineering. Advisory. Growth.",
    subtitle: "Highly targeted, end-to-end solutions engineered for critical mission-ready systems.",
    introText: "We offer three primary engagement rails, each staffed by active principal advisers and senior engineering teams. We do not use generalist accounts managers; you work directly with the creators.",
    services: [
      {
        id: "serv_1",
        title: "Legacy Codebase Refactoring",
        description: "Audit, containerize, and re-architect vintage software stacks into modern cloud-native deployment patterns without active service interruption.",
        icon: "Terminal"
      },
      {
        id: "serv_2",
        title: "Risk & Technical Due Diligence",
        description: "Rigorous diagnostic audits of enterprise software architecture, cybersecurity postures, and engineering team operations for private equity acquisitions.",
        icon: "ShieldAlert"
      },
      {
        id: "serv_3",
        title: "Custom Platform Engineering",
        description: "Design-centric full-stack digital portals, proprietary operational dashboards, and database synchronizers built in advanced web technologies.",
        icon: "Layers"
      },
      {
        id: "serv_4",
        title: "Operational Playbook Integration",
        description: "Restructuring business communications, Agile execution systems, and cloud-native automation pipelines to boost throughput and eliminate overhead.",
        icon: "Workflow"
      }
    ],
    consultationTitle: "Begin an Engagement",
    consultationText: "Ready to fortify your technology layer or advise your board on an upcoming acquisition? Connect directly with a principal partner for a complimentary architecture review.",
    consultationCta: "Request Technical Audit"
  },
  contact: {
    title: "Partner with Us.",
    subtitle: "Speak directly with an engineering expert inside our main administrative offices.",
    email: "principal@vanguard-solutions.io",
    phone: "+1 (800) 555-0199",
    address: "One Maritime Plaza, Suite 2100, San Francisco, CA 94111",
    officeHours: "Monday – Friday, 08:30 – 18:00 PST",
    supportHelp: "Active retainer accounts benefit from priority 24/7 pager channels managed by our dedicated System Reliability Response Team."
  }
};

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "post_1",
    title: "Rethinking Enterprise Reliability: Leaving Behind the Monolith",
    slug: "rethinking-enterprise-reliability",
    excerpt: "Why legacy modernizations fail, and how micro-frontend routing layers combined with event-sourced datastores solve scaling bottlenecks.",
    content: "# Rethinking Enterprise Reliability\n\nIn modern corporate engineering, modularity is often treated as a buzzword rather than a strict mathematical requirement. We routinely observe enterprises attempting to optimize large-scale application delivery by simply pushing more resources into unified application instances—what we call high-density vertical scaling.\n\nHowever, true reliability requires structural boundaries. Let's break down the three pillars of modern reliable decoupling:\n\n### 1. Event-Sourced Storage\nInstead of querying live mutable records, modern transactional portals write immutable events to a distributed ledger. This guarantees a perfect audit trail and decouples user action from read views.\n\n### 2. Micro-Frontend Isolation\nWhen a single segment of your visual portal fails (e.g., the billing card), the remainder of the system must continue to work. By wrapping micro-frontends inside isolated iframe boundaries or server-side-rendered shell gateways, you contain faults.\n\n### 3. Graceful Latency Degradation\nWhen upstream APIs latency spikes, the client interface should adapt by rendering stale yet highly contextually relevant pre-cached offline states immediately instead of displaying spinning load elements indefinitely.\n\nWe recently advised a tier-1 logistics portal during a heavy traffic spike, converting their monolithic dispatcher into event-driven serverless runners. The results were immediate: **45% reduction in compute overhead** and zero lost payloads.",
    category: "Architecture",
    author: {
      name: "Marcus Thorne",
      role: "Head of Technical Systems",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    status: "published",
    date: "2026-05-24",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    readTime: "6 min read",
    likes: 42
  },
  {
    id: "post_2",
    title: "Demystifying Private Equity Tech Diligence: A Principal Advisor's Take",
    slug: "demystifying-pe-tech-diligence",
    excerpt: "What investors should actually look for in acquisition tech due diligence beyond generic security vulnerability scanner reports.",
    content: "# Private Equity Tech Due Diligence\n\nDuring high-stakes corporate acquisitions, private equity firms often fall into a dangerous cognitive trap: relying solely on high-level security reports generated by generic, automated dependency scanners. \n\nWhile scanning for known software vulnerabilities is indeed critical, it represents only about **5% of actual technical liability**. A truly useful technical due diligence assessment should focus on systematic structural risks:\n\n### Key Evaluation Pillars\n\n1. **Technical Debt Margin (TDM)**: How much capital will be required to refactor the platform to handle double the active transaction capacity? Is the code base so rigid that every feature takes 6 weeks to deploy?\n2. **Intellectual Sovereignty**: Are there hidden open-source licensing liabilities (such as GPL violations)? Does the product rely on third-party proprietary API nodes that could double in price next quarter?\n3. **Deployment Velocity**: Can the software deploy fully automatically via modern pipelines, or are updates handled via manual SSH processes by a single engineer who holds the keys?\n\nBy evaluating these core factors, acquisition teams can negotiate significant valuation haircuts before closing the deal and build realistic 100-day integration playbooks that capture true product value.",
    category: "Advisory",
    author: {
      name: "Eleanor Vance, PhD",
      role: "Chief Executive & Co-Founder",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    status: "published",
    date: "2026-05-18",
    coverImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
    readTime: "8 min read",
    likes: 29
  },
  {
    id: "post_3",
    title: "Designing for High-Density Information: Human Interface Guidelines",
    slug: "designing-for-high-density-information",
    excerpt: "How to layout complex business dashboards without cluttering, using strict typographic tracking, color rhythm, and spacing.",
    content: "# Designing High-Density Corporate Interfaces\n\nGeneral UI advice over-prioritizes mobile-first white space. For enterprise clients processing hundreds of telemetry metrics, financial derivatives, or server status lines simultaneously, empty spaces are lost efficiency.\n\nHere's how we design high-density screens that remain clean, elegant, and highly scan-friendly:\n\n### Typographic Scale\n- Use **monospace fonts for numbers** so data remains vertically aligned. This prevents layout shifting and lets users calculate totals with physical screen scanning.\n- Reduce body size to `13px` or `14px` but increase the letter-spacing to `+0.02em` in high-contrast displays to improve reading speeds under stress.\n\n### Balanced Negative Space\nDo not make gaps identical everywhere! Create nested groupings. A card component can have generic `12px` of internal padding, while separate cards are divided by `24px` margins. This rhythmic hierarchy tells the human eye which data blocks belong together naturally.\n\n### Intelligent Gray Palettes\nAvoid pure black text on pure white backgrounds. It causes high eye strain over 8-hour shift periods. Instead, select soft graphite grays combined with calm off-white canvas values to make long-term use a delight.",
    category: "Engineering",
    author: {
      name: "Sophia Chen",
      role: "VP of Product Engineering",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
    },
    status: "published",
    date: "2026-05-11",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    readTime: "5 min read",
    likes: 56
  }
];
