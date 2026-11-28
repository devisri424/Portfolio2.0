export default function Rocket() {
  return (
    <div className="rocket" aria-hidden="true">
      <span className="rocket__trail" />
      <span className="rocket__flare" />
      <svg className="rocket__svg" viewBox="0 0 220 76" fill="none">
        <defs>
          <linearGradient id="rk-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2f2f4" />
            <stop offset="0.45" stopColor="#b9bcc2" />
            <stop offset="1" stopColor="#5b5e64" />
          </linearGradient>
          <linearGradient id="rk-fin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8d9097" />
            <stop offset="1" stopColor="#3b3e43" />
          </linearGradient>
          <linearGradient id="rk-pod" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#505357" />
            <stop offset="1" stopColor="#242628" />
          </linearGradient>
        </defs>

        {/* fins */}
        <path d="M52 20 L30 4 L82 20 Z" fill="url(#rk-fin)" />
        <path d="M52 40 L30 56 L82 40 Z" fill="url(#rk-fin)" />
        {/* nozzle */}
        <path d="M30 24 L42 22 L42 38 L30 36 Z" fill="#2a2c30" />
        {/* body */}
        <path d="M42 20 H146 C176 20 200 25 214 30 C200 35 176 40 146 40 H42 Z" fill="url(#rk-body)" />
        <rect x="112" y="20" width="3" height="20" fill="#2a2c30" opacity="0.35" />
        <circle cx="150" cy="30" r="4.6" fill="#0b0d0e" stroke="#5fd4a4" strokeOpacity="0.7" strokeWidth="1.2" />

        {/* cargo pod hanging under the rocket */}
        <path d="M100 40 V50 M120 40 V50" stroke="#7c7f86" strokeWidth="1.2" />
        <g className="rocket__cargo">
          <rect x="96" y="50" width="28" height="20" rx="5" fill="url(#rk-pod)" stroke="#6e7178" strokeWidth="0.8" />
          <circle cx="110" cy="60" r="2.2" fill="#5fd4a4" />
        </g>
      </svg>
    </div>
  );
}