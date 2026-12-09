import { useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { plainText, renderRichText } from '../utils/richText'
import { careers, getCareerPeriod, getKoreanDate, getTotalCareer } from './careerUtils'
import styles from './Career.module.css'

function Career() {
  const ref = useScrollReveal<HTMLElement>()
  const [today, setToday] = useState(getKoreanDate)

  useEffect(() => {
    const nextMidnight = Date.parse(`${today}T24:00:00+09:00`)
    const timer = window.setTimeout(() => setToday(getKoreanDate()), nextMidnight - Date.now())
    return () => window.clearTimeout(timer)
  }, [today])

  return (
    <section id="career" className="section reveal" ref={ref}>
      <div>
      <h2 className="section__title" aria-label="Career">Career</h2>
        <p className={styles.totalCareer}>총 경력 {getTotalCareer(careers, today)}</p>
        <div className={styles.list}>
          {careers.map((career) => (
            <article key={career.company} aria-label={career.company} className={styles.card}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.company}>{career.company}</h3>
                  <p className={styles.role}>
                    {career.role}
                    {career.location && ` | ${career.location}`}
                  </p>
                  {career.primaryDuty && <p className={styles.role}>{career.primaryDuty}</p>}
                </div>
                <span className={styles.period}>{getCareerPeriod(career, today)}</span>
              </div>
              <ul className={styles.tasks}>
                {(career.summary ?? career.tasks).map((task) => (
                  <li key={plainText(task)} className={styles.task}>{renderRichText(task, styles.emphasis)}</li>
                ))}
              </ul>
              {career.links && career.links.length > 0 && (
                <div className={styles.links}>
                  {career.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Career
