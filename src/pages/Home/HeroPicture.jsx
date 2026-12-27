import PrinterPicture from '../../components/printer/PrinterPicture.jsx';
import PrintingSheet from '../../components/printer/PrintingSheet.jsx';
import { homeSheet } from '../../components/printer/sheet.js';
import { sheetWords } from '../../components/printer/sheetText.js';
import { images } from '../../data/images.js';
import { isReplaced } from '../../data/owner.js';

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

// Outlines in picture pixels: bottles, printer, rolls and floor; and billboard with its lamps and post.
const machineOutline = `
  0,162 25,161 25,132 31,124 31,112 37,111 37,106 41,106 41,111 48,112 48,124 52,128 57,124 57,112 62,111 62,105 69,105 69,111 74,112 74,124 78,128 83,124 83,112 88,111 88,105 94,105 94,111 99,112 99,124 103,126 105,123 105,112 110,111 110,107 116,107 116,111 120,112 120,124 126,130
  126,91 117,91 114,80 115,36 120,28 141,19.5 152,19.5 152,15 165,9 231,16 231,25 441,45.5 448,47 478,50 483,54 495,73 495,93 489,95 479,97 479,128 490,137
  497,138 505,136 505,121 511,117.5 570,121 582,121.5 590,129 592,138 588,146 600,146 607,152 609,162 640,166 640,188 0,188`;
const boardOutline = `
  584,0 584,36 600,41.5 600,127 592,132 592,137 630,139 706,132 706,188 727,188 727,130 848,120 848,108 838,108 838,8 826,6 826,0`;

const cutOut = (outline) => {
  const points = outline.trim().split(/\s+/).map((point) => {
    const [x, y] = point.split(',');
    return `${((x / 865) * 100).toFixed(2)}% ${((y / 188) * 100).toFixed(2)}%`;
  });
  return { clipPath: `polygon(${points.join(',')})` };
};

// The picture (home-hero, three times the size of these coordinates) is one wide strip. Showing it as two overlapping views, the billboard behind and above
// the printer, lets both be larger. Ink flows in, the sheet feeds out and the lamps blink.
export default function HeroPicture() {
  if (isReplaced('home-hero')) return <img className="own-hero" src={images['home-hero']} data-slot="picture:home-hero" alt="" />;
  return (
    <div className="live">
      <div className="view board">
        <div className="strip" style={cutOut(boardOutline)}>
          <PrinterPicture name="home-hero" />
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
      </div>
      <div className="view machine">
        <div className="strip">
          <div style={cutOut(machineOutline)}>
            <PrinterPicture
              name="home-hero"
              alt={`Wide-format printer printing a flex that reads "${sheetWords(homeSheet)}", with ink bottles, rolls and a Tulasi billboard`}
            />
            <PrintingSheet sheet={homeSheet} picture="home-hero" empty="home-hero-empty" />
          </div>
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
        </div>
      </div>
    </div>
  );
}
