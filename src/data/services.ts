import type { Service } from '@/types/portfolio'

export const services: Service[] = [
  {
    title: 'AI Engineering',
    description:
      'AI automation and integration, AI agent development, and machine learning — with evaluation, guardrails, and human review where it matters.',
    icon: 'ai',
    href: '#ai',
    capabilities: [
      'AI automation and system integration',
      'AI agent development with tool use and permissions',
      'Machine learning models, evaluation, and calibration',
      'Guardrails, fallback handling, and human review',
    ],
  },
  {
    title: 'Sports Betting Systems',
    description:
      'AI sports prediction and valuebet engines, automated multi-bookmaker betting bots, and live odds data collection systems.',
    icon: 'chart',
    href: '#sports',
    capabilities: [
      'AI sports prediction and probability analysis',
      'Valuebet detection and ROI optimization',
      'Automated bet execution across multiple bookmakers',
      'Live odds collection, streaming, and historical storage',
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
