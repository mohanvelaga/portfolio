import { siteConfig, experience } from '../data/config'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>

          {/* Left — copy */}
          <div>
            <div className="section-label">About Me</div>
            <h2 className={`section-title ${styles.heading}`}>
              The developer<br />
              <span>behind the code</span>
            </h2>
            <p className={styles.para}>
              React developer with 3+ years building SaaS platforms and mobile apps.
              I focus on performance, clean architecture, and delivering production-ready
              features in remote teams.
            </p>
            <p className={styles.para}>
              I care about writing code that scales — and I take full ownership of
              features from the first commit to production. Remote-first,
              async-comfortable, and immediately available.
            </p>
            <div className={styles.tags}>
              {['Immediate Joiner', 'Remote-First', 'NIT Warangal', 'Hyderabad, India'].map(t => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right — card */}
          <div className={styles.card}>
            <div className={styles.avatar}>MV</div>
            <div className={styles.name}>{siteConfig.name}</div>
            <div className={styles.role}>React / React Native Developer</div>

            {experience.map(exp => (
              <div key={exp.company} className={styles.expItem}>
                <div className={styles.expCompany}>{exp.company}</div>
                <div className={styles.expRole}>
                  {exp.role} · {exp.period} · {exp.type}
                </div>
                <ul className={styles.expPoints}>
                  {exp.points.map(p => <li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}

            <div className={styles.expItem}>
              <div className={styles.expCompany}>Education</div>
              <div className={styles.expRole}>B.Tech Chemical Engineering</div>
              <ul className={styles.expPoints}>
                <li>National Institute of Technology, Warangal</li>
                <li>Graduated 2022</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
