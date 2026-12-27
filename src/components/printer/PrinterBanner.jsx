import { isReplaced } from '../../data/owner.js';
import PrinterPicture from './PrinterPicture.jsx';
import PrintingSheet from './PrintingSheet.jsx';
import { sheetWords } from './sheetText.js';

// Full-width banner whose printer feeds out its printed sheet.
// `name` selects <name>-header.jpg and <name>-printer-empty.jpg (the printer without paper).
export default function PrinterBanner({ name, sheet, title, subtitle }) {
  const { image } = sheet;

  return (
    <section className={`pban ${name}`}>
      <div className="tx">
        <h1>{title}</h1>
        <div className="uline" />
        <p>{subtitle}</p>
      </div>
      <div className={isReplaced(`${name}-header`) ? 'art own' : 'art'} style={{ aspectRatio: `${image.width}/${image.height}` }}>
        <PrinterPicture
          name={`${name}-header`}
          alt={`Wide-format printer printing a flex that reads "${sheetWords(sheet)}", with ink bottles and rolls`}
        />
        <PrintingSheet sheet={sheet} picture={`${name}-header`} empty={`${name}-printer-empty`} />
      </div>
    </section>
  );
}
