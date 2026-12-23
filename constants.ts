import type {
  Project,
  WordPressPlugin,
  Achievement,
  Experience,
  Publication,
  SkillColumn,
  Education,
  AcademicReference,
} from './types';

export const PERSONAL_INFO = {
  name: 'MD. Samrat Hossen',
  displayName: 'SAMRAT HOSSEN',
  shortName: 'Samrat Hossen',
  initials: 'S/H',
  role: 'Software Engineer',
  headlineRole: 'Full-Stack, WordPress & AI/ML Researcher',
  email: 'nayakemily50@gmail.com',
  phone: '+8801833249268',
  location: 'Dhaka / Chattogram, Bangladesh',
  github: 'https://github.com/SamratEmily',
  githubHandle: 'SamratEmily',
  linkedin: 'https://linkedin.com/in/samrat-hossen',
  linkedinHandle: 'Samrat Hossen',
  wpOrgSearch: 'https://wordpress.org/plugins/search/samrat/',
  portfolioUrl: 'https://samratemily.com/',
  coverPhoto: '/assets/cover-photo.jpg',
  heroPortrait: '/assets/hero-portrait.png',
  resume: '/assets/Samrat_Hossen.pdf',
  certificate: '/assets/BSC_Certificate.pdf',
  heroTagline:
    'I build scalable Laravel & React web apps, WooCommerce & Dokan plugins, and AI-powered systems.',
  summary:
    'Computer Science and Engineering graduate (CGPA 3.71/4.00) and Full-Stack Software Engineer building production Laravel, React, Inertia.js, and WordPress/WooCommerce systems. Co-author of an IEEE SPICSCON 2026 accepted research paper on Deep Learning & Computer Vision.',
  availabilityNote:
    'Actively building production systems and open to top-tier engineering & CS research opportunities.',
};

export const HERO_METRICS = [
  { value: '25+', label: 'E-COMMERCE SITES' },
  { value: '15+', label: 'PROD APPS' },
  { value: '1500+', label: 'OJ SOLVED' },
];

export const SKILL_COLUMNS: SkillColumn[] = [
  {
    title: 'Full-Stack, Backend & DevOps',
    accent: 'purple',
    items: [
      'Laravel, PHP, React.js & Inertia.js',
      'Vue.js, JavaScript (ES6+), HTML5 & CSS3',
      'RESTful API Architecture & Postman Testing',
      'MySQL, PostgreSQL & SQLite Databases',
      'Docker, Linux, Nginx, SSH, Git & VPS Deployment',
    ],
  },
  {
    title: 'WordPress, WooCommerce & Dokan',
    accent: 'blue',
    items: [
      'Official WordPress.org Plugin Development',
      'WooCommerce & Dokan Multi-Vendor Extensions',
      'wePOS & WP Project Manager Customization',
      'Custom Modules (HR, Project, Community, Portfolio)',
      'Figma Designs to Responsive E-Commerce Apps',
    ],
  },
  {
    title: 'AI/ML Research & Problem Solving',
    accent: 'coral',
    items: [
      'Deep Learning, Computer Vision & Edge AI',
      'CNN, MobileNetV2, VGG16 & Transfer Learning',
      'TensorFlow, Keras, Scikit-learn & Gradio',
      '1500+ Problems Solved (Codeforces, LeetCode, LightOJ, SPOJ)',
      '120+ Online & 9+ National/Regional Contests (ICPC, NCPC)',
    ],
  },
];

