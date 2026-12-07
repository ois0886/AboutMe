import { useScrollReveal } from '../hooks/useScrollReveal'
import { plainText, renderRichText, rich, strong } from '../utils/richText'
import styles from './Skills.module.css'

const experience = [
  rich('요구사항을 구현 단위로 나누고, ', strong('작업 범위, 제약과 완료 기준'), '을 문서화해 AI 에이전트가 구현과 검증에 참고하도록 구성'),
  rich(strong('코딩 규칙, 디자인 패턴, 아키텍처와 주의 사항을 주제별 문서로 분리'), '하고, 공통 작업 지침에 문서와 읽는 순서를 연결해 AI 에이전트에 필요한 기준을 제공'),
  rich('기능 구현, 리팩터링, 테스트 작성과 기술 문서 정리 중 ', strong('서로 의존하지 않는 작업을 여러 에이전트에 나누어 병렬 진행'), '한 뒤 결과를 완료 기준과 대조'),
  rich('AI로 설계 결정, 변경 사항과 실행 절차를 문서화하고, ', strong('실제 코드와 테스트 결과를 대조'), '해 설명과 예제를 검증'),
  rich('예약 작업으로 ', strong('PR과 CI 결과 확인을 자동화'), '하고 확인 결과에 따라 남은 구현과 테스트를 이어가도록 구성'),
  rich('AI 코드 리뷰에서 발견한 문제를 실제 코드와 대조해 수정하고, ', strong('관련 테스트를 다시 실행'), '해 변경 사항 검증'),
]

function AiExperience() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section id="ai-experience" className="section reveal" ref={ref}>
      <h2 className="section__title">AI 활용 능력</h2>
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
