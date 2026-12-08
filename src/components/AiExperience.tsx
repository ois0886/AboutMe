import { useScrollReveal } from '../hooks/useScrollReveal'
import { plainText, renderRichText, rich, strong } from '../utils/richText'
import styles from './Skills.module.css'

const experience = [
  rich('작업별 범위와 완료 기준을 정하고, ', strong('공통 지침에서 해당 작업에 필요한 코딩 규칙과 아키텍처 문서만 참조'), '하도록 구성'),
  rich('구현, 테스트 작성, 기술 문서 정리 중 ', strong('서로 의존하지 않는 작업에 에이전트 병렬 실행을 적용'), '하고 결과를 완료 기준과 대조'),
  rich('AI로 설계 결정, 변경 사항과 실행 절차를 문서화하고, ', strong('실제 코드와 테스트 결과를 대조'), '해 설명과 예제를 검증'),
  rich('예약 작업으로 ', strong('PR과 CI 결과 확인을 자동화'), '하고 확인 결과에 따라 남은 구현과 테스트를 이어가도록 구성'),
  rich('AI 코드 리뷰에서 발견한 문제를 실제 코드와 대조해 수정하고, ', strong('관련 테스트를 다시 실행'), '해 변경 사항 검증'),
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
