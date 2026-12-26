// Lights on the lotus of the shop sign. Each petal lights up in its own colour, one after another.
// Outlines are in pixels of the about-header picture at its original size, 891 × 193.
const petals = [
  ['#ff2a1a', 'M299 56.5C300 64 298 73 295.5 78.5C285 80 273 90 269.5 101L266 106C265 92 267 77 277 67C283 61 291 57 299 56.5z'],
  ['#ffa200', 'M305.5 79C304 96 296 110 281 112C276 112.6 271 112 269 110.5L266.5 108.5C269 96 279 84 290 80.5C296 78.5 302 78 305.5 79z'],
  ['#3dff3a', 'M244.6 85C244 72 248 67.5 252 68.3C255.5 69 258 71 259 73C257.5 80 257.8 88 258 93.5C254 89 249 87 244.6 85z'],
  ['#1493ff', 'M232.3 91C236 87.5 241 87 245 88C252 89.5 257 93 259.5 100C261 105 262.5 108 264 111.5C258 116 250 117.5 246 116C238 113 233.5 104 232.3 91z'],
  ['#ff4fd8', 'M270.3 53C274 56 276.5 62 276.5 67C270 73 266 84 265.5 98L265 108C260 101 257.5 90 258.5 79C259.5 66 264 57 270.3 53z'],
  ['#a63dff', 'M266 114.5C271 116 271.5 123 270 128C268 133 264.5 135.5 261.5 135C257 134 256 128 257 123.5C258 118.5 262 114 266 114.5z'],
];
const STEP_SECONDS = 0.6;

export default function LotusLights() {
  return (
    <div className="lotus" aria-hidden="true">
      {petals.map(([colour, outline], index) => {
        const style = { animationDelay: `${index * STEP_SECONDS}s` };
        return (
          <div key={colour}>
            <svg className="off" viewBox="200 20 140 150" style={style}>
              <path d={outline} fill="#1c0630" />
            </svg>
            <svg className="lit" viewBox="200 20 140 150" style={style}>
              <g fill={colour} stroke={colour} strokeLinejoin="round">
                <path className="far" d={outline} strokeWidth="9" />
                <path className="near" d={outline} strokeWidth="3" />
                <path d={outline} fillOpacity=".5" stroke="#fff" strokeOpacity=".8" strokeWidth=".9" />
              </g>
            </svg>
          </div>
        );
      })}
    </div>
  );
}
