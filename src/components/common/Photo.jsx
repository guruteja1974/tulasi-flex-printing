import { images } from '../../data/images.js';

export default function Photo({ name, alt = '', className }) {
  return (
    <div className={className ? `v3 ${className}` : 'v3'}>
      <img src={images[name]} alt={alt} decoding="async" />
    </div>
  );
}
