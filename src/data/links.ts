import linksJson from './links.json'
import type { LinksConfig, ProjectLink } from '../types'

export const links = linksJson as unknown as LinksConfig

export function projectLinks(id: string): ProjectLink[] {
  const l = links.projects[id]
  const out: ProjectLink[] = []
  if (!l) return out
  if (l.github) out.push({ label: 'Source Code', href: l.github })
  if (l.demo) out.push({ label: 'Live Demo', href: l.demo, primary: true })
  if (l.api) out.push({ label: 'API Documentation', href: l.api })
  if (l.docs) out.push({ label: 'Documentation', href: l.docs })
  return out.sort((a, b) => Number(!!b.primary) - Number(!!a.primary))
}
