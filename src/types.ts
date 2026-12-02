export type ProjectStatus = 'Completed' | 'In Progress' | 'Documentation Available' | 'Demo Available'

export interface ProjectLinkSet {
  github: string | null
  demo: string | null
  api: string | null
  docs: string | null
}

export interface LinksConfig {
  profiles: { email: string; linkedin: string; github: string | null }
  verification: { nexvia: string }
  projects: Record<string, ProjectLinkSet>
}

export interface ProjectLink {
  label: string
  href: string
  /** The main call to action on the card (the live demo). */
  primary?: boolean
}

export interface FlowStep {
  label: string
  detail?: string
  /** Rendered with a dashed outline and a "Planned" tag. */
  planned?: boolean
}

export interface Project {
  id: string
  name: string
  summary: string
  question: string
  status: ProjectStatus
  /** Short honesty note shown on the card (data origin, hosting, scope). */
  note: string
  /** Optional second status pill, e.g. "Power BI Project". */
  label?: string
  /** Shown under the buttons, only when the project has a live demo. */
  demoNote?: string
  tags: string[]
  highlightsTitle: string
  highlights: string[]
  featured: boolean
  links: ProjectLink[]
  caseStudy: {
    flowLabel: string
    flow: FlowStep[]
    validation: string[]
    limitations: string[]
  }
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  dateLabel: string
  credentialId?: string
  duration?: string
  activities?: string[]
  verifyUrl?: string
  pdf: string
  thumb: string
  thumbWidth: number
  thumbHeight: number
  alt: string
}
