import { useCallback, useEffect, useRef, useState } from 'react';
import './AlienCatcher.css';

const DURATION = 20; // seconds
const BLINK_TIME = 0.22;
const HOP_TIME = 0.3;
const DECOR = ['ringed', 'planet', 'rock', 'donut'];

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const rand = (a, b) => a + Math.random() * (b - a);

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function starPath(ctx, x, y, r, rot) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.46;
    const a = rot + (Math.PI / 5) * i - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawSparkle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.32, y);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.32, y);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x, y + r * 0.32);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x, y - r * 0.32);
  ctx.closePath();
  ctx.fill();
}

// Falling planets and funny objects: thin outlines, decoration only
function drawDecor(ctx, it, color) {
  const r = it.r;
  ctx.save();
  ctx.translate(it.x, it.y);
  ctx.rotate(it.rot);
  ctx.globalAlpha = 0.34;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.1;

  if (it.decor === 'ringed') {
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.15, r * 0.34, -0.4, 0, Math.PI * 2);
    ctx.stroke();
  } else if (it.decor === 'planet') {
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-r * 0.28, -r * 0.15, r * 0.16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.26, r * 0.3, r * 0.1, 0, Math.PI * 2);
    ctx.stroke();
  } else if (it.decor === 'donut') {
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 5; i += 1) {
      const a = i * 1.26 + 0.4;
      const d = r * 0.55;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d);
      ctx.lineTo(Math.cos(a) * d + 2, Math.sin(a) * d + 1.2);
      ctx.stroke();
    }
  } else {
    // little rock with a smiley face
    ctx.beginPath();
    const pts = 7;
    for (let i = 0; i < pts; i += 1) {
      const a = (i / pts) * Math.PI * 2;
      const rad = r * (0.72 + 0.22 * Math.sin(i * 2.3 + it.seed));
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-r * 0.22, -r * 0.1, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.22, -r * 0.1, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, r * 0.12, r * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

// The alien is drawn in a 100-unit-tall space, scaled by u
function drawAlien(ctx, x, y, u, o) {
  ctx.save();
  ctx.translate(x, y - o.hop);
  ctx.rotate(o.lean);
  ctx.scale(u * (1 + 0.1 * o.squash), u * (1 - 0.14 * o.squash));
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const skin = ctx.createLinearGradient(0, -100, 0, 0);
  skin.addColorStop(0, '#41e61e');
  skin.addColorStop(0.55, '#10bd69');
  skin.addColorStop(1, '#0aa957');
  const OUT = '#0b0b0b';

  // legs
  ctx.fillStyle = skin;
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.4;
  [-13, 3].forEach((lx) => {
    roundRect(ctx, lx, -26, 10, 26, 5);
    ctx.fill();
    ctx.stroke();
  });

  // arms raised, ready to catch
  const wave = Math.sin(o.t * 3) * 2;
  [[-1, wave], [1, -wave]].forEach(([dir, w]) => {
    ctx.beginPath();
    ctx.moveTo(dir * 14, -44);
    ctx.lineTo(dir * 27, -56 + w);
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.strokeStyle = skin;
    ctx.lineWidth = 5.6;
    ctx.stroke();
  });

  // body
  ctx.beginPath();
  ctx.ellipse(0, -38, 17, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = skin;
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.4;
  ctx.fill();
  ctx.stroke();

  // head
  ctx.beginPath();
  ctx.moveTo(0, -100);
  ctx.bezierCurveTo(26, -100, 36, -82, 33, -68);
  ctx.bezierCurveTo(30, -52, 12, -46, 0, -46);
  ctx.bezierCurveTo(-12, -46, -30, -52, -33, -68);
  ctx.bezierCurveTo(-36, -82, -26, -100, 0, -100);
  ctx.closePath();
  ctx.fillStyle = skin;
  ctx.lineWidth = 3;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-14, -92, 8, 3, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fill();

  // eyes (only these blink)
  const ry = Math.max(6 * (1 - 0.93 * o.blink), 0.6);
  ctx.fillStyle = '#0d0d0d';
  [[-13, 0.5], [13, -0.5]].forEach(([ex, rot]) => {
    ctx.beginPath();
    ctx.ellipse(ex, -72, 10, ry, rot, 0, Math.PI * 2);
    ctx.fill();
  });
  if (o.blink < 0.5) {
    ctx.fillStyle = '#fff';
    [[-16, -74.5], [10, -74.5]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // smile
  ctx.beginPath();
  ctx.moveTo(-6, -58);
  ctx.quadraticCurveTo(0, -52.5, 6, -58);
  ctx.strokeStyle = '#0d0d0d';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.restore();
}

export default function AlienCatcher() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const barRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | playing | over
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DURATION);

  // all game state lives here, outside React renders
  const g = useRef({
    status: 'idle',
    W: 0,
    H: 0,
    t: 0,
    lastT: 0,
    alienX: 0,
    targetX: 0,
    vx: 0,
    blinkIn: rand(3, 5),
    blinkT: 0,
    blink: 0,
    hopT: 0,
    hopY: 0,
    squash: 0,
    score: 0,
    elapsed: 0,
    spawnAcc: 0,
    decorAcc: 0,
    shownSec: DURATION,
    items: [],
    particles: [],
    floaters: [],
    bone: '#f1ede2',
    font: 'sans-serif',
    reduced: false,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const s = g.current;

    const cs = getComputedStyle(wrap);
    s.bone = cs.getPropertyValue('--bone').trim() || '#f1ede2';
    s.font = cs.fontFamily || 'sans-serif';
    s.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const unit = () => clamp(s.H * 0.26, 64, 118) / 100;

    const resize = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rx = s.W ? w / s.W : 1;
      const ry = s.H ? h / s.H : 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (s.W) {
        s.alienX *= rx;
        s.targetX *= rx;
        s.items.forEach((it) => {
          it.x *= rx;
          it.y *= ry;
        });
      } else {
        s.alienX = w / 2;
        s.targetX = w / 2;
      }
      s.W = w;
      s.H = h;
    };

    const endGame = () => {
      s.status = 'over';
      s.items = [];
      if (barRef.current) barRef.current.style.transform = 'scaleX(0)';
      setTimeLeft(0);
      setScore(s.score);
      setStatus('over');
    };

    const spawnStar = () => {
      const gold = Math.random() < 0.12;
      const r = clamp(s.H * 0.025, 9, 15) * (gold ? 1.25 : 1);
      const m = r + 8;
      const speedUp = 1 + (s.elapsed / DURATION) * 0.35;
      s.items.push({
        kind: gold ? 'gold' : 'star',
        x: rand(m, Math.max(m + 1, s.W - m)),
        y: -r,
        vy: s.H * rand(0.38, 0.55) * speedUp * (s.reduced ? 0.8 : 1),
        r,
        rot: rand(0, 6),
        vr: s.reduced ? 0 : rand(-1.5, 1.5),
      });
    };

    const spawnDecor = () => {
      const r = rand(10, 20);
      s.items.push({
        kind: 'decor',
        decor: DECOR[Math.floor(Math.random() * DECOR.length)],
        x: rand(r, Math.max(r + 1, s.W - r)),
        y: -r * 1.4,
        vy: s.H * rand(0.16, 0.26),
        r,
        rot: rand(0, 6),
        vr: s.reduced ? 0 : rand(-0.8, 0.8),
        seed: rand(0, 10),
      });
    };

    const burst = (x, y) => {
      if (s.reduced) return;
      for (let i = 0; i < 12; i += 1) {
        const a = rand(0, Math.PI * 2);
        const sp = rand(40, 120);
        const life = rand(0.4, 0.8);
        s.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 30,
          life,
          max: life,
          r: rand(2, 4.5),
        });
      }
    };

    const update = (dt) => {
      const u = unit();
      s.t += dt;

      // alien follows the pointer smoothly
      const prev = s.alienX;
      s.alienX += (s.targetX - s.alienX) * Math.min(1, 14 * dt);
      s.vx = dt ? (s.alienX - prev) / dt : 0;

      // blink every 3 to 5 seconds
      if (s.blinkT > 0) {
        s.blinkT += dt;
        if (s.blinkT >= BLINK_TIME) {
          s.blinkT = 0;
          s.blinkIn = rand(3, 5);
        }
      } else {
        s.blinkIn -= dt;
        if (s.blinkIn <= 0) s.blinkT = 0.0001;
      }
      s.blink = s.blinkT > 0 ? Math.sin((Math.PI * s.blinkT) / BLINK_TIME) : 0;

      // little hop when catching
      if (s.hopT > 0) s.hopT = Math.max(0, s.hopT - dt);
      const hp = s.hopT > 0 ? 1 - s.hopT / HOP_TIME : 1;
      const wave = s.hopT > 0 && !s.reduced ? Math.sin(hp * Math.PI) : 0;
      s.hopY = wave * 9 * u;
      s.squash = wave * 0.6;

      if (s.status === 'playing') {
        s.elapsed += dt;
        const remaining = Math.max(0, DURATION - s.elapsed);
        const sec = Math.ceil(remaining);
        if (sec !== s.shownSec) {
          s.shownSec = sec;
          setTimeLeft(sec);
        }
        if (barRef.current) barRef.current.style.transform = `scaleX(${remaining / DURATION})`;

        const interval = 0.8 - (s.elapsed / DURATION) * 0.38;
        s.spawnAcc += dt;
        while (s.spawnAcc >= interval) {
          s.spawnAcc -= interval;
          spawnStar();
        }
        s.decorAcc -= dt;
        if (s.decorAcc <= 0) {
          s.decorAcc = rand(0.9, 1.6);
          spawnDecor();
        }

        const groundY = s.H - 6;
        const headTop = groundY - 100 * u;
        const bodyBottom = groundY - 28 * u;
        const reach = 30 * u;

        for (let i = s.items.length - 1; i >= 0; i -= 1) {
          const it = s.items[i];
          it.y += it.vy * dt;
          it.rot += it.vr * dt;

          if (it.kind !== 'decor') {
            const caught =
              it.y + it.r >= headTop + 4 * u &&
              it.y - it.r <= bodyBottom &&
              Math.abs(it.x - s.alienX) <= reach + it.r * 0.5;
            if (caught) {
              const pts = it.kind === 'gold' ? 50 : 10;
              s.score += pts;
              setScore(s.score);
              s.hopT = HOP_TIME;
              s.floaters.push({ x: it.x, y: it.y, text: `+${pts}`, life: 0.9, max: 0.9, gold: it.kind === 'gold' });
              if (it.kind === 'gold') burst(s.alienX, groundY - 80 * u);
              s.items.splice(i, 1);
              continue;
            }
          }
          if (it.y - it.r * 1.6 > s.H) s.items.splice(i, 1);
        }

        if (remaining <= 0) endGame();
      }

      for (let i = s.particles.length - 1; i >= 0; i -= 1) {
        const p = s.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          s.particles.splice(i, 1);
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 140 * dt;
        }
      }
      for (let i = s.floaters.length - 1; i >= 0; i -= 1) {
        const f = s.floaters[i];
        f.life -= dt;
        f.y -= 28 * dt;
        if (f.life <= 0) s.floaters.splice(i, 1);
      }
    };

    const draw = () => {
      if (!s.W) return;
      const u = unit();
      ctx.clearRect(0, 0, s.W, s.H);

      s.items.forEach((it) => {
        if (it.kind === 'decor') drawDecor(ctx, it, s.bone);
      });

      s.items.forEach((it) => {
        if (it.kind === 'decor') return;
        ctx.save();
        if (it.kind === 'gold') {
          ctx.shadowColor = 'rgba(245,197,66,0.85)';
          ctx.shadowBlur = 12;
          ctx.fillStyle = '#f5c542';
        } else {
          ctx.fillStyle = s.bone;
        }
        starPath(ctx, it.x, it.y, it.r, it.rot);
        ctx.fill();
        ctx.restore();
      });

      drawAlien(ctx, s.alienX, s.H - 6, u, {
        t: s.t,
        blink: s.blink,
        hop: s.hopY,
        squash: s.squash,
        lean: clamp(s.vx * 0.00022, -0.14, 0.14),
      });

      ctx.fillStyle = '#f5c542';
      s.particles.forEach((p) => {
        ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
        drawSparkle(ctx, p.x, p.y, p.r);
      });

      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(clamp(s.H * 0.026, 11, 15))}px ${s.font}`;
      s.floaters.forEach((f) => {
        ctx.globalAlpha = clamp(f.life / f.max, 0, 1);
        ctx.fillStyle = f.gold ? '#f5c542' : s.bone;
        ctx.fillText(f.text, f.x, f.y);
      });
      ctx.globalAlpha = 1;
    };

    // animation loop, runs only while the game is on screen
    let raf = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = s.lastT ? Math.min((now - s.lastT) / 1000, 0.05) : 0;
      s.lastT = now;
      update(dt);
      draw();
    };
    const run = () => {
      if (!raf) {
        s.lastT = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const halt = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : halt()), {
      threshold: 0,
    });
    io.observe(wrap);

    return () => {
      halt();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const startGame = useCallback(() => {
    const s = g.current;
    if (s.status === 'playing') return;
    s.items = [];
    s.particles = [];
    s.floaters = [];
    s.score = 0;
    s.elapsed = 0;
    s.spawnAcc = 0.35;
    s.decorAcc = 0;
    s.shownSec = DURATION;
    s.status = 'playing';
    setScore(0);
    setTimeLeft(DURATION);
    setStatus('playing');
    if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
    wrapRef.current?.focus({ preventScroll: true });
  }, []);

  const moveTo = (clientX) => {
    const s = g.current;
    const rect = canvasRef.current.getBoundingClientRect();
    const m = Math.min(36, s.W / 2);
    s.targetX = clamp(clientX - rect.left, m, s.W - m);
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    moveTo(e.clientX);
  };

  const onPointerMove = (e) => moveTo(e.clientX);

  const onKeyDown = (e) => {
    const s = g.current;
    const m = Math.min(36, s.W / 2);
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      s.targetX = clamp(s.targetX - s.W * 0.07, m, s.W - m);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      s.targetX = clamp(s.targetX + s.W * 0.07, m, s.W - m);
    }
  };

  const message = score >= 400 ? 'Stellar catch!' : score >= 200 ? 'Nice catching!' : 'Give it another go.';

  return (
    <div
      ref={wrapRef}
      className="alien-catcher"
      data-status={status}
      tabIndex={0}
      role="group"
      aria-label="Alien Catcher mini game. Move the pointer, drag, or use the left and right arrow keys to catch the falling stars."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onKeyDown={onKeyDown}
    >
      <canvas ref={canvasRef} className="alien-catcher-canvas" aria-hidden="true" />

      <div className="alien-catcher-bar" aria-hidden="true">
        <span ref={barRef} className="alien-catcher-bar__fill" />
      </div>

      <div className="alien-catcher-hud">
        <span className="alien-catcher-hud__item">
          <span className="alien-catcher-hud__label">Score</span>
          <span className="alien-catcher-hud__value">{String(score).padStart(3, '0')}</span>
        </span>
        <span className="alien-catcher-hud__item">
          <span className="alien-catcher-hud__label">Time</span>
          <span className="alien-catcher-hud__value">{String(timeLeft).padStart(2, '0')}</span>
        </span>
      </div>

      {status === 'idle' && (
        <div className="alien-catcher-overlay">
          <span className="alien-catcher-eyebrow">Mini game</span>
          <h3 className="alien-catcher-title">Alien Catcher</h3>
          <p className="alien-catcher-text">Catch the stars. Golden ones are worth 50. You have 20 seconds.</p>
          <button type="button" className="alien-catcher-btn" onClick={startGame}>
            Play
          </button>
        </div>
      )}

      {status === 'over' && (
        <div className="alien-catcher-overlay" role="status">
          <span className="alien-catcher-eyebrow">Time&apos;s up</span>
          <span className="alien-catcher-final">{score}</span>
          <p className="alien-catcher-text">points. {message}</p>
          <button type="button" className="alien-catcher-btn" onClick={startGame}>
            Play again
          </button>
        </div>
      )}
    </div>
  );
}