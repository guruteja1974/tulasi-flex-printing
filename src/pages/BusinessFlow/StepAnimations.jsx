// Moving parts laid over the pictures of two steps. The pictures themselves are not changed, and
// the parts are hidden for visitors who ask for reduced motion.

const LOOP = { dur: '9s', repeatCount: 'indefinite' };

// The picture inside the screen: mountains, sun, then shading, in the order they are sketched.
const MOUNTAINS = 'M79.4 81.2 99.4 53.2Q101 50.6 102.7 53L115.8 68.4 122.8 60.1Q124.8 57.6 126.7 60.1L142.4 81.2H79.4';
const SUN = 'M131.8 45.8A6.7 6.7 0 1 1 118.4 45.8 6.7 6.7 0 1 1 131.8 45.8';
const SHADING = 'M85 79.5 101 56 97 79.5 107.5 62 106 79.5 114 70 115 79.5 124.5 62 124 79.5 131.5 69 132 79.5 137 77';

// [path, first moment, last moment, colour, width]; the moments are parts of the loop.
const strokes = [
  [MOUNTAINS, 0.05, 0.3, '#5b0a86', 1.1],
  [SUN, 0.34, 0.44, '#e98300', 1.1],
  [SHADING, 0.48, 0.66, '#8d1fb5', 0.9],
];

export function DesignSketch() {
  return (
    <svg className="step-play" viewBox="0 0 216 129" aria-hidden="true">
      <defs>
        <linearGradient id="sketch-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#feefce" />
          <stop offset="1" stopColor="#fcf7f8" />
        </linearGradient>
      </defs>
      {/* Clean paper hides the finished drawing, then fades to show it in colour. */}
      <g>
        <rect x="77.9" y="31" width="65.8" height="51.6" rx="1.5" fill="url(#sketch-paper)" />
        {strokes.map(([path, from, to, colour, width]) => (
          <path
            key={path}
            d={path}
            pathLength="1"
            fill="none"
            stroke={colour}
            strokeWidth={width}
            strokeLinejoin="round"
            strokeDasharray="1 2"
            strokeDashoffset="1.02"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="1.02;1.02;0;0"
              keyTimes={`0;${from};${to};1`}
              {...LOOP}
            />
          </path>
        ))}
        <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.7;0.78;0.96;1" {...LOOP} />
      </g>
      {strokes.map(([path, from, to]) => (
        <g key={path} opacity="0">
          <Pencil />
          <animateMotion
            path={path}
            calcMode="linear"
            keyPoints="0;0;1;1"
            keyTimes={`0;${from};${to};1`}
            {...LOOP}
          />
          <animate
            attributeName="opacity"
            values="0;1;0"
            keyTimes={`0;${from - 0.02};${to + 0.02}`}
            calcMode="discrete"
            {...LOOP}
          />
        </g>
      ))}
    </svg>
  );
}

// Its tip is at 0,0.
function Pencil() {
  return (
    <g transform="rotate(38)">
      <path d="M0 0-2.6-6.5H2.6z" fill="#ffe2b8" />
      <path d="M0 0-.9-2.3H.9z" fill="#2a1458" />
      <path d="M-2.6-6.5H2.6V-24H-2.6z" fill="#ff9a1f" />
      <path d="M.7-6.5H2.6V-24H.7z" fill="#e27400" />
      <path d="M-2.6-24H2.6V-27.5Q0-29.5-2.6-27.5z" fill="#e5273f" />
    </g>
  );
}

// Spokes on the van's plain white hubs, so that the turning can be seen.
export function VanWheels() {
  return (
    <svg className="step-play" viewBox="0 0 216 129" aria-hidden="true">
      {[71.2, 168.6].map((x) => (
        <g key={x} transform={`translate(${x} 106.1)`}>
          <g className="wheel">
            <path d="M0-5.4V5.4M-4.7-2.7 4.7 2.7M-4.7 2.7 4.7-2.7" stroke="#8a6bb0" strokeWidth="1.3" strokeLinecap="round" />
            <circle r="1.9" fill="#2a1458" />
          </g>
        </g>
      ))}
    </svg>
  );
}
