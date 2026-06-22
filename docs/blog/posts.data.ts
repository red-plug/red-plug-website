import { createContentLoader } from 'vitepress'

interface BlogPost {
  url: string
  frontmatter: {
    title: string
    description: string
    image: string
    tags: string[]
    weight: number
    publishedAt: string
    authorName: string
    authorUrl: string
    authorImage: string
    layout?: string
  }
}

declare const data: BlogPost[]
export { data }

export default createContentLoader('blog/*.md', {
  includeSrc: false,
  render: false,
  transform(raw): BlogPost[] {
    return raw
      .filter((page) => page.url !== '/blog/')
      .sort((a, b) => (b.frontmatter.weight ?? 0) - (a.frontmatter.weight ?? 0))
  },
})
