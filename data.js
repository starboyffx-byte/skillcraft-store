/**
 * Structured catalog for Service Packages, Live Niche Demos, and Ethical Tech Courses.
 * Pure data module so rendering stays uniform and maintainable.
 */
window.APP_DATA = {
  packages: [
    {
      id: "starter-today",
      name: "Same-Day Launch Pack",
      price: 1999,
      advancePercent: 50,
      delivery: "Today (4–6 Hours)",
      popular: false,
      bestFor: "Local Shops, Gyms, Salons, Tutors, Freelancers",
      features: [
        "1-page mobile-first high-speed landing page",
        "Direct Click-to-WhatsApp booking/inquiry form",
        "Google Maps location & call button integration",
        "3 custom promo/WhatsApp status creatives",
        "Free hosting setup (₹0/month server cost)"
      ]
    },
    {
      id: "growth-engine",
      name: "Local Business Lead Engine",
      price: 3999,
      advancePercent: 50,
      delivery: "24 Hours",
      popular: true,
      bestFor: "Gyms, Salons, Agencies, Coaching Institutes, Real Estate",
      features: [
        "Full 5-section conversion website + interactive service menu",
        "Structured WhatsApp lead qualification form (Name, Service, Slot)",
        "Instagram Bio-Link hub + Google Business optimization checklist",
        "6 custom Reel covers / promo graphics",
        "7-day post-launch support & minor edits"
      ]
    },
    {
      id: "creator-academy",
      name: "Creator & Course Funnel Stack",
      price: 5999,
      advancePercent: 50,
      delivery: "48 Hours",
      popular: false,
      bestFor: "YouTubers, Educators, Coaches, Small Agencies",
      features: [
        "Custom course/service storefront + UPI/SuperProfile checkout flow",
        "5 high-CTR YouTube thumbnail / Reel cover templates",
        "Lead magnet / syllabus modal + auto-formatted WhatsApp enrollment",
        "Basic on-page SEO + OpenGraph social share tags",
        "14-day priority WhatsApp support"
      ]
    }
  ],

  niches: [
    {
      id: "ai-agency",
      label: "AI & Growth Agencies",
      demoTitle: "NexFlow AI Automation & Growth Studio",
      demoSubtitle: "24/7 Lead Qualification Bots & High-ROI Funnels",
      badge: "High-Ticket Agency Demo",
      accent: "#10b981",
      highlights: [
        "Automated WhatsApp Lead Capture",
        "AI Workflow & CRM Integration",
        "Retainer Discovery Call Booking"
      ],
      services: [
        { name: "WhatsApp Lead Bot + Sheet Sync", price: "₹3,999", time: "48 Hours" },
        { name: "10 Retention Shorts / Reels Pack", price: "₹4,999", time: "5 Days" },
        { name: "Meta + Google Ads Funnel Setup", price: "₹5,999", time: "72 Hours" }
      ],
      ctaLabel: "Book Strategy Call on WhatsApp"
    },
    {
      id: "gym-salon",
      label: "Gyms, Salons & Cafes",
      demoTitle: "IronPulse Fitness & Studio",
      demoSubtitle: "Membership Trials & Festival Offer Booking",
      badge: "Local Lifestyle Demo",
      accent: "#f59e0b",
      highlights: [
        "Free Trial Pass Lead Capture",
        "Transparent Membership Cards",
        "Instant Offer Redemption"
      ],
      services: [
        { name: "7-Day Transformation Trial", price: "₹299", time: "Limited" },
        { name: "Monthly Pro Membership", price: "₹1,499", time: "30 Days" },
        { name: "Personal Training Kickstart", price: "₹3,999", time: "12 Sessions" }
      ],
      ctaLabel: "Claim Trial Pass on WhatsApp"
    },
    {
      id: "coaching",
      label: "Coaching & Tutors",
      demoTitle: "Rankers Tech & Board Academy",
      demoSubtitle: "Batch Admissions, Free Demo Class & Syllabus Download",
      badge: "Education Demo",
      accent: "#6366f1",
      highlights: [
        "Student Batch Inquiry Form",
        "Fee & Timetable Clarity",
        "Parent WhatsApp Direct Connect"
      ],
      services: [
        { name: "2-Day Free Demo Class", price: "₹0", time: "Offline / Live" },
        { name: "Foundation Batch (Monthly)", price: "₹1,800", time: "Small Group" },
        { name: "1-on-1 Doubt & Crash Prep", price: "₹3,500", time: "Weekend" }
      ],
      ctaLabel: "Reserve Free Demo Class"
    },
    {
      id: "local-shop",
      label: "Shops & Real Estate",
      demoTitle: "UrbanNest Homes & Boutique",
      demoSubtitle: "Catalog Showcase + Site Visit / COD Order on WhatsApp",
      badge: "Retail & Property Demo",
      accent: "#0ea5e9",
      highlights: [
        "Visual Product / Property Cards",
        "Instant Price & Availability Check",
        "Zero App-Commission Orders"
      ],
      services: [
        { name: "2BHK / Commercial Site Visit", price: "By Appt", time: "Same Day" },
        { name: "Festive Catalog Combo", price: "₹1,299", time: "In Stock" },
        { name: "Custom Bulk Order Quote", price: "Wholesale", time: "2h Quote" }
      ],
      ctaLabel: "Request Catalog / Site Visit"
    },
    {
      id: "creator",
      label: "Creators & Agencies",
      demoTitle: "CreatorKit Media Hub",
      demoSubtitle: "Brand Sponsorship Kit + Digital Product Checkout",
      badge: "Creator Economy Demo",
      accent: "#ec4899",
      highlights: [
        "Brand Collab Rate Card & Stats",
        "Digital Templates / Course Store",
        "Direct Sponsorship Inquiry"
      ],
      services: [
        { name: "Dedicated Reel / Short Collab", price: "₹4,500", time: "48h Turnaround" },
        { name: "UGC Product Review Video", price: "₹2,500", time: "HD 9:16" },
        { name: "Creator Thumbnail + Hooks Pack", price: "₹999", time: "5 Designs" }
      ],
      ctaLabel: "Book Collab / Order Pack"
    }
  ],

  courses: [
    {
      id: "ai-automation-agency",
      title: "AI Automation & Agentic Workflows (Make / n8n / Bots)",
      category: "High-Income Skills",
      level: "Beginner to Pro",
      duration: "8 Hours • 22 Lessons",
      price: 899,
      originalPrice: 2499,
      badge: "Top 2026 High-Income Skill",
      summary: "Build real AI agents, WhatsApp/CRM lead bots, and no-code workflow automations for Indian & global businesses to sell monthly retainers.",
      syllabus: [
        "Module 1: AI Agents vs Basic Prompts — How Businesses Actually Pay",
        "Module 2: Make.com / n8n Webhook & API Automation Flows",
        "Module 3: Automated Lead Capture, Sheet/CRM Sync & WhatsApp Alerts",
        "Module 4: Packaging & Pricing ₹15,000–₹50,000/mo AI Automation Retainers"
      ]
    },
    {
      id: "retention-video-editing",
      title: "Retention Video Editing & Viral Shorts System",
      category: "High-Income Skills",
      level: "Beginner to Intermediate",
      duration: "7.5 Hours • 20 Lessons",
      price: 699,
      originalPrice: 1999,
      badge: "Creator Economy Demand",
      summary: "Master pacing psychology, 3-second hooks, sound design, motion graphics, and AI caption/repurposing workflows in DaVinci Resolve & CapCut.",
      syllabus: [
        "Module 1: Why Basic Cuts Don't Pay — Retention Psychology & Hook Structure",
        "Module 2: Fast B-Roll, Keyframes, Sound Effects & Color Polish",
        "Module 3: AI Transcription, Auto-Captions & Multi-Format Shorts Scaling",
        "Module 4: Building a 3-Video Portfolio & Landing Creator Retainers"
      ]
    },
    {
      id: "performance-marketing-ai",
      title: "AI-Powered Performance Marketing (Meta & Google Ads)",
      category: "High-Income Skills",
      level: "Beginner to Pro",
      duration: "8 Hours • 21 Lessons",
      price: 799,
      originalPrice: 2299,
      badge: "High-Ticket Freelance",
      summary: "Run profitable Meta Advantage+ & Google Performance Max campaigns with TOFU/MOFU/BOFU funnels, ROAS tracking, and AI ad-creative testing.",
      syllabus: [
        "Module 1: Funnel Architecture (TOFU, MOFU, BOFU) & Offer Positioning",
        "Module 2: Meta Ads & Google Ads Setup, Pixel/Conversion Tracking",
        "Module 3: AI-Assisted Ad Creative Hooks & Rapid A/B Split Testing",
        "Module 4: Client Reporting Dashboards & Monthly Retainer Pricing"
      ]
    },
    {
      id: "copywriting-cro",
      title: "Direct-Response Copywriting, CRO & AI Sales Funnels",
      category: "High-Income Skills",
      level: "All Levels",
      duration: "6 Hours • 16 Lessons",
      price: 599,
      originalPrice: 1499,
      badge: "Remote Income Skill",
      summary: "Write high-converting landing pages, WhatsApp/email sales sequences, and train LLMs on brand voice for Conversion Rate Optimization.",
      syllabus: [
        "Module 1: Buyer Psychology, PAS/AIDA Frameworks & Irresistible Offers",
        "Module 2: High-Converting Landing Page Wireframes & CRO Audits",
        "Module 3: Training AI on Specific Brand Voice (Zero Generic Fluff)",
        "Module 4: Cold Outreach Emails & Upwork/LinkedIn Client Acquisition"
      ]
    },
    {
      id: "ethical-cyber",
      title: "Ethical Cybersecurity & Defensive Lab Foundations",
      category: "Ethical Cybersecurity",
      level: "Beginner to Intermediate",
      duration: "6 Hours • 18 Lessons",
      price: 799,
      originalPrice: 1999,
      badge: "100% Legal & Defensive",
      summary: "Learn how networks, web authentication, OWASP Top 10 risks, and legal bug-bounty reporting work inside authorized practice labs (TryHackMe / HackTheBox / local VMs).",
      syllabus: [
        "Module 1: Networking Basics (TCP/IP, DNS, HTTP/HTTPS, Ports)",
        "Module 2: Safe Legal Lab Setup & Responsible Disclosure Rules",
        "Module 3: Web Security Fundamentals (XSS, CSRF, SQLi Prevention)",
        "Module 4: Securing Personal & Business Accounts, 2FA & Phishing Defense",
        "Module 5: Writing Clear Bug Bounty & Audit Reports"
      ]
    },
    {
      id: "computer-mastery",
      title: "Complete Computer Mastery: Office, Speed & Cloud",
      category: "Computer & Linux",
      level: "Beginner Friendly",
      duration: "5 Hours • 15 Lessons",
      price: 399,
      originalPrice: 999,
      badge: "Job-Ready Basics",
      summary: "Master practical computer skills from scratch: fast typing, Excel formulas, Docs/Presentations, PDF workflows, cloud backups, and troubleshooting.",
      syllabus: [
        "Module 1: OS Mastery, File Systems & Keyboard Productivity",
        "Module 2: Excel / Google Sheets Formulas, Filters & Dashboards",
        "Module 3: Professional Resumes, Invoices & Presentations",
        "Module 4: Cloud Drive, Email Hygiene & Safe Software Practices"
      ]
    },
    {
      id: "linux-termux",
      title: "Linux & Android Termux Power User Bootcamp",
      category: "Computer & Linux",
      level: "Beginner to Intermediate",
      duration: "5.5 Hours • 16 Lessons",
      price: 499,
      originalPrice: 1299,
      badge: "Phone + PC Compatible",
      summary: "Use Linux commands, Bash scripting, Git, SSH, and local dev servers confidently on both PC and Android Termux without breaking your system.",
      syllabus: [
        "Module 1: Shell Navigation, Permissions, Pipes & Search (grep/find)",
        "Module 2: Package Management, Python/Node Runtimes & Local Servers",
        "Module 3: Git & GitHub Workflow from Terminal",
        "Module 4: Writing Clean Bash Automation Scripts"
      ]
    },
    {
      id: "web-freelance",
      title: "Mobile-First Web Dev & Local Client Freelancing",
      category: "Web & Freelancing",
      level: "Beginner to Intermediate",
      duration: "7 Hours • 20 Lessons",
      price: 699,
      originalPrice: 1799,
      badge: "Fast Income Skill",
      summary: "Build clean HTML/CSS/JS websites, deploy for ₹0 on GitHub/Cloudflare/Netlify, and close local business clients with WhatsApp demos.",
      syllabus: [
        "Module 1: Responsive CSS Grid/Flexbox & Modern UI Design",
        "Module 2: JavaScript DOM, Forms & WhatsApp Lead Links",
        "Module 3: Free Zero-Cost Deployment & Custom Domain Linking",
        "Module 4: Pricing, Outreach Scripts & 50% Advance Closing"
      ]
    },
    {
      id: "ai-automation",
      title: "Practical AI Prompts & Content Systems for Business",
      category: "AI & Automation",
      level: "All Levels",
      duration: "4 Hours • 12 Lessons",
      price: 499,
      originalPrice: 1199,
      badge: "High Demand",
      summary: "Use AI tools ethically to create ad copy, Reels scripts, Canva briefs, landing page drafts, and customer support templates 5x faster.",
      syllabus: [
        "Module 1: Structured Prompt Frameworks for Consistent Output",
        "Module 2: Generating Niche Social Media Calendars & Hooks",
        "Module 3: Creating Digital Products & Templates to Sell Online",
        "Module 4: Quality Control & Fact-Checking AI Outputs"
      ]
    },
    {
      id: "python-basics",
      title: "Python Practical Scripting & API Fundamentals",
      category: "AI & Automation",
      level: "Beginner",
      duration: "6.5 Hours • 18 Lessons",
      price: 899,
      originalPrice: 2199,
      badge: "Core Coding Skill",
      summary: "Learn Python fundamentals by building real utilities: CSV/Excel cleaners, JSON API clients, file organizers, and automated reports.",
      syllabus: [
        "Module 1: Variables, Loops, Functions & Data Structures",
        "Module 2: Working with Files, CSVs & JSON Data",
        "Module 3: Consuming Official REST APIs Safely (.env Secrets)",
        "Module 4: Building & Packaging Mini CLI Tools"
      ]
    }
  ],

  digitalPacks: [
    {
      id: "business-template-bundle",
      name: "3-in-1 Local Business Website Templates Pack",
      category: "HTML/CSS Templates",
      price: 299,
      originalPrice: 999,
      badge: "Instant Zip / HTML Delivery",
      summary: "Ready-to-deploy AI Agency, Gym/Salon, and Coaching mobile landing pages with WhatsApp booking & Kotak UPI checkout built in.",
      includes: [
        "AI Agency & Growth Funnel Template (agency-saas-template.html)",
        "Gym & Salon Trial Funnel Template (gym-salon-template.html)",
        "Coaching & Batch Inquiry Template (coaching-template.html)",
        "1-command GitHub Pages deploy guide (₹0/mo hosting)"
      ],
      previewUrl: "./templates/agency-saas-template.html"
    },
    {
      id: "whatsapp-closing-vault",
      name: "Client Closing Scripts & Outreach Playbook",
      category: "Sales & Freelancing",
      price: 199,
      originalPrice: 599,
      badge: "Proven Indian Market",
      summary: "Complete Hindi-English WhatsApp pitches, 2-hour follow-up templates, creator DM scripts, and 50% advance payment rules.",
      includes: [
        "12 niche WhatsApp & Instagram DM templates",
        "Objection-handling scripts for local shop owners",
        "Invoice & 50% advance booking checklist"
      ],
      previewUrl: "./toolkit.html"
    },
    {
      id: "termux-python-kit",
      name: "Android Termux & Lead-Gen Automation Pack",
      category: "Automation Scripts",
      price: 399,
      originalPrice: 1299,
      badge: "Zero External Deps",
      summary: "Pure Python 3 automation scripts for local business lead discovery, CSV export, and 1-click WhatsApp pitch dashboards.",
      includes: [
        "OpenStreetMap Overpass Lead Finder CLI",
        "Mobile Outreach Dashboard Generator",
        "Headless Gmail IMAP & API Search Scripts"
      ],
      previewUrl: "./toolkit.html"
    }
  ]
};
