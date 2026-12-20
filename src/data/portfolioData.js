import invitationBoxReference from '../assets/images/reference/services/reference-01.jpg';
import commercialPrintReference from '../assets/images/reference/services/reference-02.jpg';
import flexProductionReference from '../assets/images/reference/services/showcase/flex-printing.jpg';
import storefrontSignageReference from '../assets/images/reference/services/reference-04.jpg';
import merchandiseGiftReference from '../assets/images/reference/services/reference-05.jpg';
import fabricatedSignReference from '../assets/images/reference/services/reference-06.jpg';
import { portfolioReferences } from './homeData.js';

const categories = [
  'Invitations',
  'Signage',
  'Flex & display',
  'Retail branding',
  'Commercial print',
  'Merchandise',
];

export const portfolioData = [
  ...portfolioReferences.map((project, index) => ({
    ...project,
    category: categories[index],
  })),
  {
    title: 'Wedding invitation box concept',
    category: 'Invitations',
    image: invitationBoxReference,
    imageAlt:
      'Illustrative designer reference image of a boxed wedding invitation set; not a verified client project.',
  },
  {
    title: 'Fabricated outdoor signage concept',
    category: 'Signage',
    image: fabricatedSignReference,
    imageAlt:
      'Illustrative designer reference image of a sign fabrication scene; not a verified client project.',
  },
  {
    title: 'Large-format print production concept',
    category: 'Flex & display',
    image: flexProductionReference,
    imageAlt:
      'Illustrative designer reference image of large-format graphics being printed; not a verified client project.',
  },
  {
    title: 'Illuminated retail storefront concept',
    category: 'Retail branding',
    image: storefrontSignageReference,
    imageAlt:
      'Illustrative designer reference image of an illuminated retail storefront; not a verified client project.',
  },
  {
    title: 'Business collateral concept',
    category: 'Commercial print',
    image: commercialPrintReference,
    imageAlt:
      'Illustrative designer reference image of branded business print materials; not a verified client project.',
  },
  {
    title: 'Custom gifting and merchandise concept',
    category: 'Merchandise',
    image: merchandiseGiftReference,
    imageAlt:
      'Illustrative designer reference image of a custom branded gift set; not a verified client project.',
  },
];

export const portfolioCategories = ['All work', ...categories];
