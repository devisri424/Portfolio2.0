import { motion } from 'framer-motion';
import { SiCodechef, SiHackerrank, SiLeetcode } from 'react-icons/si';
import AlienSign from './AlienSign';
import ProfileLink from './ProfileLink';
import { codingProfiles } from '../data/codingProfiles';
import { useReveal } from '../hooks/useReveal';
import './CodingProfiles.css';

const EASE = [0.16, 1, 0.3, 1];

const ICONS = {
  leetcode: SiLeetcode,
  hackerrank: SiHackerrank,
  codechef: SiCodechef,
};

export default function CodingProfiles() {
  const [ref, inView] = useReveal(0.2);

  return (
    <section className="coding" id="coding">
      <motion.div
        ref={ref}
        className="coding__inner"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <span className="eyebrow coding__label">Coding profiles</span>

        <div className="coding__row">
          {codingProfiles.map((p) => (
            <AlienSign key={p.id} blinkDelay={p.blinkDelay} floatDelay={p.floatDelay}>
              <ProfileLink profile={p} Icon={ICONS[p.id]} />
            </AlienSign>
          ))}
        </div>
      </motion.div>
    </section>
  );
}