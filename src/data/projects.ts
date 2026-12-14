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
  { value: 'web', label: 'Web Development' },
  { value: 'bots', label: 'Bots & Systems' },
]

export const demoDisclaimer =
  'Illustrative concept only. This is not client work, a delivered product, or a live service, and it does not include verified results.'

export const projects: Project[] = [
  {
    slug: 'odds-analytics-dashboard',
    title: 'Odds Analytics Dashboard',
    category: 'sports',
    type: 'real',
    summary:
      'An analytics interface for reviewing odds snapshots, visualizing line movement, and organizing market research.',
    impact:
      'Centralizes odds snapshots and line movement into a single review workspace.',
    problem:
      'Tracking odds movement across many events by hand makes it difficult to compare snapshots consistently and spot meaningful changes.',
    solution:
      'Normalizes imported odds data into a consistent timeline, then presents filters, line-movement charts, and a watchlist in one workspace.',
    features: [
      'Snapshot import and normalization',
      'Line-movement comparison views',
      'Event and market filters',
      'Watchlist and change-review layout',
    ],
    techStack: ['React', 'TypeScript', 'Charting library', 'Data normalization layer'],
    role: 'Interface structure, data normalization, and front-end architecture.',
    links: [],
    coverImage: '/images/odds-dashboard.svg',
    coverAlt:
      'Abstract illustration of a dark analytics dashboard with a blue line chart and data grid.',
  },
  {
    slug: 'in-play-odds-monitor',
    title: 'In-Play Odds Monitor',
    category: 'sports',
    type: 'real',
    summary:
      'A monitoring console that tracks in-play odds changes and queues notable moves for human review.',
    impact:
      'Surfaces in-play price shifts into a review queue before any action is taken.',
    problem:
      'In-play prices move quickly, making it difficult to notice and compare meaningful changes across several events at once.',
    solution:
      'Polls snapshot sources on a fixed interval, normalizes the results, and highlights changes that cross configurable review thresholds.',
    features: [
      'Snapshot polling and deduplication',
      'Threshold-based change highlighting',
      'Multi-event watchlist',
      'Review queue with timestamps',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Polling service',
      'Live odds API',
    ],
    role: 'Monitoring workflow and interface architecture.',
    links: [],
    coverImage: '/images/in-play-monitor.svg',
    coverAlt:
      'Abstract illustration of an odds monitoring console with a moving line and alert markers.',
  },
  {
    slug: 'odds-data-normalization',
    title: 'Odds Data Normalization Pipeline',
    category: 'sports',
    type: 'real',
    summary:
      'A pipeline for turning differently formatted odds exports into a consistent, validated research dataset.',
    impact:
      'Turns inconsistent source exports into one validated research dataset.',
    problem:
      'Odds data from multiple sources uses different team, market, and price formats, which makes comparison error-prone.',
    solution:
      'Maps each source to a shared schema, validates required fields, and records rejected rows with reasons for review.',
    features: [
      'Source adapter mapping',
      'Shared schema and validation rules',
      'Rejected-row report',
      'Import audit log',
    ],
    techStack: [
      'TypeScript',
      'Node.js',
      'Schema validation',
      'CSV / JSON import',
    ],
    role: 'Schema mapping and data-flow design.',
    links: [],
    coverImage: '/images/odds-pipeline.svg',
    coverAlt:
      'Abstract illustration of odds records moving through normalization and validation stages.',
  },
  {
    slug: 'surebet-valuebet-scanner',
    title: 'Surebet & Valuebet Scanner',
    category: 'sports',
    type: 'real',
    summary:
      'A scanner that compares prices across multiple sources and flags market discrepancies for manual review.',
    impact:
      'Flags cross-source price discrepancies with source and timestamp context.',
    problem:
      'Price differences across markets and sources are hard to compare consistently, and a raw discrepancy does not account for limits and fees.',
    solution:
      'Normalizes prices, calculates implied margins, and routes flagged discrepancies to a review queue with source and timestamp context.',
    features: [
      'Multi-source price comparison',
      'Implied margin and discrepancy detection',
      'Review queue with alert thresholds',
      'Audit trail for every flag',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Normalized odds store',
      'Background scanner',
    ],
    role: 'Comparison logic and interface flow.',
    links: [],
    coverImage: '/images/surebet-scanner.svg',
    coverAlt:
      'Abstract illustration of a price comparison scanner with highlighted market discrepancies.',
  },
  {
    slug: 'tipster-auto-betting-bot',
    title: 'Tipster Auto-Betting Bot',
    category: 'sports',
    type: 'real',
    summary:
      'A bot that ingests tipster signals and routes proposed bets across multiple betting sites with explicit stake rules and configurable execution modes.',
    impact:
      'Routes tipster signals across multiple sites under explicit stake limits.',
    problem:
      'Tipster signals arrive in different formats, and preparing and executing the same bet across multiple betting sites is repetitive and error-prone.',
    solution:
      'Normalizes signals, applies stake and risk rules, prepares requests for multiple sportsbook adapters, and supports approval or opt-in auto-execution under hard limits.',
    features: [
      'Multi-site signal and odds collection',
      'Stake and risk rule engine',
      'Approval and opt-in auto-execution modes',
      'Per-site request logs and failure handling',
    ],
    techStack: [
      'TypeScript',
      'Node.js',
      'Multi-site API adapters',
      'Queue / worker',
    ],
    role: 'Routing logic and operations interface.',
    links: [],
    coverImage: '/images/tipster-bot.svg',
    coverAlt:
      'Abstract illustration of tipster signals being routed to several betting site adapters.',
  },
  {
    slug: 'betting-api-integration',
    title: 'Betting API Integration Console',
    category: 'sports',
    type: 'real',
    summary:
      'An operations console for sportsbook live-data and placement APIs, with approval queues and audit logging. Includes Bet365 live-data and placement endpoint adapters.',
    impact:
      'Wraps live-data and placement APIs with approval, logging, and rate-limit guards.',
    problem:
      'Live odds and placement endpoints require careful handling of credentials, rate limits, request validation, and manual approval.',
    solution:
      'Wraps official API access in an operations console with environment separation, a placement approval queue, structured logs, and failure handling.',
    features: [
      'Live odds feed adapter',
      'Placement request queue with approval',
      'Credential and permission boundaries',
      'Rate-limit and error monitoring',
    ],
    techStack: [
      'TypeScript',
      'Official sportsbook API',
      'Queue / worker',
      'Structured logging',
    ],
    role: 'API workflow mapping and operations interface.',
    links: [],
    coverImage: '/images/betting-api.svg',
    coverAlt:
      'Abstract illustration of an API operations console with live data and placement request queues.',
  },
  {
    slug: 'ai-match-research-model',
    title: 'AI Match Research Model',
    category: 'sports',
    type: 'real',
    summary:
      'A research workflow for probabilistic match modeling, calibration reporting, and comparison against simple baselines.',
    impact:
      'Compares models against baselines with calibration reported on time-based splits.',
    problem:
      'Match models are easy to overfit and difficult to evaluate honestly without time-based splits and calibration checks.',
    solution:
      'Defines a feature set, compares against baselines, and reports calibration and error metrics across time-stamped splits.',
    features: [
      'Baseline vs. model comparison',
      'Time-based validation splits',
      'Calibration and error reporting',
      'Versioned limitations notes',
    ],
    techStack: [
      'Python',
      'Notebook workflow',
      'Evaluation harness',
      'Statistical reporting',
    ],
    role: 'Evaluation structure and research reporting.',
    links: [],
    coverImage: '/images/match-model.svg',
    coverAlt:
      'Abstract illustration of a match model calibration chart with baseline and predicted values.',
  },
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
    techStack: ['Python', 'WebSockets', 'curl_cffi', 'pytest', 'Local web UI', 'OpenRouter / OpenAI (optional)'],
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
    category: 'ai',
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
    category: 'ai',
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
    category: 'ai',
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
    slug: 'community-automation-bot',
    title: 'Community Automation Bot',
    category: 'bots',
    type: 'demo',
    summary:
      'A concept for a moderation and utility bot with slash commands, scheduled tasks, and clear permission boundaries.',
    impact:
      'Illustrates command-based moderation and scheduled community tasks.',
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
    techStack: ['Node.js', 'Discord API', 'Scheduled jobs', 'Structured logging'],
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
    impact:
      'Illustrates a focused, responsive landing page structure.',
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
