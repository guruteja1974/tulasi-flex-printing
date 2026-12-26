import Photo from './Photo.jsx';

// `glow` names a see-through picture of the same size, laid over the banner picture as pulsing light.

export default function PageBanner({ title, subtitle, image, glow, breadcrumb, className }) {
  return (
    <section className={className ? `pb ${className}` : 'pb'}>
      <svg className="wave l" viewBox="0 0 600 300" preserveAspectRatio="none">
        <path d="M0 230C120 200 160 290 320 300H0z" fill="#ff7a00" />
        <path d="M0 260C100 250 150 300 230 300H0z" fill="#ffb300" />
      </svg>
      <svg
        className="wave"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        style={{ height: '100%', left: 'auto', width: '30%' }}
      >
        <path d="M1440 120C1300 160 1250 250 1080 300H1440z" fill="#ff7a00" />
        <path d="M1440 200C1350 220 1300 280 1220 300H1440z" fill="#ffb300" />
      </svg>
      <div className="w">
        <div>
          {breadcrumb}
          <h1>{title}</h1>
          <div className="uline" />
          <p>{subtitle}</p>
        </div>
        <Photo name={image} overlay={glow} />
      </div>
    </section>
  );
}
