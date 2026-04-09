import { skills } from '../data/skills'
import styles from './Skills.module.css'
import { motion } from 'framer-motion'

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <div className="section-label">Technical Stack</div>
        <h2 className="section-title">
          Skills &amp; <span>Tools</span>
        </h2>
        <p className="section-desc">
          Technologies I use to build scalable, production-ready applications.
        </p>

        <motion.div
          className={styles.grid}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {skills.map((s) => {
            const Icon = s.icon

            return (
              <motion.div
                key={s.label}
                className={styles.card}
                variants={item}
                whileHover={{ scale: 1.05 }}
              >
                <div className={styles.icon}>
                  <Icon size={22} />
                </div>

                <div className={styles.label}>{s.label}</div>

                <div className={styles.tags}>
                  {s.tags.map((t, i) => (
                    <motion.span
                      key={t}
                      className={styles.tag}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

const item = {
  hidden: {
    opacity: 0,
    y: 40
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}