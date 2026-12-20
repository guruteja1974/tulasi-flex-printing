import advertisingImage from '../assets/images/reference/services/showcase/advertising-solutions.jpg';
import digitalImage from '../assets/images/reference/services/showcase/digital-printing.jpg';
import flexImage from '../assets/images/reference/services/showcase/flex-printing.jpg';
import otherImage from '../assets/images/reference/services/showcase/other-printing.jpg';
import quoteImage from '../assets/images/reference/services/showcase/quote-hero.jpg';
import signImage from '../assets/images/reference/services/showcase/sign-boards.jpg';
import weddingImage from '../assets/images/reference/services/showcase/wedding-printing.jpg';
import heroImage from '../assets/images/reference/services/showcase/hero-art.jpg';

export const serviceDetails = [
  {
    id: 'flex-printing',
    quoteServiceId: 'flex-printing',
    title: 'Flex Printing',
    description: 'Large-format prints for promotions, events, storefronts and outdoor branding.',
    about:
      'Create high-visibility graphics for campaigns, celebrations and business displays. Share the intended placement and viewing distance so the artwork, print size and finish can be discussed for your project.',
    options: ['Frontlit display graphics', 'Backlit display graphics', 'Event and promotional banners', 'Custom dimensions'],
    features: ['Large-format artwork support', 'Indoor and outdoor use cases', 'Finishing options discussed per project'],
    materials: ['Frontlit flex', 'Backlit flex', 'Mesh flex', 'Vinyl (subject to availability)'],
    sizes: ['10 ft × 5 ft, 8 ft × 4 ft and 6 ft × 3 ft formats', 'Custom dimensions quoted to requirement', 'Final usable size confirmed before production'],
    images: [
      { src: flexImage, alt: 'Illustrative flex printing billboard design.' },
      { src: heroImage, alt: 'Illustrative large-format print display.' },
      { src: quoteImage, alt: 'Illustrative print-production scene.' },
    ],
  },
  {
    id: 'digital-printing',
    quoteServiceId: 'digital-printing',
    title: 'Digital Printing',
    description: 'Vibrant printed collateral for marketing, business communication and everyday use.',
    about:
      'Prepare short-run and campaign print pieces with a consistent look across your materials. Bring finished artwork or discuss layout requirements, paper choices, quantity and finishing before requesting a quote.',
    options: ['Brochures and flyers', 'Posters and presentation prints', 'Business stationery', 'Custom print sizes and quantities'],
    features: ['Colour-focused artwork reproduction', 'Small and medium-run enquiries', 'Optional folding and finishing discussions'],
    materials: ['Coated art paper', 'Matte paper', 'Gloss paper', 'Card stock (subject to availability)'],
    sizes: ['A4 and A3 formats', '12 in × 18 in', 'Custom dimensions confirmed at quotation'],
    images: [
      { src: digitalImage, alt: 'Illustrative digital-printed brochures and marketing materials.' },
      { src: weddingImage, alt: 'Illustrative printed card stock and stationery.' },
      { src: quoteImage, alt: 'Illustrative printing equipment and production work.' },
    ],
  },
  {
    id: 'advertising-solutions',
    quoteServiceId: 'banners-hoardings',
    title: 'Banners & Hoardings',
    description: 'Outdoor advertising displays designed to make campaign messages easy to see.',
    about:
      'Plan a coordinated outdoor display for a launch, event or local promotion. The final recommendation depends on placement, exposure, artwork, dimensions and any installation requirements.',
    options: ['Outdoor banners', 'Hoarding graphics', 'Event backdrops', 'Standees and promotional displays'],
    features: ['Large-format campaign artwork', 'Options for temporary or longer-term displays', 'Installation needs reviewed separately'],
    materials: ['Frontlit flex', 'Backlit flex', 'Mesh material', 'Printable vinyl (subject to availability)'],
    sizes: ['10 ft × 5 ft and 20 ft × 10 ft display formats', '6 ft × 3 ft banner format', 'Site measurements verified before production'],
    images: [
      { src: advertisingImage, alt: 'Illustrative outdoor advertising billboard.' },
      { src: flexImage, alt: 'Illustrative banner artwork for a promotional display.' },
      { src: heroImage, alt: 'Illustrative large-format branding display.' },
    ],
  },
  {
    id: 'sign-boards',
    quoteServiceId: 'sign-boards',
    title: 'Sign Boards & Fabrication',
    description: 'Business sign concepts and fabrication enquiries for indoor and outdoor spaces.',
    about:
      'Discuss a sign that suits your location, brand and visibility needs. Material, lighting, supports and installation are confirmed after the site and design requirements are reviewed.',
    options: ['Acrylic and layered signs', 'ACP sign boards', 'LED-lit sign concepts', 'Custom metal and fabricated signs'],
    features: ['Made-to-measure design discussion', 'Lighting and mounting options reviewed', 'Site details considered before quotation'],
    materials: ['Acrylic', 'Aluminium composite panel', 'Metal', 'Sunboard (subject to availability)'],
    sizes: ['6 ft × 3 ft, 8 ft × 4 ft and 10 ft × 5 ft formats', 'Wall-mounted and freestanding formats', 'Site dimensions confirmed before fabrication'],
    images: [
      { src: signImage, alt: 'Illustrative illuminated business sign board.' },
      { src: advertisingImage, alt: 'Illustrative outdoor business display.' },
      { src: heroImage, alt: 'Illustrative branded display installation.' },
    ],
  },
  {
    id: 'wedding-printing',
    quoteServiceId: 'wedding-printing',
    title: 'Wedding & Invitation Printing',
    description: 'Invitation suites and event stationery tailored to your celebration.',
    about:
      'Bring your invitation artwork or share the event style, quantity and schedule to discuss a coordinated stationery set. Paper, finishes, proofs and production timing should be confirmed before placing an order.',
    options: ['Wedding invitations and inserts', 'Save-the-date cards', 'Thank-you and event cards', 'Matching stationery sets'],
    features: ['Personalised artwork and wording', 'Multiple-piece suite planning', 'Proof and finishing details confirmed before print'],
    materials: ['Coated and uncoated card', 'Textured card stock', 'Matte or gloss finishes', 'Specialty finishes subject to availability'],
    sizes: ['5 in × 7 in', 'A5 and A4 formats', 'Custom sizes available for quotation'],
    images: [
      { src: weddingImage, alt: 'Illustrative wedding invitation design.' },
      { src: digitalImage, alt: 'Illustrative printed card and paper materials.' },
      { src: quoteImage, alt: 'Illustrative print-production scene.' },
    ],
  },
  {
    id: 'other-printing',
    quoteServiceId: 'other-prints',
    title: 'Other Printing Services',
    description: 'A range of custom print enquiries for labels, stickers, vinyl and event displays.',
    about:
      'If your requirement does not fit a standard print category, share the intended use, surface, size and quantity. The team can review the specification and confirm material suitability and production availability.',
    options: ['Stickers and labels', 'Vinyl graphics', 'Cut-outs and standees', 'Event backdrops and display pieces'],
    features: ['Custom shapes and sizes discussed', 'Surface and application requirements reviewed', 'Material suitability confirmed per project'],
    materials: ['Adhesive paper', 'Printable vinyl', 'Laminated vinyl', 'Display board (subject to availability)'],
    sizes: ['12 in × 18 in and A3 formats', '10 ft × 5 ft display format', 'Custom cut sizes confirmed at quotation'],
    images: [
      { src: otherImage, alt: 'Illustrative rolls of colourful printing vinyl.' },
      { src: digitalImage, alt: 'Illustrative printed paper and display materials.' },
      { src: heroImage, alt: 'Illustrative large-format print display.' },
    ],
  },
];

export const serviceDetailsById = new Map(
  serviceDetails.map((service) => [service.id, service]),
);
