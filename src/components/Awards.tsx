import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Awards.module.css'

type AwardItem = {
  title: string
  date: string
  org: string
  id?: string
  image?: string
}

const awards = [
  {
    title: 'SSAFY 자율 프로젝트 우수상',
    date: '2025.11.20',
    org: '삼성전자',
    id: '2025-23-050154',
    image: 'screenshot/자율프로젝트우수상.png',
  },
  {
    title: 'SSAFY 공통 프로젝트 우수상',
    date: '2025.08.18',
    org: '삼성전자',
    id: '2025-23-050065',
    image: 'screenshot/공통프로젝트우수상.png',
  },
]

const certificates: AwardItem[] = [
  {
    title: '한국사능력검정시험 2급',
    date: '2026.12.11',
    org: '국사편찬위원회',
    id: '81-218204',
    image: 'screenshot/korean-history-certificate.png',
  },
  {
    title: 'Claude Code in Action',
    date: '2026.04.23',
    org: 'Anthropic',
    id: 'po6dwyvk5zs7',
    image: 'screenshot/claude in action.png',
  },
  {
    title: 'SQLD',
    date: '2026.03.27',
    org: '한국데이터산업진흥원',
    id: 'SQLD-060003832',
    image: 'screenshot/sqld.png',
  },
  {
    title: '정보처리기사',
    date: '2024.12.11',
    org: '한국산업인력공단',
    id: '24203011265G',
    image: 'screenshot/정보처리기사.png',
  },
  {
    title: 'ADsP',
    date: '2024.11.29',
    org: '한국데이터산업진흥원',
    id: 'ADsP-043007180',
    image: 'screenshot/ADSP.png',
  },
]

function AwardCard({ item, toggleLabel }: { item: AwardItem; toggleLabel: [string, string] }) {
  const [imageOpen, setImageOpen] = useState(false)

  return (
    <div className={styles.card}>
      <div className={styles.cardInner}>
        <div className={styles.left}>
          <h3 className={styles.title}><strong className={styles.emphasis}>{item.title}</strong></h3>
          <p className={styles.org}>{item.org}</p>
        </div>
        <div className={styles.right}>
          <p className={styles.date}>{item.date}</p>
          {item.id && <p className={styles.id}>{item.id}</p>}
        </div>
      </div>
      {item.image && (
        <div className={styles.toggleArea}>
          <button
            className={styles.imageToggle}
            onClick={() => setImageOpen(!imageOpen)}
            aria-expanded={imageOpen}
          >
            {imageOpen ? toggleLabel[1] : toggleLabel[0]}
            <span className={`${styles.arrow} ${imageOpen ? styles.arrowUp : ''}`} />
          </button>
          {imageOpen && (
            <div className={styles.imageWrap}>
              <img src={item.image} alt={item.title} className={styles.image} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Awards() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section id="awards" className="section reveal" ref={ref}>
      <h2 className="section__title" aria-label="Awards & Certificates">Awards & Certificates</h2>

      <h3 className={styles.groupTitle}>Awards</h3>
      <div className={styles.list}>
        {awards.map((award) => (
          <AwardCard key={award.id} item={award} toggleLabel={['수상증보기', '수상증접기']} />
        ))}
      </div>

      <h3 className={`${styles.groupTitle} ${styles.groupTitleMargin}`}>Certificates</h3>
      <div className={styles.list}>
        {certificates.map((cert) => (
          <AwardCard key={cert.title} item={cert} toggleLabel={['자격증보기', '자격증접기']} />
        ))}
      </div>

      <h3 className={`${styles.groupTitle} ${styles.groupTitleMargin}`}>Language test</h3>
    </section>
  )
}

export default Awards
