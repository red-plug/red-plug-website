export interface Project {
  title: string
  description: string
  image: string
  url: string
  weight: number
}

export interface TeamMember {
  name: string
  lastName: string
  image: string
  role: string
  number?: string
  email: string
  linkedin: string
  github: string
  twitter?: string
  portfolio?: string
  calendly?: string
}
