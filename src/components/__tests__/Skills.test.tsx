import { render, screen } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import homeContent from '../../test/home-preserved-content.json'
import AiExperience from '../AiExperience'
import Skills from '../Skills'

describe('Skills', () => {
  it('승인된 분류와 기술 문구를 순서대로 표시하고 지정한 구간만 강조한다', () => {
    render(<Skills />)

    const expected = homeContent.sections.find((section) => section.id === 'skills')!
    const section = screen.getByRole('heading', { name: 'Skills' }).closest('section')!
    expect(Array.from(section.querySelectorAll('h2, h3, li'), (item) => item.textContent))
      .toEqual(expected.textSegments)
    expect(Array.from(section.querySelectorAll('strong'), (item) => item.textContent))
      .toEqual(expected.emphasis)
  })

  it('이력서는 웹의 Skills와 AI 활용을 간결한 일반 텍스트로 표시한다', () => {
    render(<><Skills /><AiExperience /></>)

    const resumeDocument = new DOMParser().parseFromString(
      readFileSync(resolve(process.cwd(), 'resume.html'), 'utf8'),
      'text/html',
    )
    const groups = Array.from(resumeDocument.querySelectorAll('.skill-group'))
    const webHeadings = screen.getAllByRole('heading', { level: 3 })
    expect(groups.map((group) => group.querySelector('.skill-category')?.textContent))
      .toEqual(webHeadings.map((heading) => heading.textContent))
    expect(resumeDocument.querySelector('.skill-tag, .skill-tags')).toBeNull()

    const sharedTerms = [
      ['Android', 'Kotlin', 'Jetpack Compose', 'Coroutines', '멀티 모듈', 'Play Store'],
      ['Backend', 'Spring Boot', 'REST API', 'MyBatis', '트랜잭션 처리'],
      ['Frontend', 'React', 'TypeScript', 'Vue 3', 'SCSS', '반응형 웹'],
      ['Communication', 'Jira', 'GitHub', '코드 리뷰'],
    ]
    for (const [category, ...terms] of sharedTerms) {
      const webGroup = screen.getByRole('heading', { name: category }).parentElement!
      const resumeGroup = groups.find((group) => group.querySelector('.skill-category')?.textContent === category)!
      for (const term of terms) {
        expect(webGroup).toHaveTextContent(term)
        expect(resumeGroup.querySelector('.skill-values')?.textContent).toContain(term)
      }
    }

    const webExperience = screen.getByRole('heading', { name: 'AI 활용' }).closest('section')!
    const resumeExperience = resumeDocument.getElementById('resume-ai-experience')!
    expect(resumeExperience.querySelectorAll('li')).toHaveLength(4)
    for (const selector of ['li', 'strong']) {
      const firstTwo = (section: Element) => Array.from(section.querySelectorAll(selector), (item) => item.textContent).slice(0, 2)
      expect(firstTwo(resumeExperience)).toEqual(firstTwo(webExperience))
    }
    for (const term of ['실제 코드와 테스트 결과', 'PR과 CI 결과 확인']) {
      expect(webExperience).toHaveTextContent(term)
      expect(resumeExperience.textContent).toContain(term)
    }
  })

  it('조회와 렌더링 역량을 구분하고 측정값에 근거한 개선율을 표시한다', () => {
    render(<Skills />)

    const items = screen.getAllByRole('listitem')
    const technologies = ['Coroutines', 'Room', '첫 프레임']
    const matchedItems = technologies.map((technology) => {
      const matches = items.filter((item) => item.textContent?.includes(technology))
      expect(matches).toHaveLength(1)
      return matches[0]
    })

    expect(new Set(matchedItems).size).toBe(technologies.length)
    const parallelReduction = Math.round((356 - 156) / 356 * 100)
    const localReductionLowerBound = Math.floor((3 - 0.5) / 3 * 100)
    expect(matchedItems[0]).toHaveTextContent(`약 ${parallelReduction}% 단축`)
    expect(matchedItems[1]).toHaveTextContent(`${localReductionLowerBound}% 이상 단축`)
    const renderReduction = ((255.74 - 166.78) / 255.74 * 100).toFixed(1)
    expect(matchedItems[2]).toHaveTextContent(`${renderReduction}% 단축`)
    const androidSkills = screen.getByRole('heading', { name: 'Android' }).parentElement!
    expect(androidSkills).not.toHaveTextContent(/Mo-Re|Didimdol|POCS|356ms|156ms|3~5초|0\.5초/)
  })
})
