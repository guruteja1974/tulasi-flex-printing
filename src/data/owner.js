import owner from './owner.json' with { type: 'json' };

// What the owner has changed from the site itself: contact details, pictures and product photos.
export { owner };

const replaced = (group, name) => Object.hasOwn(group, name);

// True when the owner has put their own photo in the place of a picture of the design. Lights and
// moving paper that were drawn for the old picture are then left out.
export const isReplaced = (name) => replaced(owner.pictures, name);
// The same for a slot of the owner service, such as "picture:srv-flex" or "product:flex/<item>".
export const isOwnSlot = (slot) => {
  const at = slot.indexOf(':');
  return replaced(slot.slice(0, at) === 'picture' ? owner.pictures : owner.products, slot.slice(at + 1));
};
// The items of a product list after the owner's changes. `list` is "<service>/<English title>".
export const shownItems = (lists, list, items) => {
  const { added = [], removed = [] } = lists[list] ?? {};
  return [...items.filter(([name]) => !removed.includes(name)), ...added];
};
export const productFile = (service, item) => {
  const name = `${service}/${item}`;
  return replaced(owner.products, name) ? owner.products[name] : null;
};
