import { motion } from 'framer-motion';
import ProjectBackground from './ProjectBackground';
import { useReveal } from '../hooks/useReveal';

const EASE = [0.16, 1, 0.3, 1];

export default function ProjectCard({ project, i }) {
  const [ref, inView] = useReveal(0.2);

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: EASE, delay: (i % 2) * 0.1 }}
    >
      <div className="project-card__bg">
        <ProjectBackground theme={project.theme} />
      </div>

      <div className="project-card__content">
        <span className="project-card__index section-index">{project.index}</span>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {project.github && (
          <a
            className="project-card__cta"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}
