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
  { value: 'ai', label: 'AI & Automation' },
]

export const projects: Project[] = [
  {
    slug: 'live-surebet-scanner',
    title: 'Live Surebet Scanner',
    categories: ['sports'],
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
  {
    slug: 'whatsapp-n8n-order-automation',
    title: 'WhatsApp n8n Order Automation',
    categories: ['ai'],
    type: 'real',
    summary:
      'A WhatsApp automation system that turns chat messages into orders using n8n workflows, Node.js, and the WhatsApp Business API, with menu browsing, order parsing, confirmation, and status tracking.',
    impact:
      'Automates the full order lifecycle from a WhatsApp conversation to a stored order record.',
    problem:
      'Handling orders over WhatsApp manually means parsing free-form messages, replying to menu and status questions, and keeping customer records consistent across every conversation.',
    solution:
      'Routes incoming WhatsApp webhook messages through n8n workflows that classify commands, parse item quantities, create customer and order records in SQLite, and send confirmation or tracking replies.',
    features: [
      'WhatsApp Business API webhook integration',
      'n8n workflow routing for menu, order, and status commands',
      'Order parsing from item ID and quantity messages',
      'Customer and order storage in SQLite',
      'Order status tracking and confirmation replies',
    ],
    techStack: ['Node.js', 'n8n', 'WhatsApp Business API', 'SQLite', 'REST API'],
    role: 'Workflow automation design, Node.js services, and WhatsApp API integration.',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/panoskrik/whatsapp_n8n_atuomation',
      },
    ],
    coverImage: '/images/whatsapp-automation.svg',
    coverAlt:
      'Abstract illustration of WhatsApp messages flowing through an n8n workflow into stored orders.',
  },
  {
    slug: 'nba-prediction-betting-system',
    title: 'NBA Prediction Betting System',
    categories: ['sports', 'ai'],
    type: 'real',
    summary:
      'A machine learning system that predicts NBA game winners and totals from team stats and sportsbook odds, with expected value and optional Kelly Criterion stake sizing.',
    impact:
      'Turns team stats and book odds into win probabilities, totals, and expected-value signals.',
    problem:
      'Comparing matchups across a season by hand makes it difficult to build consistent features or see whether a price offers an edge.',
    solution:
      'Collects team stats and odds into SQLite, merges them into matchup features, trains XGBoost and neural network models, and outputs win probabilities, totals, expected value, and optional Kelly sizing through a Flask app.',
    features: [
      'Moneyline and totals predictions with XGBoost and neural nets',
      'Expected value calculation and optional Kelly Criterion sizing',
      'Automated stats and sportsbook odds ingestion',
      'Data pipeline and model training scripts',
      'Flask web app for browsing predictions',
    ],
    techStack: ['Python', 'XGBoost', 'TensorFlow', 'Pandas', 'SQLite', 'Flask'],
    role: 'Model pipeline, data processing, and prediction interface.',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/panoskrik/NBA_prediction_betting_System',
      },
    ],
    coverImage: '/images/nba-prediction.svg',
    coverAlt:
      'Abstract illustration of NBA stats and odds flowing through feature building and models into win probabilities and stake sizing.',
  },
  {
    slug: 'superagent',
    title: 'SuperAgent',
    categories: ['ai'],
    type: 'real',
    summary:
      'An AI browser agent for LLM-driven automation with Playwright/CDP, structured Zod outputs, multi-provider models, MCP tool connections, custom actions, and action-cache replay for deterministic runs.',
    impact:
      'Makes browser agent runs repeatable via cached action replay and model fallback.',
    problem:
      'LLM-driven browser tasks can drift between runs and across model providers, which makes automation hard to reproduce.',
    solution:
      'Combines Playwright/CDP automation with structured Zod outputs, multi-provider models, MCP tool connections, custom actions, and an action cache with XPath replay and LLM fallback.',
    features: [
      'Natural-language page tasks via page.ai()',
      'Multi-page agent sessions',
      'MCP client for external tools',
      'Action cache + XPath replay with LLM fallback',
    ],
    techStack: ['TypeScript', 'Playwright', 'CDP', 'Zod', 'MCP'],
    role: 'AI agent design, workflow, and tooling architecture.',
    links: [
      { label: 'GitHub', url: 'https://github.com/panoskrik/SuperAgent' },
    ],
    coverImage: '/images/superagent.svg',
    coverAlt:
      'Abstract illustration of an AI browser agent moving through a page flow with tool connections and an action cache.',
  },
  {
    slug: 'betgate365',
    title: 'BetGate365',
    categories: ['sports', 'web'],
    type: 'real',
    summary:
      'An independent service that provides a bet365 bet placement API and a live sports data API over HTTP/JSON, removing browser automation from betting workflows.',
    impact:
      'Turns browser-based bet365 automation into a stable HTTP API with server-side sessions and idempotent placement, alongside live sports data access.',
    problem:
      'Browser bots for bet365 depend on a full browser runtime, ChromeDriver updates, fragile UI selectors, QR login challenges, and constant session maintenance.',
    solution:
      'Exposes bet placement and live sports data through one HTTP/JSON contract, with server-side QR authentication, isolated sessions and proxies, idempotency keys, and approval and receipt flows.',
    features: [
      'HTTP/JSON bet365 bet placement API',
      'Live sports data API',
      'Server-side QR authentication',
      'Isolated sessions with per-session proxy',
      'Idempotent placement with retry safety',
      'Approval, receipt, and open/settled bet flows',
    ],
    techStack: [
      'HTTP / JSON API',
      'Server-side sessions',
      'QR authentication',
      'REST',
      'Web platform',
    ],
    role: 'Service platform, API integration, and website development.',
    links: [
      {
        label: 'Website',
        url: 'https://betgate365.com/',
      },
    ],
    coverImage: '/images/betgate365.svg',
    coverAlt:
      'Abstract illustration of BetGate365 exposing bet placement and live sports data through an HTTP API.',
  },
  {
    slug: 'serverbot-manager',
    title: 'ServerBot Manager — Multi-Bookmaker Betting Bot Platform',
    categories: ['sports', 'web'],
    type: 'real',
    summary:
      'An operations platform for creating and running sportsbook bot instances across multiple bookmakers, with per-instance strategies, proxy and Chrome CDP sessions, filters, balances, logs, and settlement management.',
    impact:
      'Standardizes multi-bookmaker bot operations into templates and instances with centralized controls, logs, and analytics.',
    problem:
      'Each bookmaker has different login, session, odds, and bet flows, so running separate scripts fragments configuration, monitoring, and settlement.',
    solution:
      'Separates bot templates from user instances, runs workers with proxy and Chrome CDP sessions, and provides a dashboard for strategy and filter settings, start/stop control, balance checks, live logs, bet history, settlement, and PnL statistics.',
    features: [
      'Multi-bookmaker bot template catalog',
      'Per-user bot instances with strategy configuration',
      'Copybot, valuebot, and tipsterbot modes',
      'Edge, odds, sports, and stake filters',
      'Proxy and Chrome CDP session support',
      'Start, stop, and emergency stop controls',
      'Real-time logs and balance checks',
      'Instance and template performance statistics',
      'Bet history, settlement, and pending settlement views',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'NextAuth',
      'Socket.IO',
      'REST API',
      'Worker runtime',
      'Chrome CDP',
      'Proxy sessions',
    ],
    role: 'Operations dashboard, bot instance management, and stats and settlement UI.',
    links: [
      {
        label: 'Website',
        url: 'https://bet365.ultrasportsbot.com',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/panoskrik',
      },
    ],
    coverImage: '/images/serverbot-manager.png',
    coverAlt:
      'Screenshot of the ServerBot Manager dashboard showing multi-bookmaker bot templates and performance panels.',
  },
]
