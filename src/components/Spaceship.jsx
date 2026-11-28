import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

const EASE = [0.16, 1, 0.3, 1];
const MESSAGES = ['Hello, Earth!', 'Exploring Project Universe', 'Mission in progress', 'Take a look around'];

// Smooth curved route across the whole section
function buildPath(cfg, w, h, size) {
  const n = 7;
  const pad = size + 60;
  const pts = [];
  for (let i = 0; i < n; i += 1) {
    const t = i / (n - 1);
    if (cfg.kind === 'diagonal') {
      pts.push({
        x: -pad + t * (w + pad * 2),
        y: -size + t * h * 0.92 + Math.sin(t * Math.PI * 3 + cfg.phase) * cfg.amp,
      });
    } else {
      const x0 = cfg.kind === 'back' ? w + pad : -pad;
      const x1 = cfg.kind === 'back' ? -pad : w + pad;
      pts.push({
        x: x0 + (x1 - x0) * t,
        y: h * cfg.yBase + Math.sin(t * Math.PI * 2.4 + cfg.phase) * cfg.amp,
      });
    }
  }
  return pts;
}

function ShipArt({ uid, cfg }) {
  const g = (name) => `${name}-${uid}`;
  const lights = [
    [26, 68],
    [43, 70],
    [60, 70.5],
    [77, 70],
    [94, 68],
  ];

  return (
    <svg
      className={`shipart shipart--${cfg.skin}`}
      viewBox="0 0 120 96"
      style={{ '--blink': cfg.blink, '--blink-delay': cfg.blinkDelay }}
    >
      <defs>
        <linearGradient id={g('hull')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e5e8" />
          <stop offset="0.45" stopColor="#9a9da3" />
          <stop offset="1" stopColor="#3b3d42" />
        </linearGradient>
        <radialGradient id={g('eng')}>
          <stop offset="0" stopColor="#d8fff0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#5fd4a4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#5fd4a4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g('beam')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fe9c0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8fe9c0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={g('trail')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#bfffe3" stopOpacity="0" />
          <stop offset="1" stopColor="#bfffe3" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={g('glass')} cx="0.35" cy="0.25" r="0.9">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="0.6" stopColor="#bff5df" stopOpacity="0.07" />
          <stop offset="1" stopColor="#bff5df" stopOpacity="0.16" />
        </radialGradient>
        <radialGradient id={g('cab')} cx="0.5" cy="0.75" r="0.8">
          <stop offset="0" stopColor="#1d3a31" />
          <stop offset="1" stopColor="#0a1411" />
        </radialGradient>
      </defs>

      {/* faint exhaust streaks behind the ship */}
      <rect x="-58" y="62" width="64" height="3" rx="1.5" fill={`url(#${g('trail')})`} />
      <rect x="-34" y="69" width="40" height="1.6" rx="0.8" fill={`url(#${g('trail')})`} />

      {/* engine glow */}
      <path className="ship__engine" d="M44 74 L76 74 L68 93 L52 93 Z" fill={`url(#${g('beam')})`} />
      <ellipse className="ship__engine" cx="60" cy="80" rx="26" ry="7" fill={`url(#${g('eng')})`} />
      <ellipse cx="60" cy="72" rx="22" ry="6" fill="#2b2d31" />

      {/* cockpit interior */}
      <path d="M31 58 C31 2 89 2 89 58 Z" fill={`url(#${g('cab')})`} />

      {/* alien */}
      <g className="alien">
        <path d="M55 26.5 Q53 22.5 51 21" className="alien__line" />
        <circle cx="50.6" cy="20.6" r="1.5" className="alien__bulb" />
        <path d="M65 26.5 Q67 22.5 69 21" className="alien__line" />
        <circle cx="69.4" cy="20.6" r="1.5" className="alien__bulb" />

        <path
          className="alien__head"
          d="M46 36 C46 22 74 22 74 36 C74 46 66 51 60 51 C54 51 46 46 46 36 Z"
        />

        <g transform="rotate(-11 53 37)">
          <ellipse className="alien__eye" cx="53" cy="37" rx="5" ry="6.2" />
          <circle className="alien__shine" cx="51.4" cy="34.6" r="1.5" />
          <circle className="alien__shine alien__shine--s" cx="54.6" cy="39.6" r="0.7" />
          <ellipse className="alien__lid" cx="53" cy="37" rx="5.5" ry="6.8" />
        </g>
        <g transform="rotate(11 67 37)">
          <ellipse className="alien__eye" cx="67" cy="37" rx="5" ry="6.2" />
          <circle className="alien__shine" cx="65.4" cy="34.6" r="1.5" />
          <circle className="alien__shine alien__shine--s" cx="68.6" cy="39.6" r="0.7" />
          <ellipse className="alien__lid" cx="67" cy="37" rx="5.5" ry="6.8" />
        </g>

        <path className="alien__mouth alien__mouth--idle" d="M57 46 Q60 47.4 63 46" />
        <path className="alien__mouth alien__mouth--happy" d="M55.5 45 Q60 50 64.5 45" />
      </g>

      {/* glass dome */}
      <path d="M31 58 C31 2 89 2 89 58 Z" fill={`url(#${g('glass')})`} stroke="rgba(225,255,243,0.4)" strokeWidth="0.9" />
      <path d="M37 42 C38 28 48 20 60 18.5" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
      <path className="dome__glow" d="M31 58 C31 2 89 2 89 58" fill="none" stroke="#8fe9c0" strokeWidth="1.6" />

      {/* saucer disc */}
      <ellipse cx="60" cy="62" rx="54" ry="12" fill={`url(#${g('hull')})`} />
      <ellipse cx="60" cy="62" rx="54" ry="12" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />
      <path d="M12 60 Q60 48 108 60" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
      {lights.map(([x, y], i) => (
        <circle
          key={x}
          className="ship__light"
          cx={x}
          cy={y}
          r="1.7"
          style={{ animationDelay: `${i * 0.35}s` }}
        />
      ))}
    </svg>
  );
}

export default function Spaceship({ cfg, w, h, active, reduced }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const moverRef = useRef(null);
  const tiltRef = useRef(null);
  const moveRef = useRef(null);
  const swayRef = useRef(null);
  const progressRef = useRef(cfg.offset);
  const activeRef = useRef(active);
  const msgTimer = useRef();
  const msgIdx = useRef(-1);
  const [msg, setMsg] = useState(null);
  activeRef.current = active;

  // ship size scales with the screen width
  const size = Math.round(cfg.size * (w < 480 ? 0.68 : w < 700 ? 0.8 : w < 1100 ? 0.92 : 1));

  // Continuous curved flight (GSAP). Rebuilds on resize but keeps its position.
  useLayoutEffect(() => {
    const mover = moverRef.current;
    const tilt = tiltRef.current;
    if (!mover || !tilt || !w || !h) return undefined;

    if (reduced) {
      gsap.set(mover, { x: w * cfg.sx, y: h * cfg.sy });
      return undefined;
    }

    const pts = buildPath(cfg, w, h, size);
    gsap.set(mover, { x: pts[0].x, y: pts[0].y });

    const move = gsap.to(mover, {
      motionPath: { path: pts, curviness: 1.4 },
      duration: cfg.duration,
      ease: 'none',
      repeat: -1,
    });
    move.progress(progressRef.current);
    if (!activeRef.current) move.pause();
    moveRef.current = move;

    const sway = gsap.fromTo(
      tilt,
      { rotation: cfg.tilt - 6 },
      { rotation: cfg.tilt + 6, duration: 2.8 + cfg.phase, ease: 'sine.inOut', yoyo: true, repeat: -1 }
    );
    if (!activeRef.current) sway.pause();
    swayRef.current = sway;

    return () => {
      progressRef.current = move.progress();
      move.kill();
      sway.kill();
    };
  }, [w, h, size, reduced, cfg]);

  // Pause while the section is off screen (keeps scrolling smooth)
  useEffect(() => {
    moveRef.current?.paused(!active);
    swayRef.current?.paused(!active);
  }, [active]);

  useEffect(() => () => clearTimeout(msgTimer.current), []);

  const hello = () => {
    clearTimeout(msgTimer.current);
    msgIdx.current = (msgIdx.current + 1) % MESSAGES.length;
    setMsg({ id: Date.now(), text: MESSAGES[msgIdx.current] });
    msgTimer.current = setTimeout(() => setMsg(null), 2200);

    // short boost
    const move = moveRef.current;
    if (move && !reduced) {
      gsap.killTweensOf(move);
      gsap.to(move, {
        timeScale: 5,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: () => gsap.to(move, { timeScale: 1, duration: 1.6, ease: 'power2.inOut' }),
      });
    }
  };

  return (
    <div ref={moverRef} className="ship" style={{ width: size }}>
      <div className="ship__msgwrap">
        <AnimatePresence>
          {msg && (
            <motion.span
              key={msg.id}
              className="ship__msg"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: -6 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {msg.text}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="ship__hit"
        whileHover={{ scale: 1.16 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        onClick={hello}
      >
        <div ref={tiltRef} className="ship__tilt">
          <div className="ship__flip" style={cfg.flip ? { transform: 'scaleX(-1)' } : undefined}>
            <ShipArt uid={uid} cfg={cfg} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}