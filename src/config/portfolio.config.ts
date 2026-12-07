import type { PortfolioConfig } from './types';

const config: PortfolioConfig = {
  /* ─── Site ─── */
  site: {
    name: 'Hammad Khan',
    title: 'Senior Full Stack Engineer',
    description:
      'Hammad Khan — Senior Full Stack Engineer with 6+ years building distributed systems at scale. Ruby on Rails, React, Node.js, and cloud architecture.',
    url: 'https://hk.fyniti.co.uk',
    logoText: 'fyniti',
    logoSuffix: '://hk',
    theme: 'hacker',
  },

  /* ─── Hero ─── */
  hero: {
    greeting: 'root@kali:~# whoami',
    typewriterTexts: [
      '> Senior Software Engineer',
      '> Ruby on Rails Virtuoso',
      '> Initializing neural interface...',
      '> Node.js Systems Architect',
      '> Bypassing firewall protocols...',
      '> React & Vue Evangelist',
      '> Decrypting classified payloads...',
      '> AWS Infrastructure Strategist',
      '> Establishing encrypted tunnel...',
      '> PostgreSQL Performance Alchemist',
      '> Compiling exploit modules...',
      '> Docker & Kubernetes Orchestrator',
      '> GraphQL Schema Architect',
      '> TypeScript Perfectionist',
      '> Redis & Distributed Queue Specialist',
      '> Open Source Advocate & Contributor',
      '> Root access granted. Welcome back.',
    ],
  },

  /* ─── About ─── */
  about: {
    codename: 'hammad_khan',
    title: 'Senior Full Stack Engineer',
    experience: '8+ years building systems at scale',
    location: 'Lahore, Pakistan',
    clearance: 'Level 5 \u2014 Platform Architecture',
    currentOp: 'Senior Full Stack Engineer @ NexaQuanta',
    arsenal: [
      { key: 'system_design', value: 'Microservices | Event-Driven | DDD' },
      { key: 'backend', value: 'Rails | NestJS | Node | GraphQL' },
      { key: 'frontend', value: 'React | Vue | Next.js | PWA' },
      { key: 'infrastructure', value: 'AWS | Docker | Redis | BullMQ | K8s' },
      { key: 'databases', value: 'PostgreSQL | MongoDB | MySQL | Prisma' },
      { key: 'security', value: 'OWASP Top 10 | Audit Systems | HIPAA' },
    ],
    missionLog: [
      '115+ MRs delivered in 5 months @ NexaQuanta',
      'Rails Core Contributor \u2014 merged PR to rails/rails',
      'Zero-downtime Stripe migration \u2014 99.9% uptime',
      'Progressive loading: page load 12s \u2192 2.3s',
    ],
    knownAliases: ['daemon-os', 'rubocop-hk', 'ramadan-cli-pro'],
    currentFocus: 'Platform Engineering & Technical Strategy',
    philosophy: ['Building systems that scale, teams that deliver,', 'and solutions that last.'],
  },

  /* ─── Tech Stack ─── */
  techStack: [
    {
      title: 'Frontend',
      emoji: '\uD83C\uDFA8',
      items: [
        {
          name: 'React',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
          url: 'https://react.dev',
        },
        { name: 'Vue', icon: '/icons/skills/vue.svg', url: 'https://vuejs.org' },
        {
          name: 'Next.js',
          icon: '/icons/skills/nextjs.svg',
          url: 'https://nextjs.org',
        },
        {
          name: 'TypeScript',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
          url: 'https://www.typescriptlang.org',
        },
        {
          name: 'JavaScript',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        },
        {
          name: 'Tailwind',
          icon: '/icons/skills/tailwind.svg',
          url: 'https://tailwindcss.com',
        },
        {
          name: 'Sass',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg',
          url: 'https://sass-lang.com',
        },
        {
          name: 'Redux',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg',
          url: 'https://redux.js.org',
        },
        {
          name: 'Angular',
          icon: '/icons/skills/angular.svg',
          url: 'https://angular.dev',
        },
      ],
    },
    {
      title: 'Backend',
      emoji: '\u2699\uFE0F',
      items: [
        {
          name: 'Ruby',
          icon: '/icons/skills/ruby.svg',
          url: 'https://www.ruby-lang.org',
        },
        {
          name: 'Rails',
          icon: '/icons/skills/rails.svg',
          url: 'https://rubyonrails.org',
        },
        {
          name: 'Node.js',
          icon: '/icons/skills/nodejs.svg',
          url: 'https://nodejs.org',
        },
        {
          name: 'GraphQL',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg',
          url: 'https://graphql.org',
        },
        {
          name: 'Python',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
          url: 'https://www.python.org',
        },
        {
          name: 'NestJS',
          icon: '/icons/skills/nestjs.svg',
          url: 'https://nestjs.com',
        },
        {
          name: 'Django',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg',
          url: 'https://www.djangoproject.com',
        },
        {
          name: 'Nginx',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg',
          url: 'https://nginx.org',
        },
        {
          name: 'REST API',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg',
          url: 'https://restfulapi.net',
        },
        {
          name: 'BullMQ',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='22' fill='%23e53935'/%3E%3Cpath d='M10 16c-1-3 0-7 2-9 1 2 3 4 6 4M38 16c1-3 0-7-2-9-1 2-3 4-6 4' stroke='%23fff' stroke-width='2.5' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='17' cy='22' r='2.5' fill='%23fff'/%3E%3Ccircle cx='31' cy='22' r='2.5' fill='%23fff'/%3E%3Cellipse cx='24' cy='31' rx='7' ry='4.5' fill='%23c62828'/%3E%3Ccircle cx='21' cy='31' r='1.5' fill='%23ffcdd2'/%3E%3Ccircle cx='27' cy='31' r='1.5' fill='%23ffcdd2'/%3E%3C/svg%3E",
          url: 'https://docs.bullmq.io',
        },
        {
          name: 'Sidekiq',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='22' fill='%23b1003e'/%3E%3Cpath d='M15 32c0-7 4-10 9-16 5 6 9 9 9 16 0 6-4 10-9 10s-9-4-9-10z' fill='%23e74c3c'/%3E%3Cpath d='M20 33c0-3 2-5 4-8 2 3 4 5 4 8 0 3-2 5-4 5s-4-2-4-5z' fill='%23f1c40f'/%3E%3C/svg%3E",
          url: 'https://sidekiq.org',
        },
      ],
    },
    {
      title: 'Databases',
      emoji: '\uD83D\uDDC3\uFE0F',
      items: [
        {
          name: 'PostgreSQL',
          icon: '/icons/skills/postgresql.svg',
          url: 'https://www.postgresql.org',
        },
        {
          name: 'MongoDB',
          icon: '/icons/skills/mongodb.svg',
          url: 'https://www.mongodb.com',
        },
        {
          name: 'MySQL',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
          url: 'https://www.mysql.com',
        },
        { name: 'Redis', icon: '/icons/skills/redis.svg', url: 'https://redis.io' },
        {
          name: 'SQLite',
          icon: '/icons/skills/sqlite.svg',
          url: 'https://www.sqlite.org',
        },
        {
          name: 'Prisma',
          icon: '/icons/skills/prisma.svg',
          url: 'https://www.prisma.io',
        },
      ],
    },
    {
      title: 'Cloud & DevOps',
      emoji: '\u2601\uFE0F',
      items: [
        {
          name: 'AWS',
          icon: 'https://skillicons.dev/icons?i=aws',
          url: 'https://aws.amazon.com',
        },
        {
          name: 'Azure',
          icon: '/icons/skills/azure.svg',
          url: 'https://azure.microsoft.com',
        },
        {
          name: 'Docker',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
          url: 'https://www.docker.com',
        },
        {
          name: 'K8s',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg',
          url: 'https://kubernetes.io',
        },
        { name: 'Git', icon: '/icons/skills/git.svg', url: 'https://git-scm.com' },
        {
          name: 'GitHub',
          icon: 'https://skillicons.dev/icons?i=github',
          url: 'https://github.com',
        },
        {
          name: 'Heroku',
          icon: '/icons/skills/heroku.svg',
          url: 'https://www.heroku.com',
        },
      ],
    },
    {
      title: 'Testing',
      emoji: '\uD83E\uDDEA',
      items: [
        {
          name: 'Jest',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jest/jest-plain.svg',
          url: 'https://jestjs.io',
        },
        {
          name: 'Vitest',
          icon: '/icons/skills/vitest.svg',
          url: 'https://vitest.dev',
        },
        {
          name: 'RSpec',
          icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/rspec/rspec-original.svg',
          url: 'https://rspec.info',
        },
        {
          name: 'Testing Lib',
          icon: 'https://cdn.simpleicons.org/testinglibrary/E33332',
          url: 'https://testing-library.com',
        },
        {
          name: 'ESLint',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/eslint/eslint-original.svg',
          url: 'https://eslint.org',
        },
        {
          name: 'Prettier',
          icon: 'https://skillicons.dev/icons?i=prettier',
          url: 'https://prettier.io',
        },
        {
          name: 'rubocop-hk',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23cc342d'/%3E%3Cstop offset='1' stop-color='%23e55039'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M24 2L4 14v20l20 12 20-12V14z' fill='url(%23a)'/%3E%3Cpath d='M24 10l-12 7v14l12 7 12-7V17z' fill='none' stroke='%23fff' stroke-width='1.5' opacity='.4'/%3E%3Cpath d='M24 16l-6 3.5v7L24 30l6-3.5v-7z' fill='%23fff' opacity='.9'/%3E%3Cpath d='M24 20l-2 1.2v2.4l2 1.2 2-1.2v-2.4z' fill='%23cc342d'/%3E%3C/svg%3E",
          url: 'https://rubygems.org/gems/rubocop-hk',
        },
      ],
    },
    {
      title: 'AI & Tools',
      emoji: '\uD83E\uDD16',
      items: [
        {
          name: 'VS Code',
          icon: '/icons/skills/vscode.svg',
          url: 'https://code.visualstudio.com',
        },
        {
          name: 'WebStorm',
          icon: '/icons/skills/webstorm.svg',
          url: 'https://www.jetbrains.com/webstorm',
        },
        {
          name: 'Webpack',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webpack/webpack-original.svg',
          url: 'https://webpack.js.org',
        },
        {
          name: 'Storybook',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/storybook/storybook-original.svg',
          url: 'https://storybook.js.org',
        },
        {
          name: 'Swift',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg',
          url: 'https://www.swift.org',
        },
        {
          name: 'Stripe',
          icon: '/icons/skills/stripe.svg',
          url: 'https://stripe.com',
        },
        {
          name: 'Daemon OS',
          icon: 'daemon-icon.svg',
          url: 'https://github.com/hammadxcm/daemon-os',
          isLocal: true,
        },
      ],
    },
  ],

  /* ─── Experience ─── */
  experience: [
    {
      date: 'Oct 2025 &mdash; Present',
      role: 'Senior Full Stack Engineer',
      company: 'NexaQuanta',
      companyUrl: 'https://nexaquanta.ai/',
      meta: 'Full-time &middot; Remote (London, UK)',
      achievements: [
        'Built CRM &amp; product reporting module with email-based delivery for business intelligence',
        'Designed &amp; executed enterprise database schema migration achieving 100% parity',
        'Built complete aftersales appointment lifecycle module &mdash; 60+ merged MRs',
        'Integrated CitNOW video library eliminating cross-system context-switching',
        'Architected CSV data import pipeline with batch optimization &amp; duplicate detection',
        'Implemented multi-dealer org scoping with dual-database architecture',
        'Patched critical injection vulnerability; built generic audit module',
        'Fixed Redis Cluster CROSSSLOT errors for stable BullMQ job processing',
      ],
      tags: ['NestJS', 'React', 'Next.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Redis', 'BullMQ'],
    },
    {
      date: 'Dec 2023 &mdash; Oct 2025',
      role: 'Staff Software Engineer',
      company: 'TechXMation',
      companyUrl: 'https://www.linkedin.com/company/techxmation/about/',
      meta: 'Freelance &middot; Lahore, Pakistan',
      achievements: [
        'Designed event-driven export system reducing wait times from 30+ min to under 5 min',
        'Architected progressive loading cutting page load from 12s to 2.3s (70% improvement)',
        'Built multi-level batch processing improving job success rate from 60% to 95%',
        'Designed service mesh architecture eliminating 90% of data duplicates',
      ],
      tags: ['Rails', 'React', 'Redis', 'Sidekiq', 'AWS S3', 'PostgreSQL'],
    },
    {
      date: 'Feb &mdash; Nov 2023',
      role: 'Application Developer',
      company: 'Machine Tools',
      companyUrl: 'https://www.machinetools.com/en',
      meta: 'Full-time &middot; Lahore, Pakistan',
      achievements: [
        'Implemented Sphinx Search improving response time by 300%',
        'Built advanced filtering with role-based access &mdash; 85% faster data filtering',
        'Architected scalable email delivery system improving delivery rate by 25%',
      ],
      tags: ['Rails', 'Sphinx Search', 'Arel SQL', 'PostgreSQL'],
    },
    {
      date: 'Jun 2022 &mdash; Jan 2023',
      role: 'Senior Software Engineer',
      company: 'Freelance',
      companyUrl: 'https://www.linkedin.com/in/hammadxcm/',
      meta: 'Remote &middot; Lahore, Pakistan',
      achievements: [
        'Designed HMAC-based API signature verification with JWT &amp; rate limiting',
        'Built reusable React component library reducing dev time by 40%',
        'Architected unified multi-platform API integration layer',
      ],
      tags: ['Rails', 'React', 'GraphQL', 'JWT', 'Chrome Extensions'],
    },
    {
      date: '2018 &mdash; 2022',
      role: 'Software Engineer',
      company: 'Sendoso',
      companyUrl: 'https://www.sendoso.com/',
      meta: 'Full-time &middot; Lahore, Pakistan &middot; 4 Years',
      achievements: [
        'Architected multi-API integration platform supporting 10+ APIs (Azure, Kolide, Kandji)',
        'Led zero-downtime Stripe v2 &rarr; v3 migration with 99.9% uptime',
        'Built real-time monitoring dashboard handling 1M+ requests/day',
        'Designed event-driven CRM automation for Salesforce, HubSpot, Marketo',
        'Built Chrome extension for CRM integration used by 1000+ sales reps',
        'Implemented i18n system for email templates supporting 20+ languages',
      ],
      tags: ['Rails', 'React', 'Redux', 'GraphQL', 'Stripe', 'Salesforce', 'New Relic', 'DDD'],
    },
    {
      date: '2017 &mdash; 2018',
      role: 'Software Engineer',
      company: 'Engin Technologies',
      companyUrl: 'https://www.engintechnologies.com/',
      meta: 'Full-time &middot; Lahore, Pakistan',
      achievements: [
        'Built scalable e-commerce solutions using Spree Commerce framework',
        'Implemented React + Redux frontend with GraphQL data flow',
        'Created responsive, interactive user interfaces',
      ],
      tags: ['Rails', 'React', 'Redux', 'GraphQL', 'Spree Commerce'],
    },
  ],

  /* ─── Projects ─── */
  projects: [
    {
      icon: '/icons/skills/nodejs.svg',
      name: 'ramadan-cli-pro',
      url: 'https://www.npmjs.com/package/ramadan-cli-pro',
      description:
        'Published npm package &mdash; TUI dashboard with prayer times, i18n &amp; notifications.',
      tags: ['npm', 'Node.js', 'CLI', 'i18n'],
      linkText: 'View Package',
      npmPackage: 'ramadan-cli-pro',
    },
    {
      icon: '/icons/skills/ruby.svg',
      name: 'rubocop-hk',
      url: 'https://rubygems.org/gems/rubocop-hk',
      description:
        'Published RubyGem &mdash; 2,800+ downloads. Modern RuboCop config for Ruby &amp; Rails projects.',
      tags: ['RubyGems', 'RuboCop', 'Linting'],
      linkText: 'View Gem',
      gemName: 'rubocop-hk',
    },
    {
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      name: 'image-magnifier',
      url: 'https://www.npmjs.com/package/@hammadxcm/image-magnifier',
      description:
        'React zoom component &mdash; 8 stars, 748+ downloads. TypeScript with 7 releases.',
      tags: ['React', 'TypeScript', 'npm'],
      linkText: 'View Package',
      npmPackage: '@hammadxcm/image-magnifier',
    },
    {
      icon: '/icons/skills/css.svg',
      name: 'electric-border-css',
      url: 'https://www.npmjs.com/package/electric-border-css',
      description:
        'Animated CSS border effects &mdash; React, Vue, Next.js &amp; Svelte with live demo.',
      tags: ['CSS', 'React', 'Vue', 'Svelte'],
      linkText: 'View Package',
      npmPackage: 'electric-border-css',
    },
    {
      icon: 'daemon-icon.svg',
      iconIsLocal: true,
      name: 'daemon-os',
      url: 'https://github.com/hammadxcm/daemon-os',
      description:
        'macOS MCP server for AI agent computer-use &mdash; gives AI eyes &amp; hands on your Mac.',
      tags: ['MCP', 'macOS', 'AI', 'Swift'],
      linkText: 'View Repo',
    },
  ],

  /* ─── Certifications ─── */
  certifications: [
    {
      href: 'https://ti-user-certificates.s3.amazonaws.com/e0df7fbf-a057-42af-8a1f-590912be5460/1526fe3f-31e1-4cab-85a5-16669ad20b8b-hammad-khan-a4dafb82-c00d-4efd-965b-1194fb66f7e9-certificate.pdf',
      ariaLabel: 'View OWASP Top 10 Security Threats certificate',
      badge: {
        type: 'svg',
        svg: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" role="img" aria-label="Security badge"><path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" stroke="#00bfbf" stroke-width="1.5" fill="rgba(0,191,191,0.1)"/><path d="M9 12l2 2 4-4" stroke="#00bfbf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      },
      category: 'Security',
      name: 'OWASP Top 10 Security Threats',
      issuer: 'The Linux Foundation',
      date: 'December 2025',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/d57c36b7fe8db2dbb80431f9fbdfb3a48253ce9cb59576d9d5e8720851029878',
      ariaLabel: 'View Ethical Hacking Introduction certificate',
      badge: {
        type: 'svg',
        svg: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" role="img" aria-label="Lock badge"><rect x="3" y="11" width="18" height="11" rx="2" stroke="#557C94" stroke-width="1.5" fill="rgba(85,124,148,0.1)"/><path d="M7 11V7a5 5 0 0110 0v4" stroke="#557C94" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="16" r="1.5" fill="#557C94"/></svg>',
      },
      category: 'Security',
      name: 'Ethical Hacking: Introduction',
      issuer: 'LinkedIn Learning',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/2dcfc22edd19dfca6f8a8d057a4ae887d0b915268a3887680a9d0a9234e25a62',
      ariaLabel: 'View HIPAA Compliance Program certificate',
      badge: {
        type: 'svg',
        svg: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" role="img" aria-label="Document badge"><path d="M9 12h6M9 16h6M13 4H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9l-5-5z" stroke="#0093DD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="rgba(0,147,221,0.1)"/><path d="M13 4v5h5" stroke="#0093DD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      },
      category: 'Compliance',
      name: 'Building a HIPAA Compliance Program',
      issuer: 'LinkedIn Learning',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/f6fad5371eae0d8acfee3b3a2c8edca7cbe33a63730f0cd560bb993df5438309',
      ariaLabel: 'View Networking Foundations Basics certificate',
      badge: {
        type: 'svg',
        svg: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" role="img" aria-label="Network badge"><circle cx="5" cy="12" r="2" stroke="#1BA0D7" stroke-width="1.5" fill="rgba(27,160,215,0.1)"/><circle cx="12" cy="12" r="2" stroke="#1BA0D7" stroke-width="1.5" fill="rgba(27,160,215,0.1)"/><circle cx="19" cy="12" r="2" stroke="#1BA0D7" stroke-width="1.5" fill="rgba(27,160,215,0.1)"/><path d="M7 12h3M14 12h3" stroke="#1BA0D7" stroke-width="1.5"/><path d="M5 8v-2M12 6v-2M19 8v-2M5 16v2M12 18v2M19 16v2" stroke="#1BA0D7" stroke-width="2" stroke-linecap="round"/></svg>',
      },
      category: 'Networking',
      name: 'Networking Foundations: Basics',
      issuer: 'LinkedIn Learning',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/b36c2bda03eda9a68e4dec50def0daad8dcb9b6c67492627c9b8bd377fb67f4c',
      ariaLabel: 'View Hotwire Reactive Rails Apps certificate',
      badge: {
        type: 'image',
        src: '/icons/skills/rails.svg',
        width: 44,
        height: 44,
        alt: 'Hotwire',
      },
      category: 'Web Frameworks',
      name: 'Hotwire: Reactive Rails Apps',
      issuer: 'LinkedIn Learning',
      date: 'June 2024',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/d335c38204c29a4f8ce7e07c0ecaa5077067865b9792595e481905b3fd06586d',
      ariaLabel: 'View Ruby Testing with RSpec certificate',
      badge: {
        type: 'image',
        src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/rspec/rspec-original.svg',
        width: 44,
        height: 44,
        alt: 'RSpec',
      },
      category: 'Testing',
      name: 'Ruby Testing with RSpec',
      issuer: 'LinkedIn Learning',
      date: 'August 2024',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/e30b66061cc2080040e0df0c0e173d00a2203112628954ed1355fab6fcc85956',
      ariaLabel: 'View TypeScript Essential Training certificate',
      badge: {
        type: 'image',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
        width: 50,
        height: 50,
        alt: 'TypeScript',
      },
      category: 'Languages',
      name: 'TypeScript Essential Training',
      issuer: 'LinkedIn Learning',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/0bf6f582259007a4e436be7004b0f7ed3e8bf9972b6a7dbac68ea2867493aacf',
      ariaLabel: 'View MySQL Installation and Configuration certificate',
      badge: {
        type: 'image',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
        width: 50,
        height: 50,
        alt: 'MySQL',
      },
      category: 'Databases',
      name: 'MySQL Installation & Configuration',
      issuer: 'LinkedIn Learning',
      date: 'March 2024',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/3b36f2ca76a1876379837a9403195e104dd354781a13989cbfcc452188e85a8e',
      ariaLabel: 'View Learning Git and GitHub certificate',
      badge: {
        type: 'image',
        src: 'https://skillicons.dev/icons?i=github',
        width: 50,
        height: 50,
        alt: 'Git & GitHub',
      },
      category: 'Tools',
      name: 'Learning Git and GitHub',
      issuer: 'LinkedIn Learning',
    },
    {
      href: 'https://www.coursera.org/account/accomplishments/verify/BLQ2MA03WL9N',
      ariaLabel: 'View Programming for Everybody Python certificate',
      badge: {
        type: 'image',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        width: 50,
        height: 50,
        alt: 'Python',
      },
      category: 'Python',
      name: 'Programming for Everybody (Python)',
      issuer: 'Coursera &middot; University of Michigan',
      date: 'December 2024',
    },
    {
      href: 'https://www.coursera.org/account/accomplishments/verify/J79EC6EVAUDM',
      ariaLabel: 'View Python Data Structures certificate',
      badge: {
        type: 'image',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        width: 50,
        height: 50,
        alt: 'Python',
      },
      category: 'Python',
      name: 'Python Data Structures',
      issuer: 'Coursera &middot; University of Michigan',
      date: 'May 2025',
    },
    {
      href: 'https://www.linkedin.com/learning/certificates/9e3c21550dc5afe1ada5f58b16174065b0bf2318149047b316d954b800a731b4',
      ariaLabel: 'View Build AI Agents with n8n certificate',
      badge: {
        type: 'svg',
        svg: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" role="img" aria-label="AI network badge"><circle cx="6" cy="12" r="3" stroke="#EA4B71" stroke-width="1.5" fill="rgba(234,75,113,0.1)"/><circle cx="18" cy="8" r="3" stroke="#EA4B71" stroke-width="1.5" fill="rgba(234,75,113,0.1)"/><circle cx="18" cy="16" r="3" stroke="#EA4B71" stroke-width="1.5" fill="rgba(234,75,113,0.1)"/><path d="M8.5 10.5L15.5 8.5M8.5 13.5l7 2" stroke="#EA4B71" stroke-width="1.5"/></svg>',
      },
      category: 'AI &amp; Automation',
      name: 'Build AI Agents with n8n',
      issuer: 'LinkedIn Learning',
    },
  ],

  /* ─── GitHub ─── */
  github: {
    username: 'hammadxcm',
    utcOffset: 5,
  },

  /* ─── LeetCode (optional) ─── */
  leetcode: { username: 'hammadxcm' },

  /* ─── StackOverflow (optional) ─── */
  stackoverflow: { userId: 6485663 },

  /* ─── HackerRank (optional) ─── */
  hackerrank: { username: 'hammadxcm' },

  /* ─── Testimonials (from LinkedIn recommendations) ─── */
  testimonials: [
    {
      quote:
        'Hammad has made a huge impact at Sendoso during his almost 3 years working here. Hammad played a big part in the recent June launch which was an important launch for our customers. Keep up the great work Hammad!',
      author: 'Kris Rudeegraap',
      role: 'Co-CEO',
      company: 'Sendoso',
      avatar: '/avatars/kris-rudeegraap.jpg',
    },
    {
      quote:
        'Hammad is an amazing engineer! He played a very important roll in the rollout of a new redesign and helped lead the efforts. Hammad is a great communicator and has helped multiple engineering teams be more successful, especially our integrations team. I strongly recommend Hammad!',
      author: 'Kris Rudeegraap',
      role: 'Co-CEO',
      company: 'Sendoso',
      avatar: '/avatars/kris-rudeegraap.jpg',
    },
    {
      quote:
        'I have worked with Hammad both directly and indirectly for more than a year at this point. He has helped me immensely in solving issues in software development and also serving as a resource to help the team be more successful. There are many things that can be trained, but one thing that cannot be trained is a positive attitude. Hammad has always had a positive attitude and great communications in everything I have worked with him on. I recommend Hammad!',
      author: 'Cody Farmer',
      role: 'VP, Product',
      company: 'Sendoso',
      avatar: '/avatars/cody-farmer.jpg',
    },
    {
      quote:
        'Beyond his technical contributions, Hammad showed qualities that align with future leadership: he took ownership of critical projects, identified areas for improvement proactively, and collaborated effectively across teams. His ability to combine architectural thinking with hands-on execution made him a reliable and impactful member of the team. I recommend him as a Potential Leader in digital technology.',
      author: 'Qaseem Shaikh',
      role: 'Former CTO',
      company: 'Sendoso',
      avatar: '/avatars/qaseem-shaikh.jpg',
    },
    {
      quote:
        'Hammad demonstrated his technical breadth, adaptability, and the ability to deliver features that directly impacted business operations and user experience. He worked on several initiatives that strengthened the Sendoso platform, including role-based permissions, API monitoring dashboards, Salesforce automation, and integrations with HubSpot, Salesloft, Marketo, and Engagio. I believe Hammad has the capability and potential to become a leader and make valuable contributions in the technology ecosystem.',
      author: 'Nawab Iqbal',
      role: 'Former Engineering Manager',
      company: 'Sendoso',
      avatar: '/avatars/nawab-iqbal.jpg',
    },
    {
      quote:
        "Hammad did an amazing work on different projects in the last few months including ChurnZero, HubSpot Chrome Extension and SalesIQ V2. He improved the reliability and performance of the chrome extension by replacing scrapping code with API calls and removed the dependency of data scrapping which can failed anytime by 3rd party changes on their side. We've more accurate data stats on ChurnZero now by removing the duplicate fields. He is self motivated and self organized engineer in the INT team.",
      author: 'Usman Ali',
      role: 'Scrum Master | Agile Project Manager',
      company: 'Sendoso',
      avatar: '/avatars/usman-ali.jpg',
    },
    {
      quote:
        'Hammad is an excellent resource. He is one of our talented and energetic graduates. He worked well during his studies and also good professional in programming languages. I rate him high for his problem-solving ability. I wish him the best of luck for his bright future.',
      author: 'Muhammad Rashid Mukhtar',
      role: 'Technical Lead, Solution Architect',
      company: 'COMSATS University',
      avatar: '/avatars/rashid-mukhtar.jpg',
    },
    {
      quote:
        "Thanks for helping me with the VAT Legal site. I was very happy with the work Fyniti did. They did everything, from setting up WordPress and making it look like our brand to speeding it up, making it safer, and making it easier for search engines to find. We now have a sleek, modern website that looks great on any screen and really shows what we're all about. They also took care of the technical side of things, like setting up SSL, DNS, and business email. The best things about them were how much they knew, how careful they were, and how much they cared about their customers. I would hire them again.",
      author: 'Majid Mohammed',
      role: 'VAT Consultant',
      company: 'VAT Legal',
      avatar: '/avatars/majid-mohammed.jpg',
    },
    {
      quote:
        'Hammad Habib Khan was a great person to work with. Proactive, energetic and totally organized. Brilliant Software Engineer. Loyal, insightful and independent. He had vision to see the benefits and the passion to turn that into measurable results for Engin Technologies.',
      author: 'Sajid Ali',
      role: 'Integration Manager & Principal Software Engineer',
      company: 'Engin Technologies',
      avatar: '/avatars/sajid-ali.jpg',
    },
    {
      quote:
        'Mr. Hammad Habib Khan made outstanding contributions to the Machinery Manager project. He demonstrated expertise in database optimization using Sphinx Search and Arel SQL, advanced query development, email functionality enhancements, content access and security, and UI/UX improvements. We recognize Hammad as a potential leader in technology.',
      author: 'MachineTools',
      role: 'Company Endorsement',
      company: 'MachineTools',
      avatar: '/assets/machinetools-icon.jpg',
    },
    {
      quote:
        'Hammad made significant contributions to the advancement of our SaaS platform while working collaboratively across multiple teams. He developed role-based permissions, automated Salesforce-integrated processes, and enhanced system monitoring. His proven ability to deliver impactful, globally relevant solutions makes him an outstanding professional who will continue to contribute meaningfully to the technology sector.',
      author: 'Sendoso',
      role: 'Company Endorsement',
      company: 'Sendoso',
      avatar: '/assets/sendoso-icon.jpg',
    },
    {
      quote:
        'Hammad consistently demonstrated exceptional leadership and technical expertise. He played a key role in leading high-impact projects, modernizing legacy systems, and driving innovation across both backend (Rails) and frontend (React/Next.js) stacks. His contributions significantly enhanced our product scalability, performance, and customer experience. We confidently endorse Hammad as an outstanding professional whose expertise and leadership have had a lasting positive impact.',
      author: 'TechXmation',
      role: 'Company Endorsement',
      company: 'TechXmation',
      avatar: '/assets/techxmation-logo.jpeg',
    },
    {
      quote:
        'During his tenure, Hammad made significant contributions that enhanced the functionality, efficiency, and reliability of our systems. His key contributions include role-based access enhancements, API monitoring and analytics, customer retention insights, process automation, and cross-platform integration. We confidently endorse him as a highly skilled professional whose work has had a lasting positive impact.',
      author: 'PikesSoft',
      role: 'Company Endorsement',
      company: 'PikesSoft',
      avatar: '/assets/pikesoft-icon.jpg',
    },
  ],

  /* ─── Guestbook (Giscus + Stats API) ─── */
  guestbook: {
    giscus: {
      repo: 'hammadxcm/hammadxcm',
      repoId: 'R_kgDOJH-NdA',
      category: 'General',
      categoryId: 'DIC_kwDOJH-NdM4C3jth',
    },
    statsApi: 'https://portfolio-stats.hammadkhanxcm.workers.dev',
  },

  /* ─── Chat (Gemini via Cloudflare Worker) ─── */
  chat: {
    enabled: true,
    apiUrl: 'https://portfolio-chat.hammadkhanxcm.workers.dev',
  },

  /* ─── Spotify ─── */
  spotify: {
    enabled: true,
  },

  /* ─── Contributions ─── */
  contributions: {
    enabled: true,
    excludeOrgs: [],
    minStars: 0,
    maxItems: 50,
  },

  /* ─── Socials (urls auto-generated from platform configs above; explicit url overrides) ─── */
  socials: [
    { platform: 'github', label: 'GitHub' },
    { platform: 'linkedin', url: 'https://linkedin.com/in/hammadxcm', label: 'LinkedIn' },
    { platform: 'twitter', url: 'https://twitter.com/hammadkhanxcm', label: 'Twitter' },
    { platform: 'stackoverflow', label: 'Stack Overflow' },
    { platform: 'leetcode', label: 'LeetCode' },
    { platform: 'hackerrank', label: 'HackerRank' },
  ],

  /* ─── Sections (nav order) ─── */
  sections: [
    { id: 'about', label: 'About' },
    { id: 'tech', label: 'Skills' },
    { id: 'journey', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contributions', label: 'Contributions' },
    { id: 'certs', label: 'Certifications' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'guestbook', label: 'Guestbook' },
  ],

  /* ─── Boot Sequence ─── */
  boot: {
    welcomeName: 'HAMMAD',
  },
};

export default config;
