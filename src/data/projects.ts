import type { Project, ProjectCategory } from '@/types/portfolio'

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  web: 'Web Development',
  ai: 'AI & Automation',
  sports: 'Sports Betting',
  bots: 'Bots & Systems',
}

export const projectCategoryOptions: Array<{ value: ProjectCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All work' },
  { value: 'sports', label: 'Sports Betting' },
]

export const projects: Project[] = [
  {
    slug: 'live-surebet-scanner',
    title: 'Live Surebet Scanner',
    category: 'sports',
    type: 'real',
    summary:
      'A Python scanner that collects live odds from Goldbet and Pinnacle, matches the same events across both books, and evaluates markets for configurable surebet opportunities.',
    impact:
      'Normalizes and matches live quotes from two books, then evaluates them against explicit market rules.',
    problem:
      'Live odds from different bookmakers use different event names, market formats, and refresh rates, which makes manual cross-book comparison slow and error-prone.',
    solution:
      'Collects live quotes, normalizes them into a shared model, matches events with persistent aliases, evaluates markets through a rules engine, and surfaces results in logs and an optional local web UI.',
    features: [
      'Goldbet live collection with browser/TLS-style flows',
      'Pinnacle direct client and central hub collector',
      'Cross-book event matching with persistent aliases',
      'Optional LLM-assisted alias resolution',
      'Market rules for allowed markets, leg age, and score tolerance',
      'Console/log output and optional local web UI',
    ],
    techStack: [
      'Python',
      'WebSockets',
      'curl_cffi',
      'pytest',
      'Local web UI',
      'OpenRouter / OpenAI (optional)',
    ],
    role: 'Collection pipeline, matching logic, rules engine, and output tooling.',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/panoskrik/Live_Surebet_Scanner.',
      },
    ],
    coverImage: '/images/live-surebet-scanner.svg',
    coverAlt:
      'Abstract illustration comparing Goldbet and Pinnacle live odds feeding a surebet evaluation engine.',
  },
]
