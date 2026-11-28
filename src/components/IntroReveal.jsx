// // import { useEffect, useState } from 'react';
// // import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
// // import Starfield from './Starfield';
// // import './IntroReveal.css';

// // const EASE = [0.16, 1, 0.3, 1];

// // const AUTO_DISMISS_DELAY = 3200; // ms: how long the intro plays before it clears

// // export default function IntroReveal({ onDone }) {
// //   const [dismissed, setDismissed] = useState(false);
// //   const prefersReducedMotion = useReducedMotion();

// //   useEffect(() => {
// //     if (prefersReducedMotion) {
// //       setDismissed(true);
// //       onDone();
// //       return;
// //     }

// //     const timer = setTimeout(() => setDismissed(true), AUTO_DISMISS_DELAY);
// //     return () => clearTimeout(timer);
// //   }, [prefersReducedMotion, onDone]);

// //   return (
// //     <AnimatePresence onExitComplete={onDone}>
// //       {!dismissed && (
// //         <motion.div
// //           className="intro"
// //           aria-hidden="true"
// //           exit={{ opacity: 0 }}
// //           transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
// //         >
// //           <motion.div
// //             className="intro__frame"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0, transition: { duration: 0.9, ease: EASE } }}
// //             transition={{ duration: 0.6, ease: EASE }}
// //           >
// //             <Starfield stars={90} streaks={40} burst />
// //           </motion.div>
// //         </motion.div>
// //       )}
// //     </AnimatePresence>
// //   );
// // }
// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
// import Starfield from './Starfield';
// import './IntroReveal.css';

// const EASE = [0.16, 1, 0.3, 1];

// const AUTO_DISMISS_DELAY = 2000; // ms: how long the stars play before the intro closes

// export default function IntroReveal({ onDone }) {
//   const [dismissed, setDismissed] = useState(false);
//   const prefersReducedMotion = useReducedMotion();

//   useEffect(() => {
//     if (prefersReducedMotion) {
//       setDismissed(true);
//       onDone();
//       return;
//     }

//     const timer = setTimeout(() => setDismissed(true), AUTO_DISMISS_DELAY);
//     return () => clearTimeout(timer);
//   }, [prefersReducedMotion, onDone]);

//   return (
//     <AnimatePresence onExitComplete={onDone}>
//       {!dismissed && (
//         <motion.div
//           className="intro"
//           aria-hidden="true"
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.4, ease: 'easeOut' }}
//         >
//           <motion.div
//             className="intro__frame"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
//             transition={{ duration: 0.4, ease: EASE }}
//           >
//             <Starfield stars={90} streaks={40} burst />
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }
import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Starfield from './Starfield';
import './IntroReveal.css';

const EASE = [0.16, 1, 0.3, 1];
const AUTO_DISMISS_DELAY = 2000; // ms

export default function IntroReveal({ onDone }) {
  const [dismissed, setDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDismissed(true);
      onDone();
      return;
    }
    const timer = setTimeout(() => setDismissed(true), AUTO_DISMISS_DELAY);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion, onDone]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!dismissed && (
        <motion.div
          className="intro"
          aria-hidden="true"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <motion.div
            className="intro__frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <Starfield stars={90} streaks={40} burst />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}