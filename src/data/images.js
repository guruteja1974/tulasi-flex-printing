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

// Keyed by file name without extension, e.g. images['svc-flex']. The owner's pictures replace the
// ones of the same name.
export const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => {
    const name = path.split('/').pop().replace(/\.\w+$/, '');
    return [name, ownerPicture(owner.pictures[name]) ?? url];
  }),
);

// The owner's own photo of a product, if there is one.
export const productPhoto = (service, item) => ownerPicture(productFile(service, item));
