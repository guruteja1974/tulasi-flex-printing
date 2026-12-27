import { images } from '../../data/images.js';
import { isReplaced } from '../../data/owner.js';

// `overlay` names a second picture of the same size that fades in and out over the first.
export default function Photo({ name, overlay, alt = '', className, children }) {
  return (
    <div className={className ? `v3 ${className}` : 'v3'}>
      <img src={images[name]} data-slot={`picture:${name}`} alt={alt} decoding="async" />
      {overlay && !isReplaced(name) && <img className="over" src={images[overlay]} alt="" decoding="async" />}
      {children}
    </div>
  );
}
