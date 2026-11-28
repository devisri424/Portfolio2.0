// import { useRef } from 'react';
// import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// export default function SkillsBox({ onOpen }) {
//   const wrapRef = useRef(null);
//   const mx = useMotionValue(0);
//   const my = useMotionValue(0);
//   const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [18, -18]), { stiffness: 130, damping: 15 });
//   const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-22, 22]), { stiffness: 130, damping: 15 });

//   const handleMove = (e) => {
//     const rect = wrapRef.current.getBoundingClientRect();
//     const px = (e.clientX - rect.left) / rect.width - 0.5;
//     const py = (e.clientY - rect.top) / rect.height - 0.5;
//     mx.set(px);
//     my.set(py);
//   };

//   const handleLeave = () => {
//     mx.set(0);
//     my.set(0);
//   };

//   return (
//     <div
//       className="skills__box-wrap"
//       ref={wrapRef}
//       onMouseMove={handleMove}
//       onMouseLeave={handleLeave}
//     >
//       <motion.button
//         type="button"
//         className="skills__box"
//         style={{ rotateX, rotateY }}
//         onClick={onOpen}
//         initial={{ rotateZ: -8 }}
//         animate={{ y: [0, -10, 0], rotateZ: [-8, -4, -8] }}
//         transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
//         whileTap={{ scale: 0.95 }}
//         whileHover={{ scale: 1.02 }}
//       >
//         <span className="skills__box-face">
//           <span className="skills__box-mark" aria-hidden="true">
//             <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
//               <path
//                 d="M8 20 L15 6 L22 20"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 fill="none"
//               />
//               <circle cx="15" cy="24" r="1.6" fill="currentColor" />
//             </svg>
//           </span>
//           <span className="skills__box-label">View My Skills</span>
//         </span>
//         <span className="skills__box-edge" aria-hidden="true" />
//       </motion.button>
//     </div>
//   );
// }

export default function SkillsBox({ onOpen, interactive }) {
  return (
    <div className={`box-wrap ${interactive ? 'box-wrap--live' : ''}`}>
      <div className="box__glow" aria-hidden="true" />

      <div className="box__fall">
        <div className="box__3d" aria-hidden="true">
          <span className="box__face box__face--back" />
          <span className="box__face box__face--left" />
          <span className="box__face box__face--right" />
          <span className="box__face box__face--inner" />
          <span className="box__face box__face--front">
            <span className="box__mark">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 18 L12 5 L19 18" />
                <circle cx="12" cy="20.5" r="0.8" fill="currentColor" />
              </svg>
            </span>
            <span className="box__engrave">Skills</span>
          </span>
          <span className="box__face box__face--lid">
            <span className="box__latch" />
          </span>
        </div>
      </div>

      {/* Real button on top: keyboard + screen-reader accessible */}
      <button
        type="button"
        className="box__hit"
        onClick={onOpen}
        disabled={!interactive}
        aria-label="Unlock my skills"
      />
    </div>
  );
}
