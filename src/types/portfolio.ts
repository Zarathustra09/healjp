export interface Project {
  slug: string
  title: string
  summary: string
  description: string
  tech: string[]
  repoUrl?: string
  liveUrl?: string
  year: number
}

export interface Panel {
  id: string
  navLabel: string
  kicker?: string
  kickerLabel?: string
  title: string
  paragraphs: string[]
  media: string
  mobileObjectPosition?: string
}
