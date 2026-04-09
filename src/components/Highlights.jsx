import styles from './Highlights.module.css'
import { FiZap, FiLayers, FiSmartphone, FiGlobe } from "react-icons/fi"

export const highlights = [
  {
    icon: <FiZap />,
    title: "Production-Ready Apps",
    sub: "Shipped & used by real users daily",
  },
  {
    icon: <FiLayers />,
    title: "SaaS Architecture",
    sub: "Multi-user, RBAC, data isolation",
  },
  {
    icon: <FiSmartphone />,
    title: "Cross-Platform Mobile",
    sub: "React Native iOS & Android",
  },
  {
    icon: <FiGlobe />,
    title: "Remote-First",
    sub: "Async, distributed collaboration",
  },
]
export default function Highlights() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {highlights.map(h => (
          <div key={h.title} className={styles.item}>
            <div className={styles.icon}>{h.icon}</div>
            <div>
              <div className={styles.title}>{h.title}</div>
              <div className={styles.sub}>{h.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
