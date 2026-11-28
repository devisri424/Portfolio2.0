import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const card = {
  hidden: { opacity: 0, y: 90, scale: 0.84, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: EASE },
  },
};

const list = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } } };
const chip = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function SkillCard({ group, index, reduced }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const v = (variants) => (reduced ? {} : { variants });

  return (
    <motion.article
      className="skill-card"
      {...v(card)}
      whileHover={reduced ? undefined : { y: -4 }}
      onPointerMove={onMove}
    >
      <header className="skill-card__head">
        <span className="skill-card__index">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="skill-card__title">{group.category}</h3>
      </header>

      <motion.ul className="skill-card__items" {...v(list)}>
        {group.items.map((skill) => (
          <motion.li key={skill} {...v(chip)}>
            {skill}
          </motion.li>
        ))}
      </motion.ul>
    </motion.article>
  );
}