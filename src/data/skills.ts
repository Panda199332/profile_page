import type { SkillCategory, TechnologyGroup } from '@/types/portfolio'

export const coreCompetencies: SkillCategory[] = [
  {
    title: 'AI Engineering',
    icon: 'ai',
    skills: [
      'AI automation & integration',
      'AI agent development: tool use, permissions, guardrails',
      'Machine learning, evaluation & calibration',
    ],
  },
  {
    title: 'Sports Betting Systems',
    icon: 'sports',
    skills: [
      'Prediction & valuebet engines',
      'Live odds collection & normalization',
      'Automated multi-bookmaker bots',
      'Monitoring & approval workflows',
    ],
  },
  {
    title: 'Backend & Automation',
    icon: 'backend',
    skills: [
      'API design & multi-site adapters',
      'Data pipelines: collect → normalize → store',
      'Queue / worker patterns',
      'Rate limiting, retries, audit logging',
    ],
  },
  {
    title: 'Full-Stack Delivery',
    icon: 'web',
    skills: [
      'React + TypeScript dashboards & consoles',
      'Clear interfaces and maintainable handoff',
    ],
  },
]

export const technologyGroups: TechnologyGroup[] = [
  {
    label: 'Languages & runtime',
    items: ['Python', 'Node.js', 'TypeScript'],
  },
  {
    label: 'AI & data',
    items: [
      'Machine learning / predictive modeling',
      'Data pipelines',
      'Schema validation',
      'Predictive analytics',
    ],
  },
  {
    label: 'Integration & automation',
    items: [
      'API integration',
      'Live odds & sportsbook APIs',
      'Automation / bots',
      'Queue / worker patterns',
    ],
  },
  {
    label: 'Frontend',
    items: ['React'],
  },
]

export const portfolioStack = ['Vite', 'Tailwind CSS', 'Lucide React']
