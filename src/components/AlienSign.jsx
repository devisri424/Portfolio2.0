import { useId } from 'react';

export default function AlienSign({ children, blinkDelay = '0s', floatDelay = '0s' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const skin = `skin-${uid}`;
  const legs = `legs-${uid}`;
  const legShape = `legshape-${uid}`;
  const torsoShape = `torso-${uid}`;
  const handShape = `hand-${uid}`;

  return (
    <div className="asign" style={{ '--blink-delay': blinkDelay, '--float-delay': floatDelay }}>
      <div className="asign__float">
        <div className="asign__figure">
          <svg viewBox="0 0 460 662" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id={skin} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#41e61e" />
                <stop offset="0.6" stopColor="#10bd69" />
                <stop offset="1" stopColor="#0aa957" />
              </linearGradient>
              <linearGradient id={legs} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#22d386" />
                <stop offset="1" stopColor="#0eae52" />
              </linearGradient>

              <g id={legShape}>
                <rect x="182" y="450" width="97" height="40" rx="12" />
                <rect x="182" y="450" width="44" height="182" rx="16" />
                <rect x="235" y="450" width="44" height="182" rx="16" />
                <ellipse cx="192" cy="634" rx="34" ry="15" />
                <ellipse cx="270" cy="634" rx="34" ry="15" />
              </g>

              <g id={torsoShape}>
                <rect x="216" y="244" width="28" height="44" />
                <path d="M112 308 Q116 276 166 270 L294 270 Q344 276 348 308 Z" />
              </g>

              <g id={handShape}>
                <rect x="-24" y="-12" width="12" height="26" rx="6" transform="rotate(-14 -18 4)" />
                <rect x="-6" y="-16" width="12" height="30" rx="6" />
                <rect x="12" y="-12" width="12" height="26" rx="6" transform="rotate(14 18 4)" />
                <rect x="-28" y="-4" width="56" height="34" rx="14" />
              </g>
            </defs>

            <ellipse cx="230" cy="652" rx="96" ry="6" fill="rgba(0,0,0,0.14)" />

            {/* legs */}
            <use href={`#${legShape}`} fill="#111" stroke="#111" strokeWidth="9" strokeLinejoin="round" />
            <use href={`#${legShape}`} fill={`url(#${legs})`} stroke="none" />

            {/* neck + shoulders */}
            <use href={`#${torsoShape}`} fill="#111" stroke="#111" strokeWidth="9" strokeLinejoin="round" />
            <use href={`#${torsoShape}`} fill={`url(#${skin})`} stroke="none" />

            {/* head: sways gently */}
            <g className="asign__head">
              <path
                d="M230 10 C318 10 372 62 368 126 C364 190 296 258 230 260 C164 258 96 190 92 126 C88 62 142 10 230 10 Z"
                fill={`url(#${skin})`}
                stroke="#111"
                strokeWidth="12"
                strokeLinejoin="round"
              />

              {/* eyes: separate elements, only these blink */}
              <g transform="rotate(28 168 138)">
                <g className="asign__eye">
                  <ellipse cx="168" cy="138" rx="46" ry="26" fill="#0d0d0d" />
                </g>
              </g>
              <g transform="rotate(-28 292 138)">
                <g className="asign__eye">
                  <ellipse cx="292" cy="138" rx="46" ry="26" fill="#0d0d0d" />
                </g>
              </g>

              <path
                d="M212 206 Q230 220 248 206"
                fill="none"
                stroke="#111"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>

            {/* board */}
            <rect className="asign__board" x="6" y="299" width="448" height="170" rx="12" />

            {/* hands holding the board from below */}
            <use href={`#${handShape}`} transform="translate(140 474)" fill="#111" stroke="#111" strokeWidth="9" strokeLinejoin="round" />
            <use href={`#${handShape}`} transform="translate(140 474)" fill={`url(#${skin})`} stroke="none" />
            <use href={`#${handShape}`} transform="translate(320 474)" fill="#111" stroke="#111" strokeWidth="9" strokeLinejoin="round" />
            <use href={`#${handShape}`} transform="translate(320 474)" fill={`url(#${skin})`} stroke="none" />
          </svg>

          {/* content sits inside the board only */}
          <div className="asign__content">{children}</div>
        </div>
      </div>
    </div>
  );
}