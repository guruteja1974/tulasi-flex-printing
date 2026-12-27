const files = import.meta.glob('./samples/*.js', { import: 'default' });

// The pictures and details of one service's products, keyed by their English names.
export default function loadSamples(service) {
  return files[`./samples/${service}.js`]();
}
