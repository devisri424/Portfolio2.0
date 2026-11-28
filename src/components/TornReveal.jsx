// import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
// import gsap from 'gsap';
// import './TornReveal.css';

// const W = 1440;
// const SH = 240;
// const BASE = 100;

// // SCROLL CONTROL: how much scrolling the tear needs, in screen heights.
// // Bigger = slower and more controlled. Smaller = faster.
// const SCROLL_LENGTH = 1.6;

// const rng = (seed) => {
//   let s = seed;
//   return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
// };

// function tornLine(seed, base, amp, jit) {
//   const r = rng(seed);
//   const pts = [];
//   for (let x = 0; x <= W; x += 5) {
//     const wave =
//       Math.sin(x / 230 + seed) * amp +
//       Math.sin(x / 71 + seed * 2) * amp * 0.5 +
//       Math.sin(x / 23 + seed * 3) * amp * 0.12;
//     const rip = r() > 0.94 ? (r() - 0.5) * jit * 3.4 : 0;
//     pts.push([x, base + wave + (r() - 0.5) * jit + rip]);
//   }
//   return pts;
// }

// const toD = (pts) => pts.map(([x, y]) => `L${x} ${y.toFixed(1)}`).join(' ');

// const roughDisplace = (a, b, big = 28, fine = 10) => `
//   <feTurbulence type="fractalNoise" baseFrequency="0.016 0.08" numOctaves="3" seed="${a}" result="w"/>
//   <feDisplacementMap in="SourceGraphic" in2="w" scale="${big}" xChannelSelector="R" yChannelSelector="G" result="s"/>
//   <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="${b}" result="g"/>
//   <feDisplacementMap in="s" in2="g" scale="${fine}" xChannelSelector="R" yChannelSelector="G" result="edge"/>`;

// const uri = (svg) => `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;

// const MAIN_LINE = tornLine(23, BASE, 14, 12);

// // Mask: opaque ABOVE the torn line (intro stays), transparent below (next page shows)
// function buildMask() {
//   const d = `M0 0 L0 ${BASE} ${toD(MAIN_LINE)} L${W} 0 Z`;
//   return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${SH}" viewBox="0 0 ${W} ${SH}" preserveAspectRatio="none">
//     <defs><filter id="m" x="-2%" y="-30%" width="104%" height="160%">${roughDisplace(4, 9)}</filter></defs>
//     <path d="${d}" fill="#000" filter="url(#m)"/>
//     <rect y="0" width="${W}" height="60" fill="#000"/>
//   </svg>`);
// }

// // Shape of the paper-fibre band (silver gradient is painted through it in CSS)
// function buildFibreShape() {
//   const r = rng(5);
//   const upper = MAIN_LINE.map(([x, y]) => [x, y - 8]);
//   const lower = MAIN_LINE.map(([x, y]) => [x, y + 10 + r() * 22]).reverse();
//   const d = `M0 ${BASE} ${toD(upper)} ${toD(lower)} Z`;
//   return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${SH}" viewBox="0 0 ${W} ${SH}" preserveAspectRatio="none">
//     <defs>
//       <filter id="f" x="-2%" y="-60%" width="104%" height="220%" color-interpolation-filters="sRGB">
//         ${roughDisplace(4, 13, 30, 12)}
//         <feMorphology in="edge" operator="dilate" radius="3" result="wide"/>
//         <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="21" result="n"/>
//         <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 11 -5.2" result="speck"/>
//         <feComposite in="speck" in2="wide" operator="in" result="specks"/>
//         <feMerge><feMergeNode in="edge"/><feMergeNode in="specks"/></feMerge>
//       </filter>
//     </defs>
//     <g filter="url(#f)"><path d="${d}" fill="#000"/></g>
//   </svg>`);
// }

// const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// export default function TornReveal({ intro, children, enabled = true, onDone, onReturn }) {
//   const [active, setActive] = useState(true); // true = intro page is in control
//   const activeRef = useRef(true);
//   const layerRef = useRef(null);
//   const fibreRef = useRef(null);
//   const state = useRef({ p: 0 }); // smoothed progress 0 (intro shown) .. 1 (fully torn away)
//   const target = useRef(0); // progress requested by scrolling
//   const tweenRef = useRef(null);
//   const atTopSince = useRef(0);
//   const live = useRef({ enabled, onDone, onReturn });
//   live.current = { enabled, onDone, onReturn };

