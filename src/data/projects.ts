import type { Project, ProjectCategory } from '@/types/portfolio'

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  web: 'Web Development',
  ai: 'AI & Automation',
  sports: 'Sports Data & Odds',
  bots: 'Bots & Systems',
}

export const projectCategoryOptions: Array<{ value: ProjectCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All work' },
  { value: 'sports', label: 'Sports Data' },
  { value: 'web', label: 'Web Development' },
  { value: 'ai', label: 'AI & Automation' },
  { value: 'bots', label: 'Bots & Systems' },
]

export const demoDisclaimer =
  'Illustrative concept only. This is not client work, a delivered product, or a live service, and it does not include verified results.'

export const projects: Project[] = [
  {
    slug: 'odds-analytics-dashboard',
    title: 'Odds Analytics Dashboard',
    category: 'sports',
    type: 'demo',
    summary:
      'A concept interface for reviewing odds snapshots, visualizing line movement, and organizing market research.',
    problem:
      'Tracking odds movement across many events by hand makes it difficult to compare snapshots consistently and spot meaningful changes.',
    solution:
      'The concept normalizes imported odds data into a consistent timeline, then presents filters, line-movement charts, and a watchlist in one workspace.',
    features: [
      'Snapshot import and normalization concept',
      'Line-movement comparison views',
      'Event and market filters',
      'Watchlist and change-review layout',
    ],
    techStack: ['React', 'TypeScript', 'Charting library (TODO: confirm)', 'Data normalization layer'],
    role: 'Concept design, interface structure, and front-end architecture.',
    links: [],
    coverImage: '/images/odds-dashboard.svg',
    coverAlt:
      'Abstract illustration of a dark analytics dashboard with a blue line chart and data grid.',
    disclaimer: demoDisclaimer,
  },
  {
    slug: 'in-play-odds-monitor',
    title: 'In-Play Odds Monitor',
    category: 'sports',
    type: 'demo',
    summary:
      'A concept monitoring console that tracks in-play odds changes and queues notable moves for human review.',
    problem:
      'In-play prices move quickly, making it difficult to notice and compare meaningful changes across several events at once.',
    solution:
      'The concept polls snapshot sources on a fixed interval, normalizes the results, and highlights changes that cross configurable review thresholds.',
    features: [
      'Snapshot polling and deduplication concept',
      'Threshold-based change highlighting',
      'Multi-event watchlist',
      'Review queue with timestamps',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Polling service (TODO: confirm)',
      'Local data store (TODO: confirm)',
    ],
    role: 'Concept design, monitoring workflow, and interface architecture.',
    links: [],
    coverImage: '/images/in-play-monitor.svg',
    coverAlt:
      'Abstract illustration of an odds monitoring console with a moving line and alert markers.',
    disclaimer: demoDisclaimer,
  },
  {
    slug: 'odds-data-normalization',
    title: 'Odds Data Normalization Pipeline',
    category: 'sports',
    type: 'demo',
    summary:
      'A concept pipeline for turning differently formatted odds exports into a consistent, validated research dataset.',
    problem:
      'Odds data from multiple sources uses different team, market, and price formats, which makes comparison error-prone.',
    solution:
      'The concept maps each source to a shared schema, validates required fields, and records rejected rows with reasons for review.',
    features: [
      'Source adapter mapping concept',
      'Shared schema and validation rules',
      'Rejected-row report',
      'Import audit log',
    ],
    techStack: [
      'TypeScript',
      'Node.js (TODO: confirm)',
      'Schema validation (TODO: confirm)',
      'CSV / JSON import',
    ],
    role: 'Concept design, schema mapping, and data-flow planning.',
    links: [],
    coverImage: '/images/odds-pipeline.svg',
    coverAlt:
      'Abstract illustration of odds records moving through normalization and validation stages.',
    disclaimer: demoDisclaimer,
  },
  {
    slug: 'ai-support-workflow',
    title: 'AI Support Workflow Assistant',
    category: 'ai',
    type: 'demo',
    summary:
      'A concept workspace for an AI-assisted support assistant with source citations and a review-first workflow.',
    problem:
      'Support teams need faster access to internal documentation without losing traceability or sending unverified answers.',
    solution:
      'The concept combines a conversation panel, retrieved source references, and a human review step before any response is used.',
    features: [
      'Conversation and source-citation layout',
      'Prompt template library concept',
      'Confidence and review indicators',
      'Evaluation checklist structure',
    ],
    techStack: ['React', 'TypeScript', 'AI API integration (TODO: confirm)', 'Retrieval workflow (TODO: confirm)'],
    role: 'Concept design, workflow mapping, and interface prototyping.',
    links: [],
    coverImage: '/images/ai-workflow.svg',
    coverAlt:
      'Abstract illustration of connected nodes representing an AI-assisted workflow.',
    disclaimer: demoDisclaimer,
  },
  {
    slug: 'community-automation-bot',
    title: 'Community Automation Bot',
    category: 'bots',
    type: 'demo',
    summary:
      'A concept for a moderation and utility bot with slash commands, scheduled tasks, and clear permission boundaries.',
    problem:
      'Community tasks such as onboarding, reminders, and moderation queues are repetitive and easy to forget.',
    solution:
      'The concept organizes common tasks into explicit commands and scheduled jobs, with a review queue for actions that need human approval.',
    features: [
      'Slash-command command map',
      'Moderation review queue concept',
      'Scheduled announcements',
      'Permission and logging boundaries',
    ],
    techStack: ['Node.js', 'Discord API (TODO: confirm)', 'Scheduled jobs', 'Structured logging'],
    role: 'Concept design, command structure, and automation planning.',
    links: [],
    coverImage: '/images/community-bot.svg',
    coverAlt:
      'Abstract illustration of chat command blocks connected by a vertical workflow line.',
    disclaimer: demoDisclaimer,
  },
  {
    slug: 'saas-landing-page',
    title: 'SaaS Product Landing Page',
    category: 'web',
    type: 'demo',
    summary:
      'A responsive landing page concept focused on clear product messaging, accessible components, and a calm visual hierarchy.',
    problem:
      'Product landing pages often bury the core value, overload the first screen, or break down on smaller viewports.',
    solution:
      'The concept uses a focused hero, modular feature sections, and a restrained dark design system that scales from mobile to desktop.',
    features: [
      'Responsive hero and feature sections',
      'Reusable button and card components',
      'Keyboard-accessible navigation',
      'Clear contact call-to-action layout',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive layout system'],
    role: 'Concept design, component system, and responsive implementation.',
    links: [],
    coverImage: '/images/saas-landing.svg',
    coverAlt:
      'Abstract illustration of a browser window with a dark landing page layout.',
    disclaimer: demoDisclaimer,
  },
]
