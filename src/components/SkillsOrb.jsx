import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function SkillsOrb({ onOpen }) {
  const wrapRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 120, damping: 14 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 14 });

  const handleMove = (e) => {
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="skills__orb-wrap"
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.button
        type="button"
        className="skills__orb"
        style={{ rotateX, rotateY }}
        onClick={onOpen}
        animate={{ rotateZ: 360 }}
        transition={{ rotateZ: { duration: 60, repeat: Infinity, ease: 'linear' } }}
        whileTap={{ scale: 0.96 }}
        whileHover={{ scale: 1.03 }}
      >
        <span className="skills__orb-ring skills__orb-ring--outer" />
        <span className="skills__orb-ring" />
        <span className="skills__orb-label">
          <span>Interact</span>
          <span>View My Skills</span>
        </span>
      </motion.button>
    </div>
  );
}
