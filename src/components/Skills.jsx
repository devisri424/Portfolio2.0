import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import Starfield from './Starfield';
import Rocket from './Rocket';
import SkillsBox from './SkillsBox';
import SkillCard from './SkillCard';
import { skills } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import './Skills.css';

const EASE = [0.16, 1, 0.3, 1];
const FLIGHT = 2.4; // seconds the rocket takes to cross the screen

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// phase: idle -> flying -> landed -> opening -> open
export default function Skills() {
  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const [headRef, headInView] = useReveal(0.3);
  const reduced = useReducedMotion();

  // Reduced motion: skills are shown right away, no animation
  const [phase, setPhase] = useState(() => (prefersReduced() ? 'open' : 'idle'));
  const [run, setRun] = useState(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const speedLines = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        top: Math.random() * 100,
        width: 140 + Math.random() * 320,
      })),
    []
  );

  /* ---------- 1. rocket flight, box drop, bounce ---------- */
  const play = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = gsap.utils.selector(root);
    const sky = q('.skills__sky')[0];
    const stage = q('.skills__stage')[0];
    const rocket = q('.rocket')[0];
    const cargo = q('.rocket__cargo')[0];
    const fall = q('.box__fall')[0];
    const glow = q('.box__glow')[0];
    const lid = q('.box__face--lid')[0];
    const stars = q('.skills__stars .starfield')[0];
    const lines = q('.speed__line');
    const labels = q('.skills__label');
    if (!sky || !stage || !rocket || !cargo || !fall || !lid) return;

    tlRef.current?.kill();
    setPhase('flying');

    // reset everything for a clean run
    gsap.set(fall, { clearProps: 'transform,opacity' });
    gsap.set(lid, { '--lid': 90 });
    gsap.set(cargo, { opacity: 1 });
    gsap.set(labels, { opacity: 0, y: 12 });
    gsap.set(glow, { opacity: 0 });
    if (stars) gsap.set(stars, { x: 0 });

    // measure the current layout (works on any screen size)
    const skyR = sky.getBoundingClientRect();
    const stageR = stage.getBoundingClientRect();
    const boxR = fall.getBoundingClientRect();
    const rw = rocket.offsetWidth;
    const sw = skyR.width;
    const top = stageR.top - skyR.top + stageR.height * 0.1;
    const x0 = -rw - 60;
    const x1 = sw + 80;
    const xd = boxR.left - skyR.left + boxR.width / 2 - rw / 2; // rocket x when cargo is above the box

    gsap.set(rocket, { top, x: x0, opacity: 1 });

    const cargoR = cargo.getBoundingClientRect();
    const startY = cargoR.top + cargoR.height / 2 - (boxR.top + boxR.height / 2);
    const startScale = Math.max(cargoR.width / boxR.width, 0.08);

    const tDetach = FLIGHT * ((xd - x0) / (x1 - x0));
    const tLand = tDetach + 1.2;

    const tl = gsap.timeline({ onComplete: () => setPhase('landed') });
    tlRef.current = tl;

    // rocket crossing the screen
    tl.fromTo(rocket, { x: x0 }, { x: x1, duration: FLIGHT, ease: 'none' }, 0);
    tl.set(rocket, { opacity: 0 }, FLIGHT);

    // sense of speed: stars shift, thin speed lines rush the other way
    if (stars) tl.fromTo(stars, { x: 0 }, { x: -110, duration: FLIGHT + 0.8, ease: 'power2.out' }, 0);
    tl.fromTo(
      lines,
      { x: sw + 100, opacity: 0.55 },
      { x: -560, duration: 0.7, ease: 'none', stagger: { each: 0.11, from: 'random' } },
      0.1
    );

    // the pod detaches and falls with gravity, growing as it nears the camera
    tl.set(cargo, { opacity: 0 }, tDetach);
    tl.set(fall, { opacity: 1 }, tDetach);
    tl.fromTo(
      fall,
      { y: startY, scale: startScale, rotation: -32 },
      { y: 0, scale: 1, rotation: 12, duration: 1.2, ease: 'power2.in' },
      tDetach
    );
    tl.fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power1.in' }, tDetach + 0.4);

    // landing bounce
    tl.to(fall, { y: -38, rotation: -5, duration: 0.2, ease: 'power2.out' }, tLand);
    tl.to(fall, { y: 0, rotation: 1.5, duration: 0.24, ease: 'power2.in' }, '>');
    tl.to(fall, { y: -10, rotation: -0.5, duration: 0.12, ease: 'power2.out' }, '>');
    tl.to(fall, { y: 0, rotation: 0, duration: 0.14, ease: 'power2.in' }, '>');

    // captions appear
    tl.to(labels, { opacity: 1, y: 0, duration: 0.7, stagger: 0.18, ease: 'power3.out' }, '>-0.05');
  }, []);

  /* ---------- 2. start again (back to the closed scene, then play) ---------- */
  const restart = useCallback(() => {
    tlRef.current?.kill();
    setPhase('idle');
    setRun((r) => r + 1);
  }, []);

  // runs after the scene has mounted
  useEffect(() => {
    if (run > 0) play();
  }, [run, play]);

  /* ---------- 3. every time you arrive at the Skills page the rocket flies again ----------
     IntersectionObserver: when the section is fully out of view it "re-arms",
     and the next time it comes into view the delivery plays again. */
  useEffect(() => {
    if (prefersReduced()) return undefined;
    const el = rootRef.current;
    if (!el) return undefined;

    let armed = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (armed) {
            armed = false;
            restart();
          }
        } else {
          armed = true;
        }
      },
      { rootMargin: '0px 0px -20% 0px', threshold: 0 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      tlRef.current?.kill();
    };
  }, [restart]);

  /* ---------- 4. click the box: lid opens, cards appear ---------- */
  const unlock = () => {
    if (phaseRef.current !== 'landed') return;
    const q = gsap.utils.selector(rootRef.current);
    const lid = q('.box__face--lid')[0];
    const fall = q('.box__fall')[0];
    const labels = q('.skills__label');

    setPhase('opening');
    tlRef.current?.kill();

    const tl = gsap.timeline({ onComplete: () => setPhase('open') });
    tlRef.current = tl;
    tl.to(labels, { opacity: 0, y: -6, duration: 0.4 }, 0)
      .to(fall, { scale: 1.06, duration: 0.35, ease: 'power2.out' }, 0)
      .to(lid, { '--lid': 208, duration: 1.15, ease: 'power3.inOut' }, 0.05)
      .to({}, { duration: 0.45 });
  };

  const close = () => setPhase('landed');

  const skip = () => {
    tlRef.current?.kill();
    setPhase('open');
  };

  return (
    <section className="skills" id="skills" ref={rootRef} data-phase={phase}>
      {/* full-bleed sky: stars, speed lines, rocket */}
      <div className="skills__sky" aria-hidden="true">
        <div className="skills__stars">
          <Starfield stars={55} streaks={0} />
        </div>
        {speedLines.map((l, i) => (
          <span
            key={i}
            className="speed__line"
            style={{ top: `${l.top}%`, width: `${l.width}px` }}
          />
        ))}
        <Rocket />
      </div>

      <div className="skills__inner">
        <motion.div
          ref={headRef}
          className="skills__head"
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="eyebrow" style={{ color: 'var(--moss-bright)' }}>
            Skills
          </span>
          <h2 className="skills__title">Tools I reach for, arranged the way I think about them.</h2>
        </motion.div>

        <div className={`skills__stage ${phase === 'open' ? '' : 'skills__stage--scene'}`}>
          <AnimatePresence>
            {phase !== 'open' && (
              <motion.div
                key="scene"
                className="skills__scene"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96, transition: { duration: 0.55, ease: EASE } }}
              >
                <span className="skills__label skills__label--top">A mission delivered</span>
                <SkillsBox onOpen={unlock} interactive={phase === 'landed'} />
                <span className="skills__label skills__label--bottom">Click to unlock my skills</span>
              </motion.div>
            )}
          </AnimatePresence>

          {phase === 'open' && (
            <motion.div
              className="skills__cards"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: reduced ? 0 : 0.12,
                    delayChildren: reduced ? 0 : 0.15,
                  },
                },
              }}
            >
              {skills.map((group, i) => (
                <SkillCard key={group.category} group={group} index={i} reduced={reduced} />
              ))}
            </motion.div>
          )}
        </div>

        <div className="skills__actions">
          {phase === 'open' && (
            <button type="button" className="skills__btn" onClick={close}>
              Close box
            </button>
          )}
          {(phase === 'landed' || phase === 'open') && (
            <button type="button" className="skills__btn" onClick={restart}>
              Replay delivery
            </button>
          )}
          {(phase === 'idle' || phase === 'flying') && (
            <button type="button" className="skills__btn skills__btn--ghost" onClick={skip}>
              Skip animation
            </button>
          )}
        </div>

        {/* Always available to screen readers while the cards are hidden */}
        {phase !== 'open' && (
          <div className="skills__sr">
            {skills.map((g) => (
              <div key={g.category}>
                <h3>{g.category}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}