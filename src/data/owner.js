import owner from './owner.json' with { type: 'json' };

// What the owner has changed from the site itself: contact details, pictures and product photos.
export { owner };

const replaced = (group, name) => Object.hasOwn(group, name);

// True when the owner has put their own photo in the place of a picture of the design. Lights and
// moving paper that were drawn for the old picture are then left out.
export const isReplaced = (name) => replaced(owner.pictures, name);
export const productFile = (service, item) => {
  const name = `${service}/${item}`;
  return replaced(owner.products, name) ? owner.products[name] : null;
};
