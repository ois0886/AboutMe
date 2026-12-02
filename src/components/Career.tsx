import { useScrollReveal } from '../hooks/useScrollReveal'
import { plainText, renderRichText } from '../utils/richText'
import { careers, getTotalCareer } from './careerUtils'
import styles from './Career.module.css'

function Career() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section id="career" className="section reveal" ref={ref}>
      <div>
      <h2 className="section__title" aria-label="Career">Career</h2>
        <p className={styles.totalCareer}>총 경력 {getTotalCareer()}</p>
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
                <span className={styles.period}>{career.periodLabel}</span>
              </div>
              <div className={styles.workSections}>
                {career.sections.map(({ id, title, items }) => (
                  <div key={id} data-career-section={id}>
                    <h4 className={styles.workTitle}>{title}</h4>
                    <ul className={styles.tasks}>
                      {items.map((task) => (
                        <li key={plainText(task)} className={styles.task}>{renderRichText(task, styles.emphasis)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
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
