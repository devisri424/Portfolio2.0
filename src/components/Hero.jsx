// import { motion, useScroll, useTransform } from 'framer-motion';
// import { profile, social } from '../data/profile';
// import Starfield from './Starfield';
// import './Hero.css';

// const EASE = [0.16, 1, 0.3, 1];

// const container = {
//   hidden: {},
//   show: {
//     transition: { staggerChildren: 0.08, delayChildren: 0.05 },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 20 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
// };

// export default function Hero({ ready }) {
//   const { scrollY } = useScroll();
//   const fade = useTransform(scrollY, [0, 550], [1, 0]);
//   const lift = useTransform(scrollY, [0, 550], [0, -70]);
//   const shrink = useTransform(scrollY, [0, 550], [1, 0.96]);

//   return (
//     <section className="hero" id="top">
//       <Starfield />

//       <motion.div
//         className="hero__inner"
//         style={{ opacity: fade, y: lift, scale: shrink }}
//         variants={container}
//         initial="hidden"
//         animate={ready ? 'show' : 'hidden'}
//       >
//         <div className="hero__text">
//           <motion.span className="eyebrow hero__eyebrow" variants={item}>
//             Who I am / What I do
//           </motion.span>

//           <motion.h1 className="hero__name" variants={item}>
//             {profile.name}
//             <br />
//             <em>{profile.role}</em>
//           </motion.h1>

//           <motion.p className="hero__intro" variants={item}>
//             {profile.intro}
//           </motion.p>

//           <motion.div className="hero__actions" variants={item}>
//             <button
//               type="button"
//               className="hero__btn hero__btn--primary"
//               onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
//             >
//               Contact Me
//             </button>
//             <a className="hero__btn" href={social.resume} target="_blank" rel="noopener noreferrer">
//               Resume
//             </a>
//             <a className="hero__btn" href={social.github} target="_blank" rel="noopener noreferrer">
//               GitHub
//             </a>
//           </motion.div>
//         </div>

//         <motion.div className="hero__portrait" variants={item}>
//           <div className="hero__portrait-photo">
//             {profile.photo ? (
//               <img src={profile.photo} alt={profile.name} />
//             ) : (
//               <span className="hero__portrait-placeholder">[ Profile Photo ]</span>
//             )}
//           </div>
//         </motion.div>
//       </motion.div>

//       <div className="hero__scroll-cue">
//         <span className="hero__scroll-line" />
//         Scroll
//       </div>
//     </section>
//   );
// }

import { motion, useScroll, useTransform } from 'framer-motion';
import { profile, social } from '../data/profile';
import Starfield from './Starfield';
import './Hero.css';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

export default function Hero({ ready, onNavigate }) {
  const { scrollY } = useScroll();

  const fade = useTransform(
    scrollY,
    [0, 550],
    [1, 0]
  );

  const lift = useTransform(
    scrollY,
    [0, 550],
    [0, -70]
  );

  const shrink = useTransform(
    scrollY,
    [0, 550],
    [1, 0.96]
  );

  return (
    <section className="hero" id="top">
      <Starfield />

      <motion.div
        className="hero__inner"
        style={{
          opacity: fade,
          y: lift,
          scale: shrink,
        }}
        variants={container}
        initial="hidden"
        animate={ready ? 'show' : 'hidden'}
      >
        <div className="hero__text">
          <motion.span
            className="eyebrow hero__eyebrow"
            variants={item}
          >
            Who I am / What I do
          </motion.span>

          <motion.h1
            className="hero__name"
            variants={item}
          >
            {profile.name}
            <br />
            <em>{profile.role}</em>
          </motion.h1>

          <motion.p
            className="hero__intro"
            variants={item}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero__actions"
            variants={item}
          >
            {/* Contact Me - Skip Torn Reveal */}
            <button
              type="button"
              className="hero__btn hero__btn--primary"
              onClick={() => onNavigate('contact')}
            >
              Contact Me
            </button>

            <a
              className="hero__btn"
              href={social.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>

            <a
              className="hero__btn"
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__portrait"
          variants={item}
        >
          <div className="hero__portrait-photo">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
              />
            ) : (
              <span className="hero__portrait-placeholder">
                [ Profile Photo ]
              </span>
            )}
          </div>
        </motion.div>
      </motion.div>

      <div className="hero__scroll-cue">
        <span className="hero__scroll-line" />
        Scroll
      </div>
    </section>
  );
}