//   const mask = useMemo(buildMask, []);
//   const shape = useMemo(buildFibreShape, []);

//   const setMode = (on) => {
//     activeRef.current = on;
//     setActive(on);
//   };

//   const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

//   function render() {
//     const layer = layerRef.current;
//     const fibreEl = fibreRef.current;
//     if (!layer || !fibreEl) return;
//     const vh = layer.clientHeight;
//     const h = parseFloat(getComputedStyle(layer).getPropertyValue('--h')) || 150;
//     // whole pixels so the mask layers never leave a hairline seam
//     const edge = Math.round(vh - state.current.p * (vh + h));
//     layer.style.setProperty('--edge', `${edge}px`);
//     fibreEl.style.transform = `translate3d(0, ${edge}px, 0)`;
//   }

//   // Responsive strip height + viewport height
//   useLayoutEffect(() => {
//     const setSize = () => {
//       const el = layerRef.current;
//       if (!el) return;
//       const h = Math.round(Math.min(280, Math.max(100, window.innerWidth * (SH / W))));
//       el.style.setProperty('--h', `${h}px`);
//       el.style.setProperty('--vh', `${el.clientHeight}px`);
//       render();
//     };
//     setSize();
//     window.addEventListener('resize', setSize);
//     return () => window.removeEventListener('resize', setSize);
//   }, []);

//   // Intro fully torn away -> hand control to the normal page
//   const finish = () => {
//     if (!activeRef.current) return;
//     tweenRef.current?.kill();
//     state.current.p = 1;
//     target.current = 1;
//     render();
//     atTopSince.current = performance.now();
//     setMode(false);
//     live.current.onDone?.();
//   };

//   // SCROLL CONTROL: every bit of scrolling moves the tear a matching bit.
//   // delta > 0 tears further, delta < 0 brings the intro back. It stops where you stop.
//   const push = (delta) => {
//     if (!live.current.enabled || !activeRef.current) return;

//     if (reduced()) {
//       if (delta > 0) finish();
//       return;
//     }

//     target.current = clamp(target.current + delta, 0, 1);

//     tweenRef.current?.kill();
//     tweenRef.current = gsap.to(state.current, {
//       p: target.current,
//       duration: 0.55,
//       ease: 'power3.out',
//       onUpdate: () => {
//         render();
//         if (target.current >= 1 && state.current.p >= 0.995) finish();
//       },
//     });
//   };

//   // Scrolled up at the very top of the next page -> bring the intro back
//   const reopen = (delta) => {
//     if (activeRef.current) return;
//     if (performance.now() - atTopSince.current < 300) return; // ignore scroll inertia
//     state.current.p = 1;
//     target.current = 1;
//     render();
//     setMode(true);
//     live.current.onReturn?.();
//     if (reduced()) {
//       state.current.p = 0;
//       target.current = 0;
//       render();
//       return;
//     }
//     push(delta);
//   };

//   useEffect(() => {
//     let touchY = 0;
//     const vh = () => window.innerHeight;
//     const atTop = () => window.scrollY <= 0;

//     const onScroll = () => {
//       if (window.scrollY > 0) atTopSince.current = Infinity;
//       else if (atTopSince.current === Infinity) atTopSince.current = performance.now();
//     };

//     // convert a wheel event to progress, capped so one fast flick cannot skip the whole tear
//     const wheelDelta = (e) => {
//       const px = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
//       return clamp(px, -100, 100) / (vh() * SCROLL_LENGTH);
//     };

//     const onWheel = (e) => {
//       if (activeRef.current) {
//         e.preventDefault();
//         push(wheelDelta(e));
//       } else if (atTop() && e.deltaY < 0) {
//         e.preventDefault();
//         reopen(wheelDelta(e));
//       }
//     };

