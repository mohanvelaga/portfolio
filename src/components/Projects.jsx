import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-label">Featured Work</div>
        <h2 className="section-title">Projects that <span>ship</span></h2>
        <p className="section-desc">Production-grade applications built for real users — not just demos.</p>

        <div className={styles.grid}>
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