export const WORDPRESS_PLUGINS: WordPressPlugin[] = [
  {
    name: 'Mailkeep',
    slug: 'mailkeep',
    description: 'Logs, monitors, and manages all emails triggered by wp_mail() for reliable WordPress and WooCommerce email auditing.',
    badge: 'WordPress.org Plugin',
    link: 'https://wordpress.org/plugins/mailkeep/',
    downloadUrl: 'https://downloads.wordpress.org/plugin/mailkeep.zip',
    stars: 5,
    highlight: 'wp_mail() Logger',
    features: [
      'Captures every outgoing email triggered via wp_mail() with headers and status',
      'Clean admin log viewer for debugging WooCommerce and contact form notifications',
      'Zero external dependencies and lightweight database footprint',
    ],
  },
  {
    name: 'Cachelume',
    slug: 'cachelume',
    description: 'Website performance optimization through intelligent page caching and HTML, CSS, and JS code minification.',
    badge: 'WordPress.org Plugin',
    link: 'https://wordpress.org/plugins/cachelume/',
    downloadUrl: 'https://downloads.wordpress.org/plugin/cachelume.zip',
    stars: 5,
    highlight: 'Page Cache & Minify',
    features: [
      'Intelligent full-page caching to reduce server response time (TTFB)',
      'Built-in HTML, CSS, and JavaScript minification for faster asset delivery',
      'Simple cache purge controls right from the WordPress admin dashboard',
    ],
  },
  {
    name: 'PathGuard Redirects',
    slug: 'pathguard-redirects',
    description: 'URL access restriction and custom redirection management — a lightweight alternative to Wordfence for URL control.',
    badge: 'WordPress.org Plugin',
    link: 'https://wordpress.org/plugins/pathguard-redirects/',
    downloadUrl: 'https://downloads.wordpress.org/plugin/pathguard-redirects.zip',
    stars: 5,
    highlight: 'URL Control & Redirects',
    features: [
      'Block or redirect sensitive paths and unwanted URL patterns cleanly',
      'Lightweight, focused alternative to heavy security suites for URL rules',
      'Instant rule management without editing .htaccess or Nginx configs',
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'NEXTGEN INNOVATION LTD.',
    companyUrl: 'https://nextgenitltd.com/',
    location: 'Dhaka, Bangladesh',
    duration: '01/11/2026 – Current',
    bullets: [
      'Own the complete software lifecycle from product development to production across 15+ applications, including enterprise CRMs for leading organizations (bti, Ratul Properties, Concord), Laboratory Information Management Systems (LIMS) including Central Police Headquarters Hospital, and online candidate portals.',
      'Architect and build new product features, manage end-to-end engineering, and oversee production deployments and server operations.',
      'Troubleshoot and resolve production issues to ensure high reliability, performance, and operational stability.',
    ],
    keyProjects: [
      {
        name: 'Enterprise CRM Suite (bti, Ratul Properties, Concord)',
        detail: 'Built and maintained custom CRM modules from product development through production for leading real estate and corporate enterprises.',
        stack: ['Enterprise CRM', 'Production', 'Full-Stack'],
      },
      {
        name: 'LIMS — Central Police Headquarters Hospital',
        detail: 'Developed and supported Laboratory Information Management System (LIMS) workflows for hospital diagnostics and lab operations.',
        stack: ['LIMS', 'Healthcare', 'Production'],
      },
      {
        name: 'Online Candidate Portals',
        detail: 'Engineered and deployed scalable online candidate and recruitment portals across 15+ production systems.',
        stack: ['Web Portal', 'Deployment', 'Support'],
      },
    ],
  },
  {
    role: 'Freelance Full-Stack Software Engineer & Product Developer',
    company: 'Beacon Soft Ltd. (Freelance & Product Studio)',
    companyUrl: 'https://beaconsoftltd.samratemily.com/',
    location: 'Dhaka, Bangladesh',
    duration: '01/04/2026 – Current',
    bullets: [
      'Designed and developed scalable, full-stack business management applications, including Gari Becho (Vehicle Dealership Management System), a Real Estate CRM, and a Laundry POS System.',
      'Delivered customized web applications tailored to client and business requirements, including a professional portfolio website for a senior investigative journalist.',
      'Managed end-to-end software development, from requirement analysis and database design to implementation and deployment.',
    ],
    technologies: ['Laravel', 'React.js', 'Inertia.js', 'PHP', 'JavaScript', 'REST APIs', 'MySQL', 'PostgreSQL', 'SQLite', 'Git'],
  },
  {
    role: 'Software Engineer / Developer',
    company: 'weLabs Ltd. — Sister Concern of weDevs Ltd.',
    companyUrl: 'https://welabs.dev/',
    location: 'Dhaka, Bangladesh',
    duration: '02/05/2024 – 31/03/2026',
    bullets: [
      'Extended core functionalities of WooCommerce, Dokan, wePOS and WP Project Manager.',
      'Developed and tested REST APIs for mobile applications and management systems (tested with Postman).',
      'Built custom plugin modules for project, HR, community and portfolio management.',
      'Translated Figma designs into responsive e-commerce applications and contributed to 25+ e-commerce websites.',
    ],
    keyProjects: [
      {
        name: 'FajrFair (Online Books Store)',
        detail: 'Converted Figma design into a full multi-page e-commerce platform with HTML/CSS/JS/PHP/MySQL and WooCommerce.',
        stack: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL', 'WooCommerce'],
      },
      {
        name: 'Booxos',
        detail: 'Integrated Vue.js for PDF generation (vue-html2pdf) and customized WooCommerce/wePOS/Dokan settings.',
        stack: ['WordPress', 'Vue.js', 'WooCommerce', 'wePOS', 'Dokan'],
      },
      {
        name: 'SoHa-Living',
        detail: 'Developed multiple REST APIs for project management, HR, community, and portfolio management.',
        stack: ['WordPress', 'PHP', 'REST API'],
      },
      {
        name: 'Exernium',
        detail: 'Created custom REST APIs to extend WooCommerce and Dokan for mobile app usage.',
        stack: ['WooCommerce', 'Dokan', 'REST API', 'Postman'],
      },
      {
        name: 'Bazaarica-Kozmetica',
        detail: 'Extended features of WooCommerce and Dokan plugins.',
        stack: ['WooCommerce', 'Dokan', 'PHP'],
      },
    ],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Lightweight MobileNetV2-Based Framework for Real-Time Fruit and Vegetable Recognition and Calorie Estimation',
    venue: 'IEEE SPICSCON 2026 — International Conference on Signal Processing, Information, Communication and Systems',
    date: '13–14 August 2026, Bangladesh',
    publisher: 'IEEE',
    authors: ['Maymuna Akter', 'MD. Samrat Hossen', 'Khairun Nahar'],
    researchAreas: ['Deep Learning', 'Computer Vision', 'Edge AI'],
    summary:
      'Co-authored a research paper accepted at IEEE SPICSCON 2026 proposing a lightweight deep learning framework for real-time food recognition and offline calorie estimation.',
    metrics: [
      { label: 'Validation Accuracy', value: '96%' },
      { label: 'F1-Score', value: '95.90%' },
      { label: 'Inference Latency', value: '18 ms' },
      { label: 'Dataset Size', value: '3,131 imgs' },
    ],
    bullets: [
      'Evaluated deep learning architectures using a dataset of 3,131 images across 15 categories.',
      'Achieved 96% validation accuracy, a 95.90% F1-score and 18 ms inference latency using MobileNetV2.',
      'Developed a lightweight framework for real-time food recognition and offline calorie estimation.',
    ],
    link: 'https://drive.google.com/file/d/1qLD4U1fcCYpfJhxmg7vHLCCjle4S6ys9/view?usp=sharing',
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: 'gari-becho',
    title: 'Gari Becho',
    subtitle: 'Vehicle Shop Management System',
    category: 'live',
    technologies: ['LARAVEL', 'REACT', 'INERTIA.JS', 'MYSQL'],
    description:
      'A web-based vehicle dealership management system designed to automate inventory, sales, financial transactions, and daily business operations.',
    highlights: [
      'Vehicle inventory, purchase, sales, and booking management.',
      'Installment payment tracking and outstanding dues management.',
      'Investor accounting, profit calculation, and settlement.',
      'Automated financial reports and PDF invoice generation.',
      'Centralized management of vehicle registration and documentation.',
    ],
    kpis: [
      { label: 'Core Modules', value: '5+' },
      { label: 'Architecture', value: 'Inertia SPA' },
      { label: 'Billing', value: 'PDF Invoices' },
      { label: 'Status', value: 'Live Prod' },
    ],
    architecture: [
      'Laravel RESTful & Inertia.js backend with strict relational MySQL schema for vehicles, installments, and investor ledgers.',
      'React frontend components for real-time due calculation, booking workflows, and printable PDF invoice generation.',
      'Role-based access and automated financial reporting for dealership owners and investors.',
    ],
    link: 'https://garibecho.com/',
    domain: 'garibecho.com',
    accent: 'purple',
  },
  {
    slug: 'journalist-portfolio',
    title: 'Journalist Portfolio',
    subtitle: 'Investigative Journalist Platform',
    category: 'live',
    technologies: ['WORDPRESS PLUGIN', 'PHP', 'MYSQL'],
    description:
      'Designed a professional portfolio website and custom WordPress plugin for an investigative journalist to showcase published articles, research, and multimedia.',
    highlights: [
      'Organized articles with category-based navigation & Featuring Stories.',
      'Integrated multimedia galleries for photography and video reporting.',
      'Dedicated sections for awards, fellowships, and achievements.',
    ],
    kpis: [
      { label: 'Plugin Type', value: 'Custom WP' },
      { label: 'Media', value: 'Photo & Video' },
      { label: 'Navigation', value: 'Category CPT' },
      { label: 'Status', value: 'Live Prod' },
    ],
    architecture: [
      'Custom WordPress plugin registering structured post types for Stories, Awards, Photo Galleries, and Video Reporting.',
      'Clean editorial frontend with category-based filtering and responsive media embeds.',
    ],
    link: 'https://www.mdjahidul.com/',
    domain: 'mdjahidul.com',
    accent: 'blue',
  },
  {
    slug: 'lenden',
    title: 'LenDen',
    subtitle: 'Debt & Transaction Management Platform',
    category: 'live',
    technologies: ['LARAVEL', 'REACT.JS', 'TAILWIND'],
    description:
      'A simple personal finance management platform designed to track money owed, payments, and transactions between friends and individuals.',
    highlights: [
      "Manage personal and friends' accounts.",
      'Track money lent and borrowed.',
      'Record payments and transaction history.',
    ],
    kpis: [
      { label: 'Tracking', value: 'Lent / Borrowed' },
      { label: 'Ledgers', value: 'Multi-Account' },
      { label: 'UI', value: 'React + Tailwind' },
      { label: 'Backend', value: 'Laravel API' },
    ],
    architecture: [
      'Laravel backend managing double-entry style personal and friend account balances.',
      'React + Tailwind CSS interface for instant transaction logging and payment history filtering.',
    ],
    link: 'https://lenden.samratemily.com/',
    domain: 'lenden.samratemily.com',
    accent: 'teal',
  },
  {
    slug: 'real-estate-crm',
    title: 'Real Estate CRM',
    subtitle: 'Property & Lead Management Platform',
    category: 'live',
    technologies: ['LARAVEL', 'TYPESCRIPT', 'REACT', 'DOCKER'],
    description:
      'A full-stack Real Estate CRM platform engineered with Laravel, TypeScript/React, and Docker to streamline property listings, client leads, follow-ups, and sales pipelines.',
    highlights: [
      'Property inventory, project/unit listings, and client lead management.',
      'Sales pipeline tracking, follow-ups, and agent workflow automation.',
      'TypeScript frontend with Laravel backend and Dockerized deployment.',
    ],
    kpis: [
      { label: 'Backend', value: 'Laravel PHP' },
      { label: 'Frontend', value: 'TypeScript' },
      { label: 'Deployment', value: 'Docker' },
      { label: 'Category', value: 'Enterprise CRM' },
    ],
    architecture: [
      'Modular Laravel backend with Blade/API architecture for leads, properties, and role-based workflows.',
      'TypeScript-powered frontend interface for fast pipeline management and reporting.',
      'Containerized with Docker for consistent staging and production deployments.',
    ],
    link: 'https://github.com/Beacon-Soft-Ltd/realstate-crm',
    domain: 'github.com/Beacon-Soft-Ltd/realstate-crm',
    accent: 'indigo',
  },
  {
    slug: 'fajrfair',
    title: 'FajrFair — Online Books Store',
    subtitle: 'Figma-to-WooCommerce E-Commerce',
    category: 'professional',
    technologies: ['WOOCOMMERCE', 'PHP', 'MYSQL'],
    description:
      'Converted Figma design into a full multi-page e-commerce platform with HTML/CSS/JS/PHP/MySQL and WooCommerce.',
    tools: ['Figma', 'WooCommerce'],
    kpis: [
      { label: 'Design Source', value: 'Figma' },
      { label: 'Platform', value: 'WooCommerce' },
      { label: 'Checkout', value: 'Custom Flow' },
      { label: 'Role', value: 'weLabs Ltd.' },
    ],
    architecture: [
      'Pixel-accurate Figma-to-WordPress/WooCommerce storefront implementation.',
      'Optimized book catalog browsing, search, and streamlined multi-page checkout.',
    ],
    domain: 'fajrfair.com',
    accent: 'amber',
  },
  {
    slug: 'booxos',
    title: 'Booxos',
    subtitle: 'Vue.js PDF & Multi-Vendor Suite',
    category: 'professional',
    technologies: ['WORDPRESS', 'VUE.JS', 'DOKAN'],
    description:
      'Integrated Vue.js for PDF generation (vue-html2pdf) and customized WooCommerce, wePOS, and Dokan settings.',
    tools: ['WooCommerce', 'wePOS', 'Dokan', 'vue-html2pdf'],
    kpis: [
      { label: 'PDF Engine', value: 'vue-html2pdf' },
      { label: 'POS', value: 'wePOS' },
      { label: 'Marketplace', value: 'Dokan' },
      { label: 'Role', value: 'weLabs Ltd.' },
    ],
    architecture: [
      'Embedded Vue.js components inside WordPress admin/vendor views for client-side PDF generation.',
      'Extended WooCommerce, wePOS, and Dokan configuration hooks for unified store operations.',
    ],
    domain: 'booxos.com',
    accent: 'indigo',
  },
  {
    slug: 'soha-living-exernium',
    title: 'SoHa-Living & Exernium APIs',
    subtitle: 'Enterprise REST API Architecture',
    category: 'professional',
    technologies: ['REST API', 'PHP', 'POSTMAN'],
    description:
      'Built custom REST APIs for project management, HR, community, and portfolio management (SoHa-Living), and extended WooCommerce & Dokan for mobile apps (Exernium).',
    tools: ['WordPress', 'Dokan', 'Postman'],
    kpis: [
      { label: 'API Scope', value: 'Mobile + Web' },
      { label: 'Modules', value: 'HR / PM / Dokan' },
      { label: 'Verification', value: 'Postman' },
      { label: 'Role', value: 'weLabs Ltd.' },
    ],
    architecture: [
      'Custom WP REST API endpoints with token authentication and structured JSON payloads for mobile clients.',
      'Extended WooCommerce & Dokan vendor/order endpoints verified with automated Postman collections.',
    ],
    domain: 'api.soha-living.com',
    accent: 'rose',
  },
  {
    slug: 'laundry-pos',
    title: 'Laundry POS System',
    subtitle: 'Full-Stack Point of Sale',
    category: 'personal',
    technologies: ['LARAVEL', 'REACT.JS', 'TAILWIND'],
    description: 'Laravel and React.js based POS system to manage laundry operations, orders, and billing.',
    kpis: [
      { label: 'Stack', value: 'Laravel + React' },
      { label: 'Domain', value: 'POS & Billing' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Type', value: 'Open Source' },
    ],
    link: 'https://github.com/SamratEmily/laundry-pos-system/',
    domain: 'github.com/SamratEmily/laundry-pos-system',
    accent: 'blue',
  },
  {
    slug: 'buddy-script',
    title: 'Buddy Script — Social Platform',
    subtitle: 'Full-Stack Social Media App',
    category: 'personal',
    technologies: ['LARAVEL', 'REACT.JS', 'MYSQL'],
    description: 'Full-stack social media platform built with Laravel, React.js, Tailwind CSS, and MySQL.',
    kpis: [
      { label: 'Stack', value: 'Laravel + React' },
      { label: 'Features', value: 'Feed & Social' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Type', value: 'Open Source' },
    ],
    link: 'https://github.com/SamratEmily/buddy-script/',
    domain: 'github.com/SamratEmily/buddy-script',
    accent: 'purple',
  },
  {
    slug: 'sohoj-biye',
    title: 'Sohoj Biye & Donation Platform',
    subtitle: 'Laravel + React Web Apps',
    category: 'personal',
    technologies: ['LARAVEL', 'REACT.JS', 'TAILWIND'],
    description:
      'Matrimonial platform with strong privacy & profile verification (Sohoj Biye), plus a non-profit Donation Campaign Platform.',
    kpis: [
      { label: 'Stack', value: 'Laravel + React' },
      { label: 'Security', value: 'Verification' },
      { label: 'UI', value: 'Tailwind CSS' },
      { label: 'Type', value: 'Open Source' },
    ],
    link: 'https://github.com/samratEmily/sohoj-biye/',
    domain: 'github.com/samratEmily/sohoj-biye',
    accent: 'teal',
  },
];

export const PROBLEM_SOLVING = {
  problemsSolved: '1500+',
  onlineContests: '150+',
  nationalContests: '9+',
  onlineJudges: ['Codeforces', 'LeetCode', 'LightOJ', 'HackerRank', 'AtCoder', 'SPOJ', 'UVa'],
  summaryPoints: [
    'Solved 1,500+ algorithmic problems across Codeforces, LeetCode, HackerRank, LightOJ, SPOJ, AtCoder, and UVa.',
    'Participated in 150+ online programming contests and 9+ national & regional competitions, including ICPC Dhaka Regional & NCPC.',
    'Served as a Programming Boot Camp Trainer at Comilla University (teaching algorithms, C++, STL, and number theory) and delivered an online programming course for 10 students.',
  ],
};

export const ACHIEVEMENTS: Achievement[] = [
  { rank: '7th', contest: 'CoU Intra Programming Contest - 2019 (IUPC)', team: 'CoU_3_Dimension', year: '2019' },
  { rank: '12th', contest: 'NWU CSE FEST - 2023 (IUPC)', team: 'CoU_LastShot', year: '2023' },
  { rank: '12th', contest: 'Intra CoU Programming Contest 2020', team: 'CoU_3_Dimension', year: '2020' },
  { rank: '17th', contest: 'Britannia University Inter University Programming Contest 2020 (IUPC)', team: 'CoU_3_Dimension', year: '2020' },
  { rank: '29th', contest: 'CoU CSE Fiesta 2018 - Inter University Programming Contest (IUPC)', team: 'CoU_3_Dimension', year: '2018' },
  { rank: '33th', contest: 'Independent University INWED_TECHFEST 2019 (IUPC)', team: 'CoU_3_Dimension', year: '2019' },
  { rank: '45th', contest: 'Tech Carnival 1.0, CUET - 2021 (Regional)', team: 'CoU_3_Dimension', year: '2021' },
  { rank: '137th', contest: 'NCPC 2023', team: 'CoU_LastShot', year: '2023' },
];

export const EDUCATION: Education = {
  degree: 'Bachelor of Science in Computer Science and Engineering',
  shortDegree: 'B.Sc Eng. (CSE)',
  field: 'Computer Science and Engineering',
  institution: 'Comilla University',
  location: 'Cumilla, Bangladesh',
  duration: '25/03/2018 – 01/01/2024',
  cgpa: '3.71',
  cgpaScale: '4.00',
  status: 'EQF Level 6',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Artificial Intelligence',
    'Computer Networks',
    'Operating Systems',
    'Software Engineering',
    'Discrete Mathematics',
    'Theory of Computation',
  ],
  highlights: [
    'Specialized in Data Structures & Algorithms, Software Engineering, and Artificial Intelligence',
    'Co-authored IEEE SPICSCON 2026 accepted deep learning & computer vision research',
    'Active competitive programmer & Programming Boot Camp Trainer at Comilla University',
  ],
  previousEducation: [
    {
      level: 'Higher Secondary Certificate (HSC)',
      institution: 'Islamia College',
      location: 'Chattogram, Bangladesh',
      duration: '10/08/2014 – 01/04/2016',
      eqf: 'EQF Level 4',
    },
    {
      level: 'Secondary School Certificate (SSC)',
      institution: 'Putibila High School',
      location: 'Chattogram, Bangladesh',
      duration: '01/01/2009 – 01/02/2014',
      eqf: 'EQF Level 2',
    },
  ],
};

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    name: 'Dr. Md. Faisal Bin Abdul Aziz',
    title: 'Associate Professor, Department of CSE',
    institution: 'Comilla University, Bangladesh',
    email: 'faisal@cou.ac.bd',
  },
  {
    name: 'Partha Chakraborty',
    title: 'Associate Professor, Department of CSE',
    institution: 'Comilla University, Bangladesh',
    email: 'partha.chak@cou.ac.bd',
  },
];