//     const onTouchStart = (e) => {
//       touchY = e.touches[0].clientY;
//     };
//     const onTouchMove = (e) => {
//       const y = e.touches[0].clientY;
//       const dy = touchY - y; // >0 = finger moving up = scroll down
//       const delta = dy / (vh() * (SCROLL_LENGTH * 0.7));
//       if (activeRef.current) {
//         e.preventDefault();
//         push(delta);
//       } else if (atTop() && dy < 0) {
//         e.preventDefault();
//         reopen(delta);
//       }
//       touchY = y;
//     };

//     const onKey = (e) => {
//       if (e.target.closest?.('a, button, input, textarea')) return;
//       const down = ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key);
//       const up = ['ArrowUp', 'PageUp', 'Home'].includes(e.key);
//       const step = e.key === 'ArrowDown' || e.key === 'ArrowUp' ? 0.08 : 0.25;
//       if (activeRef.current) {
//         if (down) { e.preventDefault(); push(step); }
//         else if (up) { e.preventDefault(); push(-step); }
//       } else if (up && atTop()) {
//         e.preventDefault();
//         reopen(-step);
//       }
//     };

//     window.addEventListener('scroll', onScroll, { passive: true });
//     window.addEventListener('wheel', onWheel, { passive: false });
//     window.addEventListener('touchstart', onTouchStart, { passive: true });
//     window.addEventListener('touchmove', onTouchMove, { passive: false });
//     window.addEventListener('keydown', onKey);
//     return () => {
//       window.removeEventListener('scroll', onScroll);
//       window.removeEventListener('wheel', onWheel);
//       window.removeEventListener('touchstart', onTouchStart);
//       window.removeEventListener('touchmove', onTouchMove);
//       window.removeEventListener('keydown', onKey);
//     };
//   }, []);

//   useEffect(() => () => tweenRef.current?.kill(), []);

//   return (
//     <>
//       {/* Next page sits underneath */}
//       {children}

//       <div
//         ref={layerRef}
//         className={`tr ${active ? '' : 'tr--off'}`}
//         style={{ '--mask-strip': mask, '--fibre-shape': shape }}
//       >
//         <div className="tr__intro">{intro}</div>
//         <div ref={fibreRef} className="tr__fibre" aria-hidden="true">
//           <div className="tr__fibre-fill" />
//         </div>
//       </div>
//     </>
//   );
// }

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import './TornReveal.css';

const W = 1440;
const SH = 240;
const BASE = 100;

const SCROLL_LENGTH = 1.6;

const rng = (seed) => {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
};

function tornLine(seed, base, amp, jit) {
  const r = rng(seed);
  const pts = [];

  for (let x = 0; x <= W; x += 5) {
    const wave =
      Math.sin(x / 230 + seed) * amp +
      Math.sin(x / 71 + seed * 2) * amp * 0.5 +
      Math.sin(x / 23 + seed * 3) * amp * 0.12;

    const rip =
      r() > 0.94 ? (r() - 0.5) * jit * 3.4 : 0;

    pts.push([
      x,
      base + wave + (r() - 0.5) * jit + rip,
    ]);
  }

  return pts;
}

const toD = (pts) =>
  pts.map(([x, y]) => `L${x} ${y.toFixed(1)}`).join(' ');

const roughDisplace = (a, b, big = 28, fine = 10) => `
  <feTurbulence
    type="fractalNoise"
    baseFrequency="0.016 0.08"
    numOctaves="3"
    seed="${a}"
    result="w"
  />
  <feDisplacementMap
    in="SourceGraphic"
    in2="w"
    scale="${big}"
    xChannelSelector="R"
    yChannelSelector="G"
    result="s"
  />
  <feTurbulence
    type="fractalNoise"
    baseFrequency="0.95"
    numOctaves="2"
    seed="${b}"
    result="g"
  />
  <feDisplacementMap
    in="s"
    in2="g"
    scale="${fine}"
    xChannelSelector="R"
    yChannelSelector="G"
    result="edge"
  />
`;

