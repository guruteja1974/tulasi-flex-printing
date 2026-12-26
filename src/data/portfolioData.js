// `image` is a file name (without .jpg) in src/assets/images/supplied/.
// `filters` lists the filter buttons that show the card.
// `service` (and `item`, its sub-service number) is preselected on the quote page; the flex card
// opens its category page.
export const portfolioItems = [
  { title: 'Banners & Hoardings', image: 'work-flex-1', alt: 'Grand Opening Sale hoarding', filters: ['banners', 'hoardings'], service: 'flex' },
  { title: 'Sign Boards & Fabrication', image: 'pf-signs', alt: 'Lit sign board above a shop window', filters: ['signs'], service: 'signs' },
  { title: 'Wedding & Invitation Printing', image: 'pf-wedding', alt: 'Floral wedding invitation card', filters: ['wedding'], service: 'wedding' },
  { title: 'Brochures & Catalogs', image: 'pf-brochures', alt: 'Company profile brochures', filters: ['brochures'], service: 'digital', item: 1 },
  { title: 'Stickers & Labels', image: 'pf-stickers', alt: 'Roll of printed Tulasi stickers', filters: ['stickers'], service: 'vinyl' },
  { title: 'Standees & Event Prints', image: 'pf-standees', alt: 'Product Launch standee in a lobby', filters: ['standees'], service: 'display' },
  { title: 'Vehicle Branding', image: 'pf-vehicle', alt: 'White van with Tulasi branding', filters: ['stickers'], service: 'vehicle' },
  { title: 'Exhibition & Corporate Prints', image: 'pf-exhibition', alt: 'Exhibition stall with Tulasi branding', filters: ['standees'], service: 'display', item: 3 },
];
