import { motion } from 'framer-motion';

const NODE_LAYOUTS = {
  network: [
    [80, 60], [260, 40], [420, 110], [560, 30], [180, 180],
    [360, 220], [520, 190], [80, 260], [260, 300], [460, 300],
  ],
  ai: [
    [100, 80], [300, 50], [500, 90], [200, 200], [400, 220], [560, 180], [120, 300],
  ],
};

function NetworkBg({ seedOffset = 0 }) {
  const nodes = NODE_LAYOUTS.network;
  const links = [[0,1],[1,2],[0,4],[1,5],[2,6],[4,5],[5,6],[4,7],[5,8],[6,9],[7,8],[8,9]];
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {links.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="var(--line-on-dark)" strokeWidth="1"
          initial={{ opacity: 0.15 }}
          animate={{ opacity: [0.1, 0.35, 0.1] }}
          transition={{ duration: 5 + (i % 4), repeat: Infinity, delay: i * 0.15 + seedOffset }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x} cy={y} r="3"
          fill="var(--pewter)"
          animate={{ cy: [y, y - 8, y] }}
          transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
        />
      ))}
    </svg>
  );
}

function DataBg() {
  const bars = [40, 70, 30, 90, 55, 75, 45, 85, 60, 35];
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={40 + i * 58}
          width="30"
          fill="var(--pewter-dim)"
          initial={{ y: 320 - h, height: h, opacity: 0.5 }}
          animate={{ height: [h, h * 0.6, h], y: [320 - h, 320 - h * 0.6, 320 - h] }}
          transition={{ duration: 3.5 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }}
        />
      ))}
      <line x1="20" y1="320" x2="620" y2="320" stroke="var(--line-on-dark)" strokeWidth="1" />
    </svg>
  );
}

function AiBg() {
  const nodes = NODE_LAYOUTS.ai;
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={`c-${i}`}
          cx={x} cy={y} r="34"
          fill="none"
          stroke="var(--line-on-dark)"
          strokeWidth="1"
          animate={{ r: [30, 40, 30], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 6 + (i % 3), repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </svg>
  );
}

function CodeBg() {
  const lines = Array.from({ length: 9 });
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines.map((_, i) => (
        <motion.rect
          key={i}
          x="40"
          y={26 + i * 34}
          height="6"
          fill="var(--line-on-dark)"
          initial={{ width: 60 + (i % 5) * 60 }}
          animate={{ width: [60 + (i % 5) * 60, 100 + (i % 4) * 70, 60 + (i % 5) * 60] }}
          transition={{ duration: 6 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.18 }}
        />
      ))}
    </svg>
  );
}

const THEME_MAP = {
  network: NetworkBg,
  data: DataBg,
  ai: AiBg,
  code: CodeBg,
};

export default function ProjectBackground({ theme }) {
  const Bg = THEME_MAP[theme] || NetworkBg;
  return <Bg />;
}
