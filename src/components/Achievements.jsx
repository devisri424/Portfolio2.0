import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import { useReveal } from '../hooks/useReveal';
import './Achievements.css';

const EASE = [0.16, 1, 0.3, 1];

function Row({ a, i }) {
  const [ref, inView] = useReveal(0.25);
  return (
    <motion.div
      ref={ref}
      className="achievement-row"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
    >
      <span className="achievement-row__index section-index">{a.index}</span>
      <div>
        <span className="achievement-row__type">{a.type}</span>
        <h3 className="achievement-row__name">{a.name}</h3>
        <div className="achievement-row__meta">
          <span>{a.date}</span>
          <span>{a.result}</span>
          {a.link && (
            <a className="achievement-row__link" href={a.link} target="_blank" rel="noopener noreferrer">
              View on LinkedIn ↗
            </a>
          )}
        </div>
      </div>
      <div className="achievement-row__photo">
        {a.image ? <img src={a.image} alt={a.name} /> : '[ Photo ]'}
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const [headRef, headInView] = useReveal(0.4);

  return (
    <section className="achievements" id="achievements">
      <div className="achievements__inner">
        <motion.div
          ref={headRef}
          className="achievements__head"
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="eyebrow">Achievements</span>
          <h2 className="achievements__title">Moments worth pointing to.</h2>
        </motion.div>

        <div>
          {achievements.map((a, i) => (
            <Row a={a} i={i} key={a.name + a.index} />
          ))}
        </div>
      </div>
    </section>
  );
}
