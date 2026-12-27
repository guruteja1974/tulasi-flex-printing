import { owner, productFile } from './owner.js';

const files = import.meta.glob('../assets/images/supplied/*.{jpg,webp}', {
  eager: true,
  import: 'default',
});
const ownerFiles = import.meta.glob('../assets/images/owner/*.{jpg,webp}', {
  eager: true,
  import: 'default',
});
const ownerPicture = (file) => ownerFiles[`../assets/images/owner/${file}`];

// The pictures the site was made with, keyed by file name without extension. The owner service never
// changes these files, so each one comes back when the owner deletes their own photo.
export const originals = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
);

// What the site shows, e.g. images['svc-flex']. The owner's pictures replace the originals.
export const images = Object.fromEntries(
  Object.entries(originals).map(([name, url]) => [name, ownerPicture(owner.pictures[name]) ?? url]),
);

// The owner's own photo of a product, if there is one.
export const productPhoto = (service, item) => ownerPicture(productFile(service, item));