const uri = (svg) =>
  `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;

const MAIN_LINE = tornLine(23, BASE, 14, 12);

function buildMask() {
  const d = `M0 0 L0 ${BASE} ${toD(MAIN_LINE)} L${W} 0 Z`;

  return uri(`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="${W}"
      height="${SH}"
      viewBox="0 0 ${W} ${SH}"
      preserveAspectRatio="none"
    >
      <defs>
        <filter
          id="m"
          x="-2%"
          y="-30%"
          width="104%"
          height="160%"
        >
          ${roughDisplace(4, 9)}
        </filter>
      </defs>

      <path d="${d}" fill="#000" filter="url(#m)" />
      <rect y="0" width="${W}" height="60" fill="#000" />
    </svg>
  `);
}

function buildFibreShape() {
  const r = rng(5);

  const upper = MAIN_LINE.map(([x, y]) => [x, y - 8]);

  const lower = MAIN_LINE
    .map(([x, y]) => [x, y + 10 + r() * 22])
    .reverse();

  const d = `M0 ${BASE} ${toD(upper)} ${toD(lower)} Z`;

  return uri(`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="${W}"
      height="${SH}"
      viewBox="0 0 ${W} ${SH}"
      preserveAspectRatio="none"
    >
      <defs>
        <filter
          id="f"
          x="-2%"
          y="-60%"
          width="104%"
          height="220%"
          color-interpolation-filters="sRGB"
        >
          ${roughDisplace(4, 13, 30, 12)}

          <feMorphology
            in="edge"
            operator="dilate"
            radius="3"
            result="wide"
          />

          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.7"
            numOctaves="2"
            seed="21"
            result="n"
          />

          <feColorMatrix
            in="n"
            type="matrix"
            values="
              0 0 0 0 1
              0 0 0 0 1
              0 0 0 0 1
              0 0 0 11 -5.2
            "
            result="speck"
          />

          <feComposite
            in="speck"
            in2="wide"
            operator="in"
            result="specks"
          />

          <feMerge>
            <feMergeNode in="edge" />
            <feMergeNode in="specks" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#f)">
        <path d="${d}" fill="#000" />
      </g>
    </svg>
  `);
}

const clamp = (v, lo, hi) =>
  Math.min(hi, Math.max(lo, v));

export default function TornReveal({
  intro,
  children,
  enabled = true,
  onDone,
  onReturn,
  skipReveal = false,
  revealAbout = false,
}) {
  const [active, setActive] = useState(true);

  const activeRef = useRef(true);
  const layerRef = useRef(null);
  const fibreRef = useRef(null);

  const state = useRef({ p: 0 });
  const target = useRef(0);

  const tweenRef = useRef(null);
  const atTopSince = useRef(0);

  const live = useRef({
    enabled,
    onDone,
    onReturn,
  });

  live.current = {
    enabled,
    onDone,
    onReturn,
  };

  const mask = useMemo(buildMask, []);
  const shape = useMemo(buildFibreShape, []);

  const setMode = (on) => {
    activeRef.current = on;
    setActive(on);
  };

  const reduced = () =>
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

  function render() {
    const layer = layerRef.current;
    const fibreEl = fibreRef.current;

    if (!layer || !fibreEl) return;

    const vh = layer.clientHeight;

    const h =
      parseFloat(
        getComputedStyle(layer).getPropertyValue('--h')
      ) || 150;

    const edge = Math.round(
      vh - state.current.p * (vh + h)
    );

    layer.style.setProperty('--edge', `${edge}px`);

    fibreEl.style.transform =
      `translate3d(0, ${edge}px, 0)`;
  }

  // Responsive strip height
  useLayoutEffect(() => {
    const setSize = () => {
      const el = layerRef.current;

      if (!el) return;

      const h = Math.round(
        Math.min(
          280,
          Math.max(100, window.innerWidth * (SH / W))
        )
      );

      el.style.setProperty('--h', `${h}px`);
      el.style.setProperty('--vh', `${el.clientHeight}px`);

      render();
    };

    setSize();

    window.addEventListener('resize', setSize);

    return () => {
      window.removeEventListener('resize', setSize);
    };
  }, []);

  // Finish the torn reveal
  const finish = () => {
    if (!activeRef.current) return;

    tweenRef.current?.kill();

    state.current.p = 1;
    target.current = 1;

    render();

    atTopSince.current = performance.now();

    setMode(false);

    live.current.onDone?.();
  };

  // Scroll control
  const push = (delta) => {
    if (!live.current.enabled || !activeRef.current) {
      return;
    }

    if (reduced()) {
      if (delta > 0) finish();
      return;
    }

    target.current = clamp(
      target.current + delta,
      0,
      1
    );

    tweenRef.current?.kill();

    tweenRef.current = gsap.to(state.current, {
      p: target.current,
      duration: 0.55,
      ease: 'power3.out',

      onUpdate: () => {
        render();

        if (
          target.current >= 1 &&
          state.current.p >= 0.995
        ) {
          finish();
        }
      },
    });
  };

  // Navigation control:
  // Skip the reveal for other sections.
  // Play the reveal only for About.
  useEffect(() => {
    if (!activeRef.current) return;

    if (skipReveal) {
      finish();
    } else if (revealAbout) {
      push(1);
    }
  }, [skipReveal, revealAbout]);

  // Reopen intro when scrolling back to the top
  const reopen = (delta) => {
    if (activeRef.current) return;

    if (performance.now() - atTopSince.current < 300) {
      return;
    }

    state.current.p = 1;
    target.current = 1;

    render();

    setMode(true);

    live.current.onReturn?.();

    if (reduced()) {
      state.current.p = 0;
      target.current = 0;

      render();

      return;
    }

    push(delta);
  };

  // Mouse wheel, touch and keyboard controls
  useEffect(() => {
    let touchY = 0;

    const vh = () => window.innerHeight;

    const atTop = () => window.scrollY <= 0;

    const onScroll = () => {
      if (window.scrollY > 0) {
        atTopSince.current = Infinity;
      } else if (atTopSince.current === Infinity) {
        atTopSince.current = performance.now();
      }
    };

    const wheelDelta = (e) => {
      const px =
        e.deltaMode === 1
          ? e.deltaY * 33
          : e.deltaY;

      return (
        clamp(px, -100, 100) /
        (vh() * SCROLL_LENGTH)
      );
    };

    const onWheel = (e) => {
      if (activeRef.current) {
        e.preventDefault();
        push(wheelDelta(e));
      } else if (atTop() && e.deltaY < 0) {
        e.preventDefault();
        reopen(wheelDelta(e));
      }
    };

    const onTouchStart = (e) => {
      touchY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      const y = e.touches[0].clientY;

      const dy = touchY - y;

      const delta =
        dy / (vh() * (SCROLL_LENGTH * 0.7));

      if (activeRef.current) {
        e.preventDefault();
        push(delta);
      } else if (atTop() && dy < 0) {
        e.preventDefault();
        reopen(delta);
      }

      touchY = y;
    };

    const onKey = (e) => {
      if (
        e.target.closest?.(
          'a, button, input, textarea'
        )
      ) {
        return;
      }

      const down = [
        'ArrowDown',
        'PageDown',
        ' ',
        'Enter',
      ].includes(e.key);

      const up = [
        'ArrowUp',
        'PageUp',
        'Home',
      ].includes(e.key);

      const step =
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp'
          ? 0.08
          : 0.25;

      if (activeRef.current) {
        if (down) {
          e.preventDefault();
          push(step);
        } else if (up) {
          e.preventDefault();
          push(-step);
        }
      } else if (up && atTop()) {
        e.preventDefault();
        reopen(-step);
      }
    };

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    window.addEventListener('wheel', onWheel, {
      passive: false,
    });

    window.addEventListener(
      'touchstart',
      onTouchStart,
      { passive: true }
    );

    window.addEventListener(
      'touchmove',
      onTouchMove,
      { passive: false }
    );

    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener(
        'touchstart',
        onTouchStart
      );
      window.removeEventListener(
        'touchmove',
        onTouchMove
      );
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Clean up GSAP animation
  useEffect(() => {
    return () => tweenRef.current?.kill();
  }, []);

  return (
    <>
      {/* Next page sits underneath */}
      {children}

      <div
        ref={layerRef}
        className={`tr ${active ? '' : 'tr--off'}`}
        style={{
          '--mask-strip': mask,
          '--fibre-shape': shape,
        }}
      >
        <div className="tr__intro">
          {intro}
        </div>

        <div
          ref={fibreRef}
          className="tr__fibre"
          aria-hidden="true"
        >
          <div className="tr__fibre-fill" />
        </div>
      </div>
    </>
  );
}