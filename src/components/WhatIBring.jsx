import { brings } from '../data/config'
import styles from './WhatIBring.module.css'

export default function WhatIBring() {
  return (
    <section id="value">
      <div className="container">
        <div className="section-label">Why Hire Me</div>
        <h2 className="section-title">What I <span>Bring</span></h2>
        <p className="section-desc">Built for remote-first teams that need someone who ships.</p>

        <div className={styles.grid}>
          {brings.map(text => (
            <div key={text} className={styles.item}>
              <div className={styles.check}>✔</div>
              <p className={styles.text}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
