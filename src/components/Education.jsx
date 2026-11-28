// // import { motion } from 'framer-motion';
// // import { LuBrain, LuCode, LuGraduationCap } from 'react-icons/lu';
// // import FeatherLines from './FeatherLines';
// // import { education } from '../data/education';
// // import { profile } from '../data/profile';
// // import { useReveal } from '../hooks/useReveal';
// // import './Education.css';

// // const EASE = [0.16, 1, 0.3, 1];

// // const ICONS = {
// //   brain: LuBrain,
// //   code: LuCode,
// //   grad: LuGraduationCap,
// // };

// // function AboutCard() {
// //   const [ref, inView] = useReveal(0.3);
// //   return (
// //     <motion.div
// //       ref={ref}
// //       className="about-card"
// //       initial={{ opacity: 0, y: 30 }}
// //       animate={inView ? { opacity: 1, y: 0 } : {}}
// //       transition={{ duration: 0.9, ease: EASE }}
// //     >
// //       {profile.bio.map((para) => (
// //         <p className="about-card__para" key={para}>
// //           {para}
// //         </p>
// //       ))}

// //       <div className="about-card__tags">
// //         {profile.highlights.map((h) => {
// //           const Icon = ICONS[h.icon] || LuCode;
// //           return (
// //             <span className="about-tag" key={h.label}>
// //               <Icon size={16} />
// //               {h.label}
// //             </span>
// //           );
// //         })}
// //       </div>
// //     </motion.div>
// //   );
// // }

// // function TimelineEntry({ entry, i }) {
// //   const [ref, inView] = useReveal(0.3);
// //   return (
// //     <motion.div
// //       ref={ref}
// //       className="timeline__entry"
// //       initial={{ opacity: 0, y: 24 }}
// //       animate={inView ? { opacity: 1, y: 0 } : {}}
// //       transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
// //     >
// //       <span className={`timeline__dot ${entry.current ? 'timeline__dot--current' : ''}`} />
// //       <div className="timeline__card">
// //         <span className="timeline__period">{entry.period}</span>
// //         <h3 className="timeline__degree">{entry.degree}</h3>
// //         <p className="timeline__institution">{entry.institution}</p>
// //         {entry.tags.length > 0 && (
// //           <div className="timeline__tags">
// //             {entry.tags.map((tag) => (
// //               <span key={tag}>{tag}</span>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     </motion.div>
// //   );
// // }

// // export default function Education() {
// //   const [headRef, headInView] = useReveal(0.4);
// //   const [statusRef, statusInView] = useReveal(0.4);

// //   return (
// //     <section className="education" id="about">
// //       <FeatherLines />
// //       <div className="education__inner">
// //         <motion.div
// //           ref={headRef}
// //           className="education__head"
// //           initial={{ opacity: 0, y: 24 }}
// //           animate={headInView ? { opacity: 1, y: 0 } : {}}
// //           transition={{ duration: 0.9, ease: EASE }}
// //         >
// //           <span className="eyebrow">About Me</span>
// //           <h2 className="education__title">
// //             The story <em>behind the code</em>
// //           </h2>
// //         </motion.div>

// //         <div className="education__grid">
// //           <AboutCard />

// //           <div>
// //             <h3 className="timeline__title">Education</h3>
// //             <div className="timeline">
// //               <span className="timeline__spine" />
// //               {education.map((entry, i) => (
// //                 <TimelineEntry entry={entry} i={i} key={entry.degree} />
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         <motion.div
// //           ref={statusRef}
// //           className="education__status"
// //           initial={{ opacity: 0, y: 24 }}
// //           animate={statusInView ? { opacity: 1, y: 0 } : {}}
// //           transition={{ duration: 0.9, ease: EASE }}
// //         >
// //           <span className="education__age">{profile.age} yrs</span>
// //           <p className="education__status-text">{profile.status}</p>
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// import { motion } from 'framer-motion';
// import { LuBrain, LuCode, LuGraduationCap } from 'react-icons/lu';
// import FeatherLines from './FeatherLines';
// import { education } from '../data/education';
// import { profile } from '../data/profile';
// import { useReveal } from '../hooks/useReveal';
// import './Education.css';

// const EASE = [0.16, 1, 0.3, 1];

// const ICONS = {
//   brain: LuBrain,
//   code: LuCode,
//   grad: LuGraduationCap,
// };

// function AboutCard() {
//   const [ref, inView] = useReveal(0.3);
//   return (
//     <motion.div
//       ref={ref}
//       className="about-card"
//       initial={{ opacity: 0, y: 30 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.9, ease: EASE }}
//     >
//       {profile.bio.map((para) => (
//         <p className="about-card__para" key={para}>
//           {para}
//         </p>
//       ))}

