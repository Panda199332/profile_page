import type { Service } from '@/types/portfolio'

export const services: Service[] = [
  {
    title: 'Full-Stack Web Development',
    description:
      'Responsive, accessible web applications built with modern front-end and back-end tooling.',
    icon: 'code',
    capabilities: [
      'Component-driven interfaces',
      'API integration and data flow',
      'Responsive and accessible layouts',
      'Performance and build hygiene',
    ],
  },
  {
    title: 'AI Integration & Automation',
    description:
      'Practical AI-assisted workflows and integrations designed around clear inputs, guardrails, and reviewable output.',
    icon: 'ai',
    capabilities: [
      'AI-assisted internal tools',
      'Workflow and task automation',
      'Prompt and evaluation structure',
      'Human-in-the-loop review',
    ],
  },
  {
    title: 'Sports Betting Data & Odds Analysis',
    description:
      'Sports betting data research, odds analysis, line-movement review, and monitoring tools. No profit, outcome, or accuracy guarantees.',
    icon: 'chart',
    capabilities: [
      'Odds snapshots and market comparison',
      'Line and price movement analysis',
      'Data normalization and quality checks',
      'Monitoring dashboards and alert concepts',
    ],
  },
  {
    title: 'Custom Bots & Technical Systems',
    description:
      'Purpose-built bots and small systems that automate repetitive work with explicit permissions and clear failure handling.',
    icon: 'bot',
    capabilities: [
      'Chat and community automation',
      'Scheduled tasks and notifications',
      'Permission-aware commands',
      'Logging and error handling',
    ],
  },
]
