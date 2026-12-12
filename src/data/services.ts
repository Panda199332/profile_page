import type { Service } from '@/types/portfolio'

export const services: Service[] = [
  {
    title: 'AI Development',
    description:
      'AI applications, automation workflows, model integration, and evaluation — with human review where it matters.',
    icon: 'ai',
    href: '#ai',
    capabilities: [
      'AI applications, assistants, and internal tools',
      'Workflow automation with human review',
      'Model, retrieval, and tool API integration',
      'Evaluation, guardrails, and fallback handling',
    ],
  },
  {
    title: 'Sports Betting Systems',
    description:
      'Automated scanner and tipster workflows, sportsbook API integrations, odds comparison, and AI match research — with explicit risk boundaries.',
    icon: 'chart',
    href: '#sports',
    capabilities: [
      'Surebet / valuebet scanning across multiple betting sites',
      'Tipster bot workflow automation with approval queues',
      'Live odds and placement API integration (authorized access only)',
      'AI match research, odds comparison, and monitoring',
    ],
  },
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
    title: 'Custom Bots & API Integrations',
    description:
      'Purpose-built bots and integrations that automate repetitive work with explicit permissions and clear failure handling.',
    icon: 'bot',
    capabilities: [
      'Chat and community automation',
      'Third-party API integrations',
      'Scheduled tasks and notifications',
      'Permission-aware commands and logging',
    ],
  },
]