//       <div className="about-card__tags">
//         {profile.highlights.map((h) => {
//           const Icon = ICONS[h.icon] || LuCode;
//           return (
//             <span className="about-tag" key={h.label}>
//               <Icon size={16} />
//               {h.label}
//             </span>
//           );
//         })}
//       </div>
//     </motion.div>
//   );
// }

// function TimelineEntry({ entry, i }) {
//   const [ref, inView] = useReveal(0.3);
//   return (
//     <motion.div
//       ref={ref}
//       className="timeline__entry"
//       initial={{ opacity: 0, y: 24 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
//     >
//       <span className={`timeline__dot ${entry.current ? 'timeline__dot--current' : ''}`} />
//       <div className="timeline__card">
//         <span className="timeline__period">{entry.period}</span>
//         <h3 className="timeline__degree">{entry.degree}</h3>
//         <p className="timeline__institution">{entry.institution}</p>
//         {entry.tags.length > 0 && (
//           <div className="timeline__tags">
//             {entry.tags.map((tag) => (
//               <span key={tag}>{tag}</span>
//             ))}
//           </div>
//         )}
//       </div>
//     </motion.div>
//   );
// }

// export default function Education() {
//   const [headRef, headInView] = useReveal(0.4);
//   const [statusRef, statusInView] = useReveal(0.4);

//   return (
//     <section className="education" id="about">
//       <FeatherLines />
//       <div className="education__inner">
//         <motion.div
//           ref={headRef}
//           className="education__head"
//           initial={{ opacity: 0, y: 24 }}
//           animate={headInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.9, ease: EASE }}
//         >
//           <span className="eyebrow">About Me</span>
//           <h2 className="education__title">
//             The story <em>behind the code</em>
//           </h2>
//         </motion.div>

//         <div className="education__grid">
//           <AboutCard />

//           <div>
//             <h3 className="timeline__title">Education</h3>
//             <div className="timeline">
//               <span className="timeline__spine" />
//               {education.map((entry, i) => (
//                 <TimelineEntry entry={entry} i={i} key={entry.degree} />
//               ))}
//             </div>
//           </div>
//         </div>

//         <motion.div
//           ref={statusRef}
//           className="education__status"
//           initial={{ opacity: 0, y: 24 }}
//           animate={statusInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.9, ease: EASE }}
//         >
//           <span className="education__age">{profile.age} yrs</span>
//           <p className="education__status-text">{profile.status}</p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import { motion } from 'framer-motion';
import { LuBrain, LuCode, LuGraduationCap } from 'react-icons/lu';
import FeatherLines from './FeatherLines';
import { education } from '../data/education';
import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import './Education.css';

const EASE = [0.16, 1, 0.3, 1];

const ICONS = {
  brain: LuBrain,
  code: LuCode,
  grad: LuGraduationCap,
};

function AboutCard() {
  const [ref, inView] = useReveal(0.3);
  return (
    <motion.div
      ref={ref}
      className="about-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {profile.bio.map((para) => (
        <p className="about-card__para" key={para}>
          {para}
        </p>
      ))}

      <div className="about-card__tags">
        {profile.highlights.map((h) => {
          const Icon = ICONS[h.icon] || LuCode;
          return (
            <span className="about-tag" key={h.label}>
              <Icon size={16} />
              {h.label}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}

function TimelineEntry({ entry, i }) {
  const [ref, inView] = useReveal(0.3);
  return (
    <motion.div
      ref={ref}
      className="timeline__entry"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
    >
      <span className={`timeline__dot ${entry.current ? 'timeline__dot--current' : ''}`} />
      <div className="timeline__card">
        <span className="timeline__period">{entry.period}</span>
        <h3 className="timeline__degree">{entry.degree}</h3>
        <p className="timeline__institution">{entry.institution}</p>
        {entry.tags.length > 0 && (
          <div className="timeline__tags">
            {entry.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Education() {
  const [headRef, headInView] = useReveal(0.4);

  return (
    <section className="education" id="about">
      <FeatherLines />
      <div className="education__inner">
        <motion.div
          ref={headRef}
          className="education__head"
          initial={{ opacity: 0, y: 24 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className="eyebrow">About Me</span>
          <h2 className="education__title">
            The story <em>behind the code</em>
          </h2>
        </motion.div>

        <div className="education__grid">
          <AboutCard />

          <div>
            <h3 className="timeline__title">Education</h3>
            <div className="timeline">
              <span className="timeline__spine" />
              {education.map((entry, i) => (
                <TimelineEntry entry={entry} i={i} key={entry.degree} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
