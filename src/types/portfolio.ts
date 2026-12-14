export type ProjectType = 'real' | 'demo'

export type ProjectCategory = 'web' | 'ai' | 'sports' | 'bots'

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  slug: string
  title: string
  categories: ProjectCategory[]
  type: ProjectType
  summary: string
  impact: string
  problem: string
  solution: string
  features: string[]
  techStack: string[]
  role: string
  links: ProjectLink[]
  coverImage: string
  coverAlt: string
  disclaimer?: string
}

export type ServiceIcon = 'code' | 'ai' | 'chart' | 'bot'

export interface Service {
  title: string
  description: string
  icon: ServiceIcon
  capabilities: string[]
  outcomes: string[]
  href?: string
}

export type SkillIcon = 'ai' | 'sports' | 'backend' | 'web'

export interface SkillCategory {
  title: string
  icon: SkillIcon
  skills: string[]
}

export interface TechnologyGroup {
  label: string
  items: string[]
}

export type SocialIcon = 'github' | 'linkedin' | 'website'

export interface SocialLink {
  label: string
  url: string
  icon?: SocialIcon
}

export interface Profile {
  name: string
  role: string
  positioning: string
  summary: string[]
  email: string | null
  location: string | null
  availability: string | null
  languages: string[]
  experience: string | null
  education: string | null
  avatarUrl: string | null
  cvUrl: string | null
  socials: SocialLink[]
}
