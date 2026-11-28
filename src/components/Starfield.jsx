import { useMemo } from 'react';
import './Starfield.css';

const rand = (min, max) => min + Math.random() * (max - min);

export default function Starfield({ stars = 70, streaks = 5, burst = false }) {
  const dots = useMemo(
    () =>
      Array.from({ length: stars }, () => ({
        top: `${rand(0, 100)}%`,
        left: `${rand(0, 100)}%`,
        size: `${rand(1, 2.2)}px`,
        dur: `${rand(4, 9)}s`,
        delay: `${rand(0, 8)}s`,
        peak: rand(0.35, 0.85),
      })),
    [stars]
  );

  const lines = useMemo(
    () =>
      Array.from({ length: streaks }, (_, i) =>
        burst
          ? {
              // Burst: many stars start almost together and play once
              top: `${rand(-5, 75)}%`,
              left: `${rand(-5, 80)}%`,
              len: `${rand(140, 280)}px`,
              dur: `${rand(1.4, 2.2)}s`,
              delay: `${rand(0, 1)}s`,
              travel: `${rand(500, 900)}px`,
            }
          : {
              // Calm: a few slow stars, looping forever
              top: `${rand(0, 55)}%`,
              left: `${rand(0, 70)}%`,
              len: `${rand(120, 200)}px`,
              dur: `${rand(7, 11)}s`,
              delay: `${i * 3 + rand(0, 3)}s`,
              travel: '380px',
            }
      ),
    [streaks, burst]
  );

  return (
    <div className="starfield" aria-hidden="true">
      {dots.map((d, i) => (
        <span
          key={`d${i}`}
          className="starfield__dot"
          style={{
            top: d.top,
            left: d.left,
            width: d.size,
            height: d.size,
            '--peak': d.peak,
            animationDuration: d.dur,
            animationDelay: d.delay,
          }}
        />
      ))}
      {lines.map((l, i) => (
        <span
          key={`l${i}`}
          className={`starfield__streak ${burst ? 'starfield__streak--burst' : ''}`}
          style={{
            top: l.top,
            left: l.left,
            width: l.len,
            '--travel': l.travel,
            animationDuration: l.dur,
            animationDelay: l.delay,
          }}
        />
      ))}
    </div>
  );
}