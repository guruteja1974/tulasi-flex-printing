import Photo from './Photo.jsx';

const boards = (
  <>
    {[['#1fa64a', 27], ['#ffb300', 61], ['#e91e63', 95], ['#1e88e5', 129]].map(([fill, x]) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M58 26l7-4v72l-7 4z" fill="#c9c3d6" />
        <path d="M18 34l40-8v72l-40 4z" fill="#fff" />
        <path d="M23 38l30-6v32l-30 5z" fill={fill} />
        <path d="M23 76l30-3M23 84l20-2" stroke="#b9aecb" strokeWidth="3" />
      </g>
    ))}
  </>
);

const petals = [['#7b2ff7', -64], ['#2f80ed', -32], ['#e91e63', 0], ['#ff7a00', 32], ['#ffc107', 64]];

function Petals({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {petals.map(([fill, angle]) => (
        <path key={angle} d="M0 0C-16-18-14-44 0-62C14-44 16-18 0 0z" fill={fill} transform={`rotate(${angle})`} />
      ))}
    </g>
  );
}

const gifts = (
  <>
    <path d="M34 24l18-8c4 7 16 7 20 0l18 8 9 21-14 6-3-7v52H42V44l-3 7-14-6z" fill="#4b0f73" />
    <Petals x={62} y={70} scale={0.36} />
    <path d="M150 58h14a12 12 0 0 1 0 26h-14" fill="none" stroke="#ff7a00" strokeWidth="7" />
    <rect x="110" y="48" width="42" height="48" rx="5" fill="#fff" />
    <path d="M110 54h42" stroke="#eadff3" strokeWidth="3" />
    <Petals x={131} y={84} scale={0.32} />
    <g transform="translate(10 0)">
      <rect x="182" y="58" width="38" height="38" rx="3" fill="#e91e63" />
      <path d="M178 48h46v12h-46z" fill="#c2185b" />
      <path d="M201 48v48" stroke="#ffd84d" strokeWidth="7" />
      <path d="M201 48c-5-15-20-12-16-4 2 4 9 4 16 4zM201 48c5-15 20-12 16-4-2 4-9 4-16 4z" fill="none" stroke="#ffb300" strokeWidth="4" />
    </g>
  </>
);

const fabrication = (
  <>
    <path d="M22 96V24h92v72M22 42h92M45 24v18M68 24v18M91 24v18" fill="none" stroke="#4a4360" strokeWidth="6" />
    <path d="M22 96l23-54M114 96L91 42" stroke="#8a83a3" strokeWidth="4" />
    <path d="M52 92l13-40h8l13 40H76l-2.5-8h-9L62 92zM67 76h5l-2.5-10z" fill="#ff7a00" />
    <path d="M136 90h84v8h-84z" fill="#4a4360" />
    <path d="M148 80h60v10h-60z" fill="#b9b2cc" />
    <path d="M160 18h34v24h-34z" fill="#4b0f73" />
    <path d="M170 42h14l-4 13h-6z" fill="#6a1fa0" />
    <path d="M177 55v25" stroke="#ff3d00" strokeWidth="3" />
    <path d="M177 80l-14-9M177 80l14-9M177 80l-7-15M177 80l7-15" stroke="#ffb300" strokeWidth="2.5" strokeLinecap="round" />
  </>
);

const drawings = { boards, gifts, fabrication };

// Photo of a service, or a drawing where the design supplied no photo.
export default function ServicePicture({ service }) {
  if (service.image) return <Photo name={service.image} />;
  if (service.key === 'design') {
    return (
      <div className="draw" style={{ background: service.background }}>
        <Photo className="fit" name="flow-design" />
      </div>
    );
  }
  return (
    <div className="draw" style={{ background: service.background }}>
      <svg viewBox="0 0 240 112" aria-hidden="true">{drawings[service.key]}</svg>
    </div>
  );
}
