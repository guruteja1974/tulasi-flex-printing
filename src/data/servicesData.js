import { homeServices } from './homeData.js';

const serviceDetails = [
  {
    overview:
      'Plan large-format flex graphics for events, promotions, and brand displays.',
    options: ['Frontlit and backlit display graphics', 'Event banners', 'Custom dimensions'],
  },
  {
    overview:
      'Discuss digital prints such as brochures, posters, and business collateral.',
    options: ['Brochures and flyers', 'Posters', 'Business print collateral'],
  },
  {
    overview:
      'Plan banners and outdoor hoardings around the display location and dimensions.',
    options: ['Outdoor banners', 'Hoarding graphics', 'Event backdrops'],
  },
  {
    overview:
      'Review signage, lighting, support, and installation requirements for a site.',
    options: ['Storefront signs', 'Dimensional lettering', 'Directional displays'],
  },
  {
    overview:
      'Discuss invitation and event-stationery formats, paper, quantity, and finishing.',
    options: ['Invitations and inserts', 'Event cards', 'Matching stationery'],
  },
  {
    overview:
      'Share requirements for stickers, labels, vinyl, or other custom print projects.',
    options: ['Stickers and labels', 'Vinyl graphics', 'Custom display pieces'],
  },
];

export const servicesData = homeServices.map((service, index) => ({
  ...service,
  ...serviceDetails[index],
  number: String(index + 1).padStart(2, '0'),
}));
