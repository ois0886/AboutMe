import { useScrollReveal } from '../hooks/useScrollReveal'
import { plainText, renderRichText, rich, strong } from '../utils/richText'
import styles from './Skills.module.css'

const experience = [
  rich(strong('작업 범위와 완료 기준을 정의'), '하고, 코딩 규칙, 디자인 패턴, 아키텍처를 주제별 문서로 분리해 공통 지침에서 필요한 문서를 참조하도록 구성'),
  rich(strong('서로 의존하지 않는 구현, 테스트, 기술 문서 작업을 에이전트에 병렬 분담'), '하고, 완료 기준과 실제 코드 및 테스트 결과를 대조해 검증'),
  rich(strong('PR과 CI 결과 확인을 예약 작업으로 자동화'), '하고, AI 리뷰 지적을 실제 코드에서 확인해 수정한 뒤 관련 테스트 재실행'),
]

function AiExperience() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section id="ai-experience" className="section reveal" ref={ref}>
      <h2 className="section__title">AI 활용</h2>
      <ul className={styles.list}>
        {experience.map((item) => (
          <li key={plainText(item)} className={styles.item}>
            {renderRichText(item)}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AiExperience
