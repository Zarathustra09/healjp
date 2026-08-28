export interface Screenshot {
  src: string
  title: string
  badge: string
}

export interface Project {
  slug: string
  title: string
  type: string
  summary: string
  tech: string[]
  liveUrl?: string
  screenshots: Screenshot[]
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
