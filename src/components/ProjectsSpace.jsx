import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Starfield from './Starfield';
import Spaceship from './Spaceship';
import './ProjectsSpace.css';

gsap.registerPlugin(ScrollTrigger);

// Edit sizes, speeds and routes here. Each alien blinks on its own rhythm.
// A smaller "duration" means a faster ship; "size" is in pixels.
const SHIPS = [
  { id: 'a', kind: 'across', size: 112, duration: 46, offset: 0.12, yBase: 0.05, amp: 70, phase: 0.4, tilt: 0, flip: false, blink: '3.4s', blinkDelay: '-1.1s', skin: 'mint', sx: 0.72, sy: 0.04 },
  { id: 'b', kind: 'back', size: 84, duration: 62, offset: 0.55, yBase: 0.46, amp: 110, phase: 1.7, tilt: 0, flip: true, blink: '5.2s', blinkDelay: '-3.2s', skin: 'silver', sx: 0.1, sy: 0.3 },
  { id: 'c', kind: 'diagonal', size: 96, duration: 54, offset: 0.78, yBase: 0, amp: 80, phase: 2.6, tilt: 10, flip: false, blink: '4.3s', blinkDelay: '-0.6s', skin: 'green', sx: 0.55, sy: 0.6 },
];

const screenWidth = () => (typeof window !== 'undefined' ? window.innerWidth : 1280);
const isMobile = () => screenWidth() < 700;

export default function ProjectsSpace() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [mobile, setMobile] = useState(isMobile);
  const [tablet, setTablet] = useState(() => screenWidth() < 1100);
  const [active, setActive] = useState(true);

  // Measure the section (debounced)
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    let timer;
    const measure = () => {
      setMobile(isMobile());
      setTablet(screenWidth() < 1100);
      setSize((s) => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        return Math.abs(s.w - w) < 2 && Math.abs(s.h - h) < 2 ? s : { w, h };
      });
    };
    measure();
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(measure, 200);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, []);

  // Only animate while the section is near the viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: '150px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Parallax: far layers move less than near ones
  useLayoutEffect(() => {
    if (reduced) return undefined;
    const root = rootRef.current;
    const section = root?.parentElement;
    if (!root || !section) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-depth]', root).forEach((layer) => {
        gsap.to(layer, {
          y: parseFloat(layer.dataset.depth) * 140,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  // phone: 1 ship, tablet: 2 ships, desktop: 3 ships
  const shipCount = mobile ? 1 : tablet ? 2 : SHIPS.length;

  return (
    <div className="pspace" ref={rootRef} aria-hidden="true">
      <div className="pspace__layer" data-depth="0.15">
        <div className="pspace__drift pspace__drift--far">
          <Starfield stars={mobile ? 26 : 46} streaks={0} />
        </div>
      </div>

      <div className="pspace__layer" data-depth="0.3">
        <div className="pspace__dust" />
      </div>

      <div className="pspace__layer" data-depth="0.35">
        <span className="planet planet--a" />
        <span className="planet planet--b" />
        <span className="planet planet--c" />
      </div>

      <div className="pspace__layer" data-depth="0.5">
        <div className="pspace__drift pspace__drift--near">
          <Starfield stars={mobile ? 10 : 22} streaks={mobile ? 1 : 3} />
        </div>
      </div>

      <div className="pspace__ships">
        {size.w > 0 &&
          SHIPS.slice(0, shipCount).map((cfg) => (
            <Spaceship
              key={cfg.id}
              cfg={cfg}
              w={size.w}
              h={size.h}
              active={active}
              reduced={reduced}
            />
          ))}
      </div>
    </div>
  );
}