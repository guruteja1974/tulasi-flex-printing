const files = import.meta.glob('../assets/images/supplied/*.{jpg,webp}', {
  eager: true,
  import: 'default',
});

// Keyed by file name without extension, e.g. images['svc-flex'].
export const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
);
