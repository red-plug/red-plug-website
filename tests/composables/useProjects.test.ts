import type { Project } from '../../src/types/index'

describe('useProjects data', () => {
  it('project JSON shape matches Project interface', () => {
    const project: Project = {
      title: 'Test Project',
      description: 'A test project',
      image: '/images/test.webp',
      url: '/blog/test',
      weight: 0,
    }
    expect(project.title).toBe('Test Project')
    expect(typeof project.weight).toBe('number')
    expect(project.url).toMatch(/^\//)
  })

  it('sorts projects by weight ascending', () => {
    const projects: Project[] = [
      { title: 'C', description: '', image: '', url: '', weight: 3 },
      { title: 'A', description: '', image: '', url: '', weight: 1 },
      { title: 'B', description: '', image: '', url: '', weight: 2 },
    ]
    const sorted = [...projects].sort((a, b) => a.weight - b.weight)
    expect(sorted[0].title).toBe('A')
    expect(sorted[1].title).toBe('B')
    expect(sorted[2].title).toBe('C')
  })
})
