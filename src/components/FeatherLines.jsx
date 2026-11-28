import { motion } from 'framer-motion';

// Cubic bezier point at parameter t, used to scatter dots along each curve.
function bezierPoint(t, p0, p1, p2, p3) {
  const mt = 1 - t;
  const x =
    mt * mt * mt * p0[0] +
    3 * mt * mt * t * p1[0] +
    3 * mt * t * t * p2[0] +
    t * t * t * p3[0];
  const y =
    mt * mt * mt * p0[1] +
    3 * mt * mt * t * p1[1] +
    3 * mt * t * t * p2[1] +
    t * t * t * p3[1];
  return [x, y];
}

const CENTER = [800, 450];
const DOT_STOPS = [0.4, 0.68, 0.92];

function buildLines() {
  const lines = [];
  const count = 9;

  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < count; i += 1) {
      const spread = (i / (count - 1) - 0.5) * 2; // -1 .. 1
      const endY = 450 + spread * 430;
      const endX = side === -1 ? -60 : 1660;
      const bow = (1 - Math.abs(spread)) * 90 + 40;

      const p0 = CENTER;
      const p1 = [CENTER[0] + side * 260, CENTER[1] + spread * 120 - bow * 0.3];
      const p2 = [endX - side * 320, endY - spread * 60 + bow * (side === -1 ? -1 : 1) * 0.4];
      const p3 = [endX, endY];

      lines.push({ id: `${side}-${i}`, p0, p1, p2, p3 });
    }
  }
  return lines;
}

const LINES = buildLines();

export default function FeatherLines() {
  return (
    <svg
      className="education__lines"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <motion.g
        animate={{ x: [-14, 14] }}
        transition={{ duration: 26, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        {LINES.map(({ id, p0, p1, p2, p3 }) => (
          <g key={id}>
            <path
              d={`M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, ${p3[0]} ${p3[1]}`}
              fill="none"
              stroke="var(--line-on-light)"
              strokeWidth="1"
            />
            {DOT_STOPS.map((t) => {
              const [x, y] = bezierPoint(t, p0, p1, p2, p3);
              return <circle key={t} cx={x} cy={y} r="2.6" fill="var(--pewter)" opacity="0.55" />;
            })}
          </g>
        ))}
      </motion.g>
    </svg>
  );
}
