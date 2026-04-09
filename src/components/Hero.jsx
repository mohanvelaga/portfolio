import { siteConfig, stats } from '../data/config'
import styles from './Hero.module.css'
import { useEffect } from 'react'

export default function Hero() {


useEffect(() => {
  const handleMove = (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 40
    const y = (window.innerHeight / 2 - e.clientY) / 40

    const scene = document.querySelector(`.${styles.scene}`)
    if (scene) {
      scene.style.transform =
        `translateY(-50%) rotateY(${x}deg) rotateX(${y}deg)`
    }
  }

  window.addEventListener("mousemove", handleMove)
  return () => window.removeEventListener("mousemove", handleMove)
}, [])

  return (
    <section className={styles.hero} id="home">
      <div className={styles.scene}>
         <div className={`${styles.card} ${styles.cardMain}`} />
         <div className={`${styles.card} ${styles.cardSmall1}`} />
         <div className={`${styles.card} ${styles.cardSmall2}`} />
      </div>
      <div className={styles.glow1} />
      <div className={styles.glow2} />

      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for remote roles globally
        </div>

        <h1 className={styles.heading}>
          {siteConfig.name.split(' ')[0]}{' '}
          <span className={styles.accentBlue}>{siteConfig.name.split(' ')[1]}</span>
          <br />
          React <span className={styles.accentGreen}>&</span> React Native
          <br />
          Developer
        </h1>

        <p className={styles.sub}>
          <strong>SaaS platforms. Real-time dashboards. Cross-platform mobile apps.</strong>
          <br />
          3+ years building production-grade applications used by real users — with zero critical failures.
        </p>

        <div className={styles.actions}>
          <a href="#projects" className="btn-primary">
            <ArrowIcon /> View Projects
          </a>
          <a href="#contact" className="btn-outline">Contact Me</a>
          <a href="/Mohan_Velaga_React_Developer_Remote.pdf" className="btn-outline" target="_blank" rel="noreferrer">
            <DownloadIcon /> Resume
          </a>
        </div>

        <div className={styles.stats}>
          {stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 004.561 21h14.878a2 2 0 001.94-1.515L22 17" />
    </svg>
  )
}
