import { useState } from 'react'
import { siteConfig } from '../data/config'
import styles from './Contact.module.css'
import { sendContact } from "../api/contactApi"
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '',phone: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    sendContact(form)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '', phone: '' })
  }

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>

          {/* Left */}
          <div>
            <div className="section-label">Let's Work Together</div>
            <h2 className="section-title">Ready to <span>hire?</span></h2>

            <div className={styles.availChip}>
              <span className="pulse-dot" />
              Available for remote roles globally
            </div>

            <p className={styles.desc}>
              Open to full-time remote roles across US, UK, EU, Canada &amp; Australia.
              Immediate start, flexible timezone overlap.
            </p>

            <div className={styles.links}>
              <a href={`mailto:${siteConfig.email}`} className={styles.link}>
                <div className={`${styles.linkIcon} ${styles.iconEmail}`}>✉</div>
                <div>
                  <div className={styles.linkLabel}>Email</div>
                  <div className={styles.linkVal}>{siteConfig.email}</div>
                </div>
              </a>

              <a href={siteConfig.github} target="_blank" rel="noreferrer" className={styles.link}>
                <div className={`${styles.linkIcon} ${styles.iconGithub}`}><GithubIcon /></div>
                <div>
                  <div className={styles.linkLabel}>GitHub</div>
                  <div className={styles.linkVal}>github.com/mohanvelaga</div>
                </div>
              </a>

              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className={styles.link}>
                <div className={`${styles.linkIcon} ${styles.iconLinkedin}`}>in</div>
                <div>
                  <div className={styles.linkLabel}>LinkedIn</div>
                  <div className={styles.linkVal}>Update your LinkedIn URL in data/config.js</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right — form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.group}>
              <label className={styles.label}>Your Name</label>
              <input
                className={styles.input}
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="mohan velaga"
                required
              />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Email</label>
              <input
                className={styles.input}
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="mohan@company.com"
                required
              />
            </div>
             <div className={styles.group}>
              <label className={styles.label}>Phone</label>
              <textarea
                className={styles.input}
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your phone number..."
                required
              />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Message</label>
              <textarea
                className={styles.input}
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Hi Mohan, we'd love to discuss a remote role..."
                required
              />
            </div>
            <button className={styles.btn} type="submit">
              {sent ? '✓ Message Sent!' : 'Send Message'}
              {!sent && (
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              )}
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}
