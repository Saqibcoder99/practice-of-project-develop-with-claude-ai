import { useRef } from 'react'
import { ExternalLink, Github } from 'lucide-react'

const canTilt = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ProjectCard({ project }) {
  const ref = useRef(null)

  const move = (e) => {
    if (!canTilt()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--ry', `${x * 8}deg`)
    ref.current.style.setProperty('--rx', `${-y * 8}deg`)
  }
  const leave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    // The wrapper is animated by GSAP (reveal); the article handles the 3D tilt.
    <div className="project-wrap" data-reveal>
      <article className="project glass" ref={ref} onPointerMove={move} onPointerLeave={leave}>
        <div className="project-media">
          {project.image ? (
            <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" width="800" height="500" />
          ) : (
            <div className="project-placeholder" role="img" aria-label="Screenshot placeholder">
              <span>Add a screenshot</span>
            </div>
          )}
          <div className="project-overlay" aria-hidden="true" />
        </div>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="tags" aria-label="Technologies used">
            {project.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="project-actions">
            {project.liveUrl ? (
              <a className="btn btn-primary btn-sm" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} /> Live demo
              </a>
            ) : (
              <span className="btn btn-ghost btn-sm is-disabled" aria-disabled="true">Live demo soon</span>
            )}
            <a className="btn btn-ghost btn-sm" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </article>
    </div>
  )
}
