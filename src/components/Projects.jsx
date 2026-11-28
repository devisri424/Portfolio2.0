import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectsSpace from './ProjectsSpace';
import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import './Projects.css';

const EASE = [0.16, 1, 0.3, 1];

export default function Projects() {
  const [headRef, headInView] = useReveal(0.4);

  return (
    <section className="projects" id="projects">
      <ProjectsSpace />

      <motion.div
        ref={headRef}
        className="projects__head"
        initial={{ opacity: 0, y: 24 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <span className="eyebrow" style={{ color: 'var(--pewter)' }}>
          Featured Work
        </span>
        <h2 className="projects__title">
          Projects I've <em>built</em>
        </h2>
      </motion.div>

      <div className="projects__grid">
        {projects.map((project, i) => (
          <ProjectCard project={project} i={i} key={project.index} />
        ))}
      </div>
    </section>
  );
}