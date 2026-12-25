import PrintingSheet from '../../components/printer/PrintingSheet.jsx';
import { homeSheet } from '../../components/printer/sheet.js';
import { sheetWords } from '../../components/printer/sheetText.js';
import { images } from '../../data/images.js';

// Ink tubes from each bottle cap to the machine, in picture pixels.
const tubes = [
  ['#19a9f5', 'M38.5 111C38 66 78 44 119 47'],
  ['#ff1fa8', 'M65.5 110C65 76 90 56 119 57'],
  ['#ffd21f', 'M90.5 109C90 86 102 67 119 67'],
  ['#17131c', 'M113 111C112 98 106 78 119 77'],
];

// Billboard lamps and the light they throw on the board, in picture pixels.
const lamps = [
  [617, 26, 639, 45],
  [658, 18, 679, 36],
  [688, 12.5, 706, 29],
  [724, 6, 741, 20],
];

// Printer picture with ink flowing in, the sheet feeding out and the billboard lamps blinking.
export default function HeroPicture() {
  return (
    <div className="v3 fit live">
      <img
        src={images['services-banner']}
        alt={`Wide-format printer printing a flex that reads "${sheetWords(homeSheet)}", with ink bottles, rolls and a Tulasi billboard`}
      />
      <PrintingSheet sheet={homeSheet} picture="services-banner" empty="home-printer-empty" />
      <svg className="ink" viewBox="0 0 865 188" aria-hidden="true">
        {tubes.map(([colour, path], index) => (
          <g key={colour} fill="none" strokeLinecap="round">
            <path d={path} stroke="#fff" strokeOpacity=".42" strokeWidth="4.6" />
            <path
              className="flow"
              d={path}
              pathLength="100"
              stroke={colour}
              strokeWidth="3"
              style={{ animationDelay: `${index * 0.45}s` }}
            />
            <circle cx="119" cy={47 + index * 10} r="3.2" fill="#2b2140" stroke="#d9d2ee" strokeWidth="1" />
          </g>
        ))}
      </svg>
      {lamps.map(([x, y, boardX, boardY], index) => (
        <span
          key={x}
          className="lamp"
          aria-hidden="true"
          style={{ animationDelay: `${(index % 2) * -1.1}s` }}
        >
          <i style={{ left: `${(x / 865) * 100}%`, top: `${(y / 188) * 100}%` }} />
          <i className="pool" style={{ left: `${(boardX / 865) * 100}%`, top: `${(boardY / 188) * 100}%` }} />
        </span>
      ))}
    </div>
  );
}
