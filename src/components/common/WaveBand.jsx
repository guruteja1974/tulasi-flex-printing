// Purple closing strip with orange and pink waves in the page corners.
export default function WaveBand({ className, children }) {
  return (
    <section className={className ? `more ${className}` : 'more'}>
      <div className="bar">{children}</div>
      <svg className="wv l" viewBox="0 0 226 97" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C70 14 90 78 172 82H0z" fill="#ffb80a" />
        <path d="M0 37C70 46 90 80 226 97H0z" fill="#dd0098" />
        <path d="M0 69C50 69 70 88 112 97H0z" fill="#74008c" />
      </svg>
      <svg className="wv r" viewBox="0 0 226 97" preserveAspectRatio="none" aria-hidden="true">
        <path d="M226 0C156 14 136 78 54 82H226z" fill="#ffb80a" />
        <path d="M226 37C156 46 136 80 0 97H226z" fill="#dd0098" />
        <path d="M226 69C176 69 156 88 114 97H226z" fill="#74008c" />
      </svg>
    </section>
  );
}
