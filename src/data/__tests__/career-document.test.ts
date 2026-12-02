import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { careers } from '../../components/careerUtils'
import { plainText } from '../../utils/richText'

const preserved = JSON.parse(
  readFileSync(resolve(process.cwd(), 'src/test/career-preserved-sections.json'), 'utf8'),
) as {
  header: string[]
  sections: Array<{ title: string; items: string[] }>
}

function readCareerDocument() {
  return new DOMParser().parseFromString(
    readFileSync(resolve(process.cwd(), 'career.html'), 'utf8'),
    'text/html',
  )
}

describe('경력기술서', () => {
  it('확인한 기여와 회사 정보, 기간 및 역할을 반영한다', () => {
    const document = readCareerDocument()
    const header = Array.from(document.querySelectorAll('[data-source-header]'), (item) => item.textContent)
    expect(header).toEqual(preserved.header)
    const { company, role, location, primaryDuty, periodLabel } = careers[0]
    expect(header).toContain([company, ...role.split(' | '), location].join(' / '))
    expect(header).toContain(primaryDuty)
    expect(header).toContain(`재직 기간: ${periodLabel}`)
    const sections = Array.from(document.querySelectorAll('.career-section'))
    const visibleSections = sections.map((section) => ({
      title: section.querySelector('h2')?.textContent,
      items: Array.from(section.querySelectorAll('li'), (item) => item.textContent),
    }))
    expect(visibleSections).toEqual(preserved.sections)
    expect(visibleSections).toEqual(
      careers[0].sections.map(({ title, items }) => ({ title, items: items.map(plainText) })),
    )
  })

  it('업무별 본문은 하나의 목록으로 구성하고 설명 앞에 항목명을 강조한다', () => {
    const document = readCareerDocument()
    expect(document.querySelectorAll('h1')).toHaveLength(1)
    expect(document.querySelectorAll('h2')).toHaveLength(5)
    expect(document.querySelector('h3, h4, h5, h6, li ul, li ol, li p')).toBeNull()
    expect(document.querySelectorAll('.career-section > ul > li')).toHaveLength(12)
    expect(document.querySelectorAll('.career-section > ul > li > strong')).toHaveLength(11)
    expect(document.querySelectorAll('[data-document-page]')).toHaveLength(1)
  })

  it('경력기술서에는 중앙점을 사용하지 않는다', () => {
    expect(readFileSync(resolve(process.cwd(), 'career.html'), 'utf8'))
      .not.toMatch(/[\u00b7\u318d\u2027\u30fb]/u)
  })

  it('추가한 고객사 옵션과 화면 업무를 원문 범위에 맞춰 표시한다', () => {
    const document = readCareerDocument()
    const ls = document.querySelector('[data-career-section="ls-chart"]')!.textContent!
    const alert = document.querySelector('[data-career-section="alert"]')!.textContent!

    for (const fact of ['키패드', '소수점과 음수', 'KRX 정규장만 보기', '수치조회창', '샘플 매뉴얼']) {
      expect(ls).toContain(fact)
    }
    for (const fact of ['기존 셀을 유지', '감시 조건 툴팁', '별도 내역 화면', '드래그 순서 변경']) {
      expect(alert).toContain(fact)
    }
    expect(document.querySelector('[data-career-section="api-docs"]')).toBeNull()
    expect(document.body.textContent).not.toMatch(/Script API 구현|3분할 API 구현|차트 엔진 개발|실시간 수신/)
  })

  it('HTML과 PDF를 최상단에 두고 이전 Word 폴더를 제거한다', () => {
    expect(existsSync(resolve(process.cwd(), 'career.html'))).toBe(true)
    expect(existsSync(resolve(process.cwd(), 'career.pdf'))).toBe(true)
    expect(existsSync(resolve(process.cwd(), 'career-document'))).toBe(false)
  })
})
