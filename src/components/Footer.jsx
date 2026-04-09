import { siteConfig } from '../data/config'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Built by <span>{siteConfig.name}</span> · React Developer · Open to remote roles globally
      </p>
    </footer>
  )
}
