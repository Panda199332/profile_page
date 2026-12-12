import type { Project, ProjectCategory } from '@/types/portfolio'

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  web: 'Web Development',
  ai: 'AI & Automation',
  data: 'Data & Analytics',
  bots: 'Bots & Systems',
}

export const projectCategoryOptions: Array<{ value: ProjectCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All work' },
  { value: 'web', label: 'Web Development' },
  { value: 'ai', label: 'AI & Automation' },
  { value: 'data', label: 'Data & Analytics' },
  { value: 'bots', label: 'Bots & Systems' },
]

export const demoDisclaimer =
  'Illustrative concept only. This is not client work, a delivered product, or a live service, and it does not include verified results.'

export const projects: Project[] = [
  {
    slug: 'odds-analytics-dashboard',
    title: 'Odds Analytics Dashboard',
    category: 'data',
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
