// What each category's "View Details" page shows, keyed by service.
// Long texts are [English, Telugu] pairs. Short labels are plain English, translated in src/i18n/te.js.
// Pictures are file names in src/assets/images/supplied/. To use a real photo, save it over the
// picture of the same name, or put the new name here.
//   title: the part between *stars* is orange
//   features: [icon name in DetailIcons.jsx, label]
//   photos: the pictures of the sub-services, in the order of `items` in services.js
//   materials, finishes: [picture, label]
//   banner: the picture beside the page title, when it is not the hoarding
//   work: [picture, description]
//   products: titled lists of everything offered, shown under the sub-services
//   faqs: [question, answer]
import { weddingProducts } from './weddingProducts.js';

const pictures = (key, count, photos = {}) =>
  Array.from({ length: count }, (_, i) => photos[i + 1] ?? `sub-${key}-${i + 1}`);

const RESOLUTION = ['award', 'High-Resolution Printing'];
const TURNAROUND = ['gauge', 'Quick Turnaround'];

export const serviceDetails = {
  flex: {
    title: ['Flex & Banner *Printing*', 'ఫ్లెక్స్ & బ్యానర్ *ప్రింటింగ్*'],
    subtitle: ['Custom Flex Banners for Promotions, Events & Brand Visibility', 'ప్రచారాలు, కార్యక్రమాలు మరియు బ్రాండ్ గుర్తింపు కోసం మీకు నచ్చిన ఫ్లెక్స్ బ్యానర్లు'],
    features: [RESOLUTION, ['rain', 'Weather Resistant'], ['layers', 'Multiple Material Options'], TURNAROUND],
    about: [
      'We specialize in high-quality flex and banner printing for businesses, events, promotions and political campaigns. Our flex prints offer vibrant colors, sharp clarity and long-lasting durability for both indoor and outdoor use.',
      'వ్యాపారాలు, కార్యక్రమాలు, ప్రమోషన్లు మరియు రాజకీయ ప్రచారాల కోసం నాణ్యమైన ఫ్లెక్స్, బ్యానర్ ప్రింటింగ్ చేస్తాము. మా ఫ్లెక్స్ ప్రింట్లు ఆకర్షణీయమైన రంగులు, స్పష్టతతో లోపల, బయట ఎక్కువ కాలం నిలుస్తాయి.',
    ],
    photos: pictures('flex', 7),
    materials: [['mt-flex', 'Normal Flex'], ['mt-star', 'Star Flex'], ['mt-backlit', 'Backlit Flex'], ['mt-mesh', 'Mesh Flex']],
    sizes: ['3 ft × 2 ft', '6 ft × 3 ft', '8 ft × 4 ft', '10 ft × 5 ft', '12 ft × 6 ft', '20 ft × 10 ft'],
    finishes: [['fn-eyelets', 'Eyelets'], ['fn-rope', 'Rope Edging'], ['fn-frame', 'Frame Fitting']],
    work: [['work-flex-1', 'Grand Opening Sale hoarding'], ['work-flex-2', 'Season Offer banner'], ['work-flex-3', 'Farmers Agri Expo hoarding'], ['work-flex-4', 'Election campaign banner'], ['sub-flex-6', 'Shop-opening Banners'], ['showcase', 'Grand Opening Sale hoarding']],
    faqs: [
      [['What is the lifespan of flex printing?', 'ఫ్లెక్స్ ప్రింట్ ఎంత కాలం నిలుస్తుంది?'], ['It depends on the flex, the ink and how much sun and rain it gets. Star flex lasts longer outdoors than normal flex. Tell us how long you need it and we will suggest the right one.', 'ఇది ఫ్లెక్స్ రకం, ఇంక్, ఎండ, వానపై ఆధారపడి ఉంటుంది. బయట సాధారణ ఫ్లెక్స్ కంటే స్టార్ ఫ్లెక్స్ ఎక్కువ కాలం నిలుస్తుంది. ఎంత కాలం కావాలో చెప్పండి, సరైనది సూచిస్తాము.']],
      [['Which material is best for outdoor use?', 'బయట వాడటానికి ఏ మెటీరియల్ మంచిది?'], ['Star flex suits most outdoor boards. Choose backlit flex for boards with lights inside, and mesh flex for windy places.', 'చాలా బయటి బోర్డులకు స్టార్ ఫ్లెక్స్ సరిపోతుంది. లోపల లైట్లు ఉండే బోర్డులకు బ్యాక్‌లిట్ ఫ్లెక్స్, గాలి ఎక్కువగా ఉండే చోట మెష్ ఫ్లెక్స్ ఎంచుకోండి.']],
      [['Can you print in custom sizes?', 'మాకు కావలసిన సైజులో ప్రింట్ చేస్తారా?'], ['Yes. Choose Custom Size in the quote form and enter the width and height in feet or inches.', 'అవును. కొటేషన్ ఫారంలో కస్టమ్ సైజు ఎంచుకుని, వెడల్పు, ఎత్తు అడుగుల్లో లేదా అంగుళాల్లో ఇవ్వండి.']],
      [['Do you provide installation support?', 'ఇన్‌స్టాలేషన్ సహాయం చేస్తారా?'], ['Yes, we can make the frame and fix the banner or hoarding. Tell us the place and height so we can quote for it.', 'అవును, ఫ్రేమ్ తయారు చేసి బ్యానర్ లేదా హోర్డింగ్ బిగిస్తాము. స్థలం, ఎత్తు చెబితే ధర చెబుతాము.']],
    ],
  },
  vinyl: {
    title: ['Vinyl & Sticker *Printing*', 'వినైల్ & స్టిక్కర్ *ప్రింటింగ్*'],
    subtitle: ['Custom Stickers for Products, Vehicles, Walls & Glass', 'ఉత్పత్తులు, వాహనాలు, గోడలు మరియు గాజు కోసం మీకు నచ్చిన స్టిక్కర్లు'],
    features: [RESOLUTION, ['cut', 'Clean Shape Cutting'], ['shield', 'Strong Adhesive'], TURNAROUND],
    about: [
      'We print vinyl stickers in any shape and size, from small product labels to full wall graphics. Choose plain, transparent or frosted vinyl with a gloss or matte finish for shops, homes, offices and vehicles.',
      'చిన్న ఉత్పత్తి లేబుళ్ల నుండి పూర్తి గోడ గ్రాఫిక్స్ వరకు ఏ ఆకారంలో, ఏ సైజులోనైనా వినైల్ స్టిక్కర్లు ప్రింట్ చేస్తాము. షాపులు, ఇళ్లు, ఆఫీసులు, వాహనాల కోసం సాధారణ, పారదర్శక లేదా ఫ్రాస్టెడ్ వినైల్‌ను గ్లాస్ లేదా మ్యాట్ ఫినిష్‌తో ఎంచుకోండి.',
    ],
    photos: pictures('vinyl', 7, { 1: 'pf-stickers', 4: 'srv-vehicle' }),
    materials: [['mt-vinyl', 'Vinyl'], ['mt-clear', 'Transparent Vinyl'], ['mt-frosted', 'Frosted Film'], ['mt-reflective', 'Reflective Vinyl']],
    sizes: ['3 × 3 in', '1 sq ft', '2 ft × 1 ft', '3 ft × 2 ft', '4 ft × 3 ft', '8 ft × 4 ft'],
    finishes: [['fn-gloss', 'Gloss Lamination'], ['fn-matte', 'Matte Lamination'], ['fn-diecut', 'Die Cutting']],
    banner: 'srv-vinyl',
    work: [['work-sticker', 'Vinyl Stickers'], ['pf-stickers', 'Roll of printed Tulasi stickers'], ['pf-vehicle', 'White van with Tulasi branding'], ['work-vinyl-roll', 'Printed vinyl roll'], ['sub-vinyl-3', 'Logo Stickers'], ['sub-vinyl-6', 'Glass Stickers']],
    faqs: [
      [['Are the stickers waterproof?', 'స్టిక్కర్లు నీటిని తట్టుకుంటాయా?'], ['Vinyl itself is water-resistant. For outdoor use we suggest lamination, which protects the print from rain and rubbing.', 'వినైల్ నీటిని తట్టుకుంటుంది. బయట వాడటానికి లామినేషన్ మంచిది; అది వాన, రాపిడి నుండి ప్రింట్‌ను కాపాడుతుంది.']],
      [['Can you cut stickers to a special shape?', 'ప్రత్యేక ఆకారంలో స్టిక్కర్లు కట్ చేస్తారా?'], ['Yes. Choose Die Cutting and we cut around your logo or design.', 'అవును. డై కటింగ్ ఎంచుకోండి; మీ లోగో లేదా డిజైన్ ఆకారంలో కట్ చేస్తాము.']],
      [['Will a sticker damage my wall or vehicle?', 'స్టిక్కర్ వల్ల గోడ లేదా వాహనం పాడవుతుందా?'], ['On sound paint it normally comes off cleanly. Loose or freshly painted surfaces can peel, so tell us about the surface first.', 'మంచి పెయింట్‌పై సాధారణంగా శుభ్రంగా ఊడి వస్తుంది. వదులుగా ఉన్న లేదా కొత్త పెయింట్ ఊడవచ్చు, కాబట్టి ముందుగా మాకు చెప్పండి.']],
      [['Do you paste the stickers too?', 'స్టిక్కర్లు మీరే అంటిస్తారా?'], ['Yes, for walls, glass and vehicles we can paste them for you. Ask for it when you request the quote.', 'అవును, గోడలు, గాజు, వాహనాలకు మేమే అంటిస్తాము. కొటేషన్ అడిగేటప్పుడు చెప్పండి.']],
    ],
  },
  signs: {
    title: ['Sign Boards & *Name Boards*', 'సైన్ బోర్డులు & *నేమ్ బోర్డులు*'],
    subtitle: ['LED, Glow Sign, Acrylic & Name Boards that Get Your Business Noticed', 'మీ వ్యాపారం అందరి దృష్టిలో పడేలా LED, గ్లో సైన్, యాక్రిలిక్ & నేమ్ బోర్డులు'],
    features: [['bulb', 'Bright LED Lighting'], ['rain', 'Weather Resistant'], ['tools', 'Made to Measure'], ['truck', 'Fixing at Site']],
    about: [
      'We design, make and fix sign boards for shops, offices, schools and hospitals. From simple name boards to lit LED and acrylic letters, each board is made to your size so that customers can find you day and night.',
      'షాపులు, ఆఫీసులు, పాఠశాలలు, ఆసుపత్రుల కోసం సైన్ బోర్డులను డిజైన్ చేసి, తయారు చేసి, బిగిస్తాము. సాధారణ నేమ్ బోర్డుల నుండి LED, యాక్రిలిక్ అక్షరాల వరకు ప్రతి బోర్డు మీ సైజుకు తగ్గట్టు తయారవుతుంది; పగలు, రాత్రి కస్టమర్లు మిమ్మల్ని సులభంగా గుర్తిస్తారు.',
    ],
    photos: pictures('signs', 6, { 2: 'quote-signs' }),
    materials: [['mt-acp', 'ACP Sheet'], ['mt-acrylic', 'Acrylic Sheet'], ['mt-led', 'LED Modules'], ['mt-steel', 'Stainless Steel']],
    sizes: ['3 ft × 2 ft', '4 ft × 2 ft', '6 ft × 3 ft', '8 ft × 4 ft', '10 ft × 4 ft', '12 ft × 4 ft'],
    finishes: [['fn-screws', 'Wall Fixing'], ['fn-frame', 'Metal Frame'], ['fn-paint', 'Painted Finish']],
    work: [['quote-signs', 'Lit sign board above a shop window'], ['sub-signs-4', 'Acrylic Boards'], ['sub-signs-1', 'Shop Name Boards'], ['sub-signs-3', 'Glow Sign Boards'], ['sub-signs-5', 'Office Name Boards']],
    faqs: [
      [['Which sign board is best for a shop?', 'షాపుకు ఏ సైన్ బోర్డు మంచిది?'], ['LED or glow sign boards work well for shops open in the evening. ACP with acrylic letters gives a premium look by day.', 'సాయంత్రం తెరిచి ఉండే షాపులకు LED లేదా గ్లో సైన్ బోర్డులు బాగుంటాయి. ACP పై యాక్రిలిక్ అక్షరాలు పగటిపూట ప్రీమియం లుక్ ఇస్తాయి.']],
      [['Do you fix the board at my shop?', 'బోర్డును మా షాపు దగ్గర బిగిస్తారా?'], ['Yes, we can fix it for you. Share a photo of the shop front and its measurements on WhatsApp.', 'అవును, మేమే బిగిస్తాము. షాపు ముందు భాగం ఫోటో, కొలతలు వాట్సాప్‌లో పంపండి.']],
      [['Can the board be in Telugu and English?', 'బోర్డు తెలుగు, ఇంగ్లీష్ రెండింటిలో ఉండవచ్చా?'], ['Yes, we make boards in Telugu, English or both.', 'అవును, తెలుగు, ఇంగ్లీష్ లేదా రెండింటిలోనూ బోర్డులు తయారు చేస్తాము.']],
      [['Can you repair or change an old board?', 'పాత బోర్డును బాగు చేస్తారా లేదా మారుస్తారా?'], ['Often the frame can be reused with a new face or new lights. Send us a photo and we will tell you.', 'చాలాసార్లు పాత ఫ్రేమ్‌కు కొత్త ముఖభాగం లేదా కొత్త లైట్లు వేయవచ్చు. ఫోటో పంపితే చెబుతాము.']],
    ],
  },
  wedding: {
    title: ['Wedding & Event *Printing*', 'పెళ్లి & ఈవెంట్ *ప్రింటింగ్*'],
    subtitle: ['Invitations, Welcome Boards & Backdrops for Your Special Day', 'మీ ప్రత్యేకమైన రోజు కోసం ఆహ్వాన పత్రికలు, స్వాగత బోర్డులు & బ్యాక్‌డ్రాప్‌లు'],
    features: [['heart', 'Personal Designs'], ['award', 'Premium Card Finishes'], ['layers', 'Matching Event Set'], ['clock', 'Ready Before the Date']],
    about: [
      'Make your wedding, engagement or birthday memorable with matching invitations, welcome boards, stage backdrops and selfie frames. We design everything around your names, photos and colors, in Telugu or English.',
      'మీ పెళ్లి, నిశ్చితార్థం, పుట్టినరోజును గుర్తుండిపోయేలా చేసే ఆహ్వాన పత్రికలు, స్వాగత బోర్డులు, స్టేజ్ బ్యాక్‌డ్రాప్‌లు, సెల్ఫీ ఫ్రేమ్‌లు. మీ పేర్లు, ఫోటోలు, రంగులతో తెలుగు లేదా ఇంగ్లీష్‌లో అన్నీ ఒకే తీరులో డిజైన్ చేస్తాము.',
    ],
    photos: pictures('wedding', 7, { 1: 'pf-wedding' }),
    products: weddingProducts,
    materials: [['mt-card', 'Premium Card'], ['mt-textured', 'Textured Card'], ['mt-star', 'Star Flex'], ['mt-fabric', 'Fabric']],
    sizes: ['A5', 'A6', 'Square 6 × 6 in', '6 ft × 4 ft', '10 ft × 8 ft', '20 ft × 10 ft'],
    finishes: [['fn-foil', 'Gold Foil'], ['fn-matte', 'Matte Finish'], ['fn-laser', 'Laser Cutting']],
    work: [['pf-wedding', 'Floral wedding invitation card'], ['sub-wedding-5', 'Engagement Banners'], ['sub-wedding-2', 'Wedding Welcome Boards'], ['sub-wedding-3', 'Stage Backdrops'], ['sub-wedding-4', 'Birthday Banners']],
    faqs: [
      [['How early should I order wedding cards?', 'పెళ్లి పత్రికలు ఎంత ముందుగా ఆర్డర్ చేయాలి?'], ['As early as you can, so there is time for design, corrections and sharing the cards. Tell us the date and we will plan around it.', 'వీలైనంత ముందుగా ఆర్డర్ చేయండి; డిజైన్, సవరణలు, పత్రికలు పంచడానికి సమయం ఉంటుంది. తేదీ చెబితే దానికి తగ్గట్టు ప్లాన్ చేస్తాము.']],
      [['Can I see the design before printing?', 'ప్రింట్ చేసే ముందు డిజైన్ చూడవచ్చా?'], ['Yes. We print only after you check the names, date and place and approve the design.', 'అవును. పేర్లు, తేదీ, స్థలం మీరు సరిచూసి ఆమోదించిన తర్వాతే ప్రింట్ చేస్తాము.']],
      [['Can you print the invitation in Telugu?', 'ఆహ్వాన పత్రిక తెలుగులో ప్రింట్ చేస్తారా?'], ['Yes, in Telugu, English or both.', 'అవును, తెలుగు, ఇంగ్లీష్ లేదా రెండింటిలోనూ.']],
      [['Can the banner and stage match my card?', 'బ్యానర్, స్టేజ్ మా పత్రికకు సరిపోయేలా చేస్తారా?'], ['Yes. Order them together and we use the same design and colors for all of them.', 'అవును. అన్నీ కలిపి ఆర్డర్ చేస్తే ఒకే డిజైన్, రంగులు వాడతాము.']],
    ],
  },
  display: {
    title: ['Display & Promotional *Printing*', 'డిస్‌ప్లే & ప్రమోషనల్ *ప్రింటింగ్*'],
    subtitle: ['Standees, Displays & Exhibition Graphics that Stop the Crowd', 'అందరినీ ఆకట్టుకునే స్టాండీలు, డిస్‌ప్లేలు & ఎగ్జిబిషన్ గ్రాఫిక్స్'],
    features: [RESOLUTION, ['bag', 'Easy to Carry'], ['tools', 'Quick to Set Up'], ['repeat', 'Reusable Stands']],
    about: [
      'Promote your product at shops, malls, exhibitions and events with standees, display boards and flags. They are light, easy to set up and can be used again and again for your next campaign.',
      'షాపులు, మాల్‌లు, ఎగ్జిబిషన్లు, కార్యక్రమాల్లో స్టాండీలు, డిస్‌ప్లే బోర్డులు, జెండాలతో మీ ఉత్పత్తిని ప్రచారం చేయండి. ఇవి తేలికగా ఉంటాయి, సులభంగా అమర్చవచ్చు, మళ్లీ మళ్లీ వాడవచ్చు.',
    ],
    photos: pictures('display', 6, { 1: 'quote-display', 4: 'pf-exhibition' }),
    materials: [['mt-vinyl', 'Vinyl'], ['mt-sunboard', 'Sun Board'], ['mt-star', 'Star Flex'], ['mt-fabric', 'Fabric']],
    sizes: ['5 ft × 2 ft', '6 ft × 2.5 ft', '6 ft × 3 ft', '3 ft × 2 ft', '8 ft × 4 ft', '10 ft × 8 ft'],
    finishes: [['fn-stand', 'Roll-up Stand'], ['fn-gloss', 'Lamination'], ['fn-frame', 'Metal Frame']],
    work: [['pf-standees', 'Product Launch standee in a lobby'], ['pf-exhibition', 'Exhibition stall with Tulasi branding'], ['srv-display', 'Event Expo standees'], ['sub-display-5', 'Product Display Boards'], ['sub-display-6', 'Flags & Promotional Materials']],
    faqs: [
      [['What is the difference between a roll-up and an X-banner?', 'రోల్-అప్, X-బ్యానర్ మధ్య తేడా ఏమిటి?'], ['A roll-up standee pulls out of its own metal base. An X-banner is a print hooked onto a light X-shaped stand and usually costs less.', 'రోల్-అప్ స్టాండీ దాని మెటల్ బేస్ నుండి పైకి వస్తుంది. X-బ్యానర్ తేలికైన X ఆకారపు స్టాండ్‌కు తగిలించే ప్రింట్; సాధారణంగా దీని ధర తక్కువ.']],
      [['Can I change only the print and keep the stand?', 'స్టాండ్ ఉంచి ప్రింట్ మాత్రమే మార్చవచ్చా?'], ['Yes, we can print a new banner for your existing stand. Send us its size.', 'అవును, మీ దగ్గర ఉన్న స్టాండ్‌కు కొత్త బ్యానర్ ప్రింట్ చేస్తాము. దాని సైజు పంపండి.']],
      [['Do you print full exhibition stalls?', 'పూర్తి ఎగ్జిబిషన్ స్టాల్ ప్రింట్ చేస్తారా?'], ['Yes, including the back wall, side panels, counter and standees.', 'అవును, వెనుక గోడ, పక్క ప్యానెళ్లు, కౌంటర్, స్టాండీలతో సహా.']],
      [['Can standees be used outdoors?', 'స్టాండీలను బయట వాడవచ్చా?'], ['They are best indoors because wind can tip them over. For outdoors, flags or framed boards are safer.', 'గాలికి పడిపోవచ్చు కాబట్టి లోపల వాడటం మంచిది. బయటకు జెండాలు లేదా ఫ్రేమ్ బోర్డులు సురక్షితం.']],
    ],
  },
  digital: {
    title: ['Digital & Paper *Printing*', 'డిజిటల్ & పేపర్ *ప్రింటింగ్*'],
    subtitle: ['Visiting Cards, Brochures, Bill Books & Bulk Printing', 'విజిటింగ్ కార్డులు, బ్రోచర్లు, బిల్ బుక్‌లు & బల్క్ ప్రింటింగ్'],
    features: [['award', 'Sharp Text & Colors'], ['layers', 'Wide Paper Choice'], ['stack', 'Small & Bulk Orders'], TURNAROUND],
    about: [
      'From a single poster to thousands of pamphlets, we handle all paper printing for shops, offices, schools and events. Pick the paper, size and finish, and we will help you with the design as well.',
      'ఒక్క పోస్టర్ నుండి వేల కరపత్రాల వరకు షాపులు, ఆఫీసులు, పాఠశాలలు, కార్యక్రమాలకు అన్ని రకాల పేపర్ ప్రింటింగ్ చేస్తాము. పేపర్, సైజు, ఫినిష్ ఎంచుకోండి; డిజైన్‌లో కూడా సహాయం చేస్తాము.',
    ],
    photos: pictures('digital', 9, { 1: 'srv-digital', 2: 'pf-brochures' }),
    materials: [['mt-artpaper', 'Art Paper'], ['mt-card', 'Card (300 GSM)'], ['mt-ncr', 'Bill Book Paper'], ['mt-kraft', 'Kraft Paper']],
    sizes: ['3.5 × 2 in (Card)', 'A6', 'A5', 'A4', 'A3', '12 × 18 in'],
    finishes: [['fn-gloss', 'Lamination'], ['fn-fold', 'Folding'], ['fn-bind', 'Binding & Numbering']],
    work: [['pf-brochures', 'Company profile brochures'], ['srv-digital', 'Tulasi visiting cards'], ['sub-digital-3', 'Pamphlets'], ['sub-digital-5', 'Posters'], ['sub-digital-6', 'Bill Books']],
    faqs: [
      [['What is the minimum quantity?', 'కనీసం ఎన్ని ఆర్డర్ చేయాలి?'], ['Digital prints can start from a small number. For large quantities offset printing brings down the price of each piece.', 'డిజిటల్ ప్రింట్లు తక్కువ సంఖ్యలో కూడా చేయవచ్చు. ఎక్కువ సంఖ్యకు ఆఫ్‌సెట్ ప్రింటింగ్‌తో ఒక్కో దాని ధర తగ్గుతుంది.']],
      [['Which paper is good for visiting cards?', 'విజిటింగ్ కార్డులకు ఏ పేపర్ మంచిది?'], ['A 300 GSM card with matte or gloss lamination is a popular choice.', '300 GSM కార్డు, మ్యాట్ లేదా గ్లాస్ లామినేషన్‌తో ఎక్కువ మంది ఎంచుకుంటారు.']],
      [['Can bill books have my shop name and numbers?', 'బిల్ బుక్‌లో మా షాపు పేరు, నంబర్లు ఉంటాయా?'], ['Yes. Send us your shop name, address, GST number and the starting bill number.', 'అవును. షాపు పేరు, చిరునామా, GST నంబర్, మొదటి బిల్ నంబర్ పంపండి.']],
      [['What file should I send?', 'ఏ ఫైల్ పంపాలి?'], ['PDF, CDR or AI files print best. A large, clear JPG or PNG also works.', 'PDF, CDR లేదా AI ఫైళ్లు ఉత్తమం. పెద్ద, స్పష్టమైన JPG లేదా PNG కూడా సరిపోతుంది.']],
    ],
  },
  vehicle: {
    title: ['Vehicle *Branding*', 'వాహన *బ్రాండింగ్*'],
    subtitle: ['Turn Your Cars, Buses, Autos & Vans into Moving Advertisements', 'మీ కార్లు, బస్సులు, ఆటోలు & వ్యాన్లను కదిలే ప్రకటనలుగా మార్చండి'],
    features: [['award', 'Vibrant Vinyl Prints'], ['rain', 'Weather Resistant'], ['tools', 'Neat Pasting'], ['eye', 'Seen Everywhere']],
    about: [
      'Vehicle branding takes your business name to every street you drive on. We print and paste vinyl graphics for cars, buses, autos and delivery vehicles, from a simple back sticker to a full body wrap.',
      'మీ వాహనం వెళ్లే ప్రతి వీధికీ మీ వ్యాపారం పేరు చేరుతుంది. కార్లు, బస్సులు, ఆటోలు, డెలివరీ వాహనాలకు వెనుక స్టిక్కర్ నుండి పూర్తి బాడీ ర్యాప్ వరకు వినైల్ గ్రాఫిక్స్ ప్రింట్ చేసి అంటిస్తాము.',
    ],
    photos: pictures('vehicle', 4),
    materials: [['mt-vinyl', 'Vinyl'], ['mt-white', 'Cast Vinyl'], ['mt-reflective', 'Reflective Vinyl'], ['mt-film', 'One-way Vision Film']],
    sizes: ['Full Body', 'Half Body', 'Doors Only', 'Back Glass / Panel', 'Bonnet', 'Auto Back'],
    finishes: [['fn-gloss', 'Gloss Lamination'], ['fn-matte', 'Matte Lamination'], ['fn-diecut', 'Cut Letters']],
    work: [['pf-vehicle', 'White van with Tulasi branding'], ['sub-vehicle-4', 'Commercial Vehicle Graphics'], ['sub-vehicle-1', 'Car Branding'], ['sub-vehicle-2', 'Bus Branding'], ['sub-vehicle-3', 'Auto Back Stickers']],
    faqs: [
      [['Does the sticker damage the vehicle paint?', 'స్టిక్కర్ వల్ల వాహనం పెయింట్ పాడవుతుందా?'], ['On original paint in good condition it normally comes off cleanly. Repainted or rusted panels need a check first.', 'మంచి స్థితిలో ఉన్న ఒరిజినల్ పెయింట్‌పై సాధారణంగా శుభ్రంగా ఊడి వస్తుంది. మళ్లీ పెయింట్ వేసిన లేదా తుప్పు పట్టిన భాగాలను ముందుగా చూడాలి.']],
      [['Do I need permission for vehicle advertising?', 'వాహనంపై ప్రకటనకు అనుమతి కావాలా?'], ['Rules differ by vehicle and place, so please check with your local transport (RTA) office before a full wrap.', 'వాహనం, ప్రాంతాన్ని బట్టి నియమాలు మారుతాయి. పూర్తి ర్యాప్ చేయించే ముందు మీ స్థానిక రవాణా (RTA) కార్యాలయంలో తెలుసుకోండి.']],
      [['How do I get a price?', 'ధర ఎలా తెలుస్తుంది?'], ['Send photos of the vehicle from all sides and its model name on WhatsApp.', 'వాహనం అన్ని వైపుల ఫోటోలు, మోడల్ పేరు వాట్సాప్‌లో పంపండి.']],
      [['Can I wash the vehicle after pasting?', 'అంటించిన తర్వాత వాహనం కడగవచ్చా?'], ['Yes, after the sticker has set. Wash gently and keep high-pressure water away from the edges.', 'అవును, స్టిక్కర్ బాగా అంటుకున్న తర్వాత. సున్నితంగా కడగండి; అంచుల దగ్గర ఎక్కువ ఒత్తిడి నీరు వాడకండి.']],
    ],
  },
  boards: {
    title: ['Board *Printing*', 'బోర్డ్ *ప్రింటింగ్*'],
    subtitle: ['Prints on Sunboard, Foam Board, ACP, Flute Board & PVC', 'సన్‌బోర్డ్, ఫోమ్ బోర్డ్, ACP, ఫ్లూట్ బోర్డ్ & PVC పై ప్రింట్లు'],
    features: [RESOLUTION, ['layers', 'Many Board Types'], ['cut', 'Cut to Any Shape'], ['feather', 'Light & Strong']],
    about: [
      'We print on rigid boards that stay flat and look neat on walls, counters and stands. Use them for menus, notices, photo boards, price boards, exhibitions and outdoor signs.',
      'గోడలు, కౌంటర్లు, స్టాండ్లపై చదునుగా, చక్కగా కనిపించే గట్టి బోర్డులపై ప్రింట్ చేస్తాము. మెనూలు, నోటీసులు, ఫోటో బోర్డులు, ధరల బోర్డులు, ఎగ్జిబిషన్లు, బయటి బోర్డులకు వాడవచ్చు.',
    ],
    photos: pictures('boards', 5),
    materials: [['mt-sunboard', 'Sunboard'], ['mt-foam', 'Foam Board'], ['mt-acp', 'ACP Sheet'], ['mt-flute', 'Flute Board'], ['mt-pvc', 'PVC Board']],
    sizes: ['A3', '2 ft × 1 ft', '3 ft × 2 ft', '4 ft × 3 ft', '6 ft × 4 ft', '8 ft × 4 ft'],
    finishes: [['fn-gloss', 'Lamination'], ['fn-diecut', 'Shape Cutting'], ['fn-tape', 'Double-sided Tape']],
    work: [['srv-boards', 'Printing boards'], ['sub-boards-1', 'Sunboard Printing'], ['sub-boards-2', 'Foam Board Printing'], ['sub-boards-4', 'Flute Board Printing'], ['sub-display-5', 'Product Display Boards']],
    faqs: [
      [['Which board should I choose?', 'ఏ బోర్డు ఎంచుకోవాలి?'], ['Foam board and sunboard are good indoors, flute board suits short outdoor use, and ACP suits long-term outdoor boards.', 'లోపల ఫోమ్ బోర్డ్, సన్‌బోర్డ్; కొద్దికాలం బయట వాడటానికి ఫ్లూట్ బోర్డ్; ఎక్కువ కాలం బయట ఉండే బోర్డులకు ACP మంచిది.']],
      [['How thick are the boards?', 'బోర్డుల మందం ఎంత?'], ['Common thicknesses are 3 mm, 5 mm, 8 mm and 12 mm. Bigger boards need more thickness to stay flat.', 'సాధారణంగా 3 mm, 5 mm, 8 mm, 12 mm. పెద్ద బోర్డులు చదునుగా ఉండాలంటే ఎక్కువ మందం కావాలి.']],
      [['Can you cut the board into a shape?', 'బోర్డును ఆకారంలో కట్ చేస్తారా?'], ['Yes, we can cut boards into logos, letters or standing cut-outs.', 'అవును, లోగోలు, అక్షరాలు లేదా నిలబడే కటౌట్లుగా కట్ చేస్తాము.']],
      [['How do I fix the board on a wall?', 'బోర్డును గోడకు ఎలా బిగించాలి?'], ['Light boards can go up with double-sided tape. Heavier ones need screws, which we can fit for you.', 'తేలికైన బోర్డులకు డబుల్-సైడెడ్ టేప్ సరిపోతుంది. బరువైన వాటికి స్క్రూలు కావాలి; మేమే బిగిస్తాము.']],
    ],
  },
  design: {
    title: ['Graphic *Designing*', 'గ్రాఫిక్ *డిజైనింగ్*'],
    subtitle: ['Creative Designs for Print, Business & Social Media', 'ప్రింట్, వ్యాపారం & సోషల్ మీడియా కోసం సృజనాత్మక డిజైన్లు'],
    features: [['pen', 'Original Designs'], ['chat', 'Telugu & English'], ['check', 'Print-Ready Files'], TURNAROUND],
    about: [
      'A good print starts with a good design. Tell us your idea and our designers will turn it into a banner, logo, card or social media post in Telugu or English, ready to print or share.',
      'మంచి ప్రింట్‌కు మంచి డిజైన్ ముఖ్యం. మీ ఆలోచన చెప్పండి; మా డిజైనర్లు దానిని తెలుగు లేదా ఇంగ్లీష్‌లో బ్యానర్, లోగో, కార్డు లేదా సోషల్ మీడియా పోస్ట్‌గా, ప్రింట్ చేయడానికి లేదా షేర్ చేయడానికి సిద్ధంగా తయారు చేస్తారు.',
    ],
    photos: pictures('design', 6, { 2: 'srv-design' }),
    materials: [['mt-print', 'Print-ready PDF'], ['mt-screen', 'JPG / PNG Image'], ['mt-vector', 'Editable CDR / AI File']],
    sizes: ['Visiting Card', 'A4 / A5', 'Square Post', 'Story', 'Banner / Hoarding', 'Logo'],
    finishes: [['fn-proof', 'Design Proof'], ['fn-files', 'All File Formats'], ['mt-print', 'Direct to Print']],
    work: [['srv-design', 'Tulasi logo on a laptop'], ['sub-design-1', 'Banner Designing'], ['sub-design-3', 'Wedding Card Designing'], ['sub-design-6', 'Social Media Posters'], ['pf-brochures', 'Company profile brochures']],
    faqs: [
      [['What do you need to start a design?', 'డిజైన్ మొదలుపెట్టడానికి ఏమి కావాలి?'], ['The text, your logo and photos, the size and any design you like. You can send them all on WhatsApp.', 'రాయాల్సిన విషయం, మీ లోగో, ఫోటోలు, సైజు, మీకు నచ్చిన నమూనా డిజైన్. అన్నీ వాట్సాప్‌లో పంపవచ్చు.']],
      [['Can I ask for changes?', 'మార్పులు అడగవచ్చా?'], ['Yes. We show you the design first and make corrections before it is final.', 'అవును. ముందుగా డిజైన్ చూపించి, ఫైనల్ చేసే ముందు సవరణలు చేస్తాము.']],
      [['Will I get the design file?', 'డిజైన్ ఫైల్ మాకు ఇస్తారా?'], ['Tell us which file you need, such as PDF, JPG or CDR, and we will include it in the quote.', 'PDF, JPG లేదా CDR ఏ ఫైల్ కావాలో చెప్పండి; కొటేషన్‌లో చేరుస్తాము.']],
      [['Do you design without printing?', 'ప్రింటింగ్ లేకుండా డిజైన్ మాత్రమే చేస్తారా?'], ['Yes, you can order only the design, for example for social media.', 'అవును, సోషల్ మీడియా వంటి వాటికి డిజైన్ మాత్రమే ఆర్డర్ చేయవచ్చు.']],
    ],
  },
  gifts: {
    title: ['Customized Gifts & *Merchandise*', 'కస్టమైజ్డ్ గిఫ్టులు & *మర్చండైజ్*'],
    subtitle: ['T-shirts, Mugs, Frames & Corporate Gifts with Your Photo or Logo', 'మీ ఫోటో లేదా లోగోతో టీ-షర్టులు, మగ్‌లు, ఫ్రేమ్‌లు & కార్పొరేట్ గిఫ్టులు'],
    features: [['gift', 'Personal Touch'], ['award', 'Long-Lasting Prints'], ['stack', 'Single & Bulk Orders'], ['heart', 'Gift Packing']],
    about: [
      'Give a gift people will remember. We print photos, names and logos on T-shirts, mugs, frames, albums and bags for birthdays, weddings, school events and company gifts.',
      'ఎప్పటికీ గుర్తుండే బహుమతి ఇవ్వండి. పుట్టినరోజులు, పెళ్లిళ్లు, పాఠశాల కార్యక్రమాలు, కంపెనీ బహుమతుల కోసం టీ-షర్టులు, మగ్‌లు, ఫ్రేమ్‌లు, ఆల్బమ్‌లు, బ్యాగులపై ఫోటోలు, పేర్లు, లోగోలు ప్రింట్ చేస్తాము.',
    ],
    photos: pictures('gifts', 6),
    materials: [['mt-cotton', 'Cotton'], ['mt-ceramic', 'Ceramic'], ['mt-wood', 'Wooden Frame'], ['mt-artpaper', 'Photo Paper']],
    sizes: ['T-shirt S – XXL', 'Mug 11 oz', 'Frame 8 × 12 in', 'Frame 12 × 18 in', 'Album 12 × 18 in', 'Bag 14 × 16 in'],
    finishes: [['fn-heat', 'Heat Transfer Print'], ['fn-sew', 'Embroidery'], ['fn-box', 'Gift Packing']],
    work: [['srv-gifts', 'T-shirt, mug, photo frame and gift box'], ['sub-gifts-1', 'Customized T-shirts'], ['sub-gifts-2', 'Customized Mugs'], ['sub-gifts-3', 'Photo Frames'], ['sub-gifts-5', 'Corporate Gifts']],
    faqs: [
      [['Can I order just one piece?', 'ఒక్కటి మాత్రమే ఆర్డర్ చేయవచ్చా?'], ['Yes, for mugs, frames and T-shirts. The price of each piece comes down on bulk orders.', 'అవును, మగ్‌లు, ఫ్రేమ్‌లు, టీ-షర్టులకు. ఎక్కువ సంఖ్యలో ఆర్డర్ చేస్తే ఒక్కో దాని ధర తగ్గుతుంది.']],
      [['What kind of photo should I send?', 'ఎలాంటి ఫోటో పంపాలి?'], ['A clear original photo. On WhatsApp, send it as a document so that it keeps its quality.', 'స్పష్టమైన ఒరిజినల్ ఫోటో. నాణ్యత తగ్గకుండా వాట్సాప్‌లో డాక్యుమెంట్‌గా పంపండి.']],
      [['Will the print fade after washing?', 'ఉతికితే ప్రింట్ పోతుందా?'], ['Wash T-shirts inside out in cold water and do not iron on the print. This keeps it bright for longer.', 'టీ-షర్టును తిరగేసి చల్లని నీటితో ఉతకండి, ప్రింట్‌పై ఇస్త్రీ చేయకండి. ఇలా చేస్తే రంగు ఎక్కువ కాలం ఉంటుంది.']],
      [['Do you make corporate gift sets?', 'కార్పొరేట్ గిఫ్ట్ సెట్లు చేస్తారా?'], ['Yes. Tell us your budget and quantity and we will suggest a set with your logo.', 'అవును. బడ్జెట్, సంఖ్య చెబితే మీ లోగోతో తగిన సెట్ సూచిస్తాము.']],
    ],
  },
  fabrication: {
    title: ['Fabrication & *Installation*', 'ఫ్యాబ్రికేషన్ & *ఇన్‌స్టాలేషన్*'],
    subtitle: ['Strong Frames, Precise Cutting & Safe Fitting at Your Site', 'బలమైన ఫ్రేమ్‌లు, కచ్చితమైన కటింగ్ & మీ స్థలంలో సురక్షితమైన ఫిట్టింగ్'],
    banner: 'hoarding-plain',
    features: [['shield', 'Strong Frames'], ['cut', 'Precise Cutting'], ['tools', 'Skilled Fitting'], ['truck', 'Work at Your Site']],
    about: [
      'We build the frames and letters that hold your sign in place, then fix them at your site. Our work covers iron frames, flex fitting, acrylic letters, CNC and laser cutting, and complete signboard installation.',
      'మీ బోర్డును నిలబెట్టే ఫ్రేమ్‌లు, అక్షరాలు తయారు చేసి మీ స్థలంలో బిగిస్తాము. ఐరన్ ఫ్రేమ్‌లు, ఫ్లెక్స్ ఫిట్టింగ్, యాక్రిలిక్ అక్షరాలు, CNC, లేజర్ కటింగ్, పూర్తి సైన్‌బోర్డ్ ఇన్‌స్టాలేషన్ చేస్తాము.',
    ],
    photos: pictures('fabrication', 6),
    materials: [['mt-iron', 'Iron (MS) Pipe'], ['mt-steel', 'Stainless Steel'], ['mt-acrylic', 'Acrylic Sheet'], ['mt-mdf', 'MDF / Wood']],
    sizes: ['4 ft × 2 ft', '6 ft × 3 ft', '8 ft × 4 ft', '10 ft × 5 ft', '12 ft × 6 ft', '20 ft × 10 ft'],
    finishes: [['fn-paint', 'Primer & Paint'], ['fn-weld', 'Welding'], ['fn-screws', 'Fixing at Site']],
    work: [['srv-fabrication', 'Welding an iron frame'], ['sub-fabrication-2', 'Flex Frame Fitting'], ['sub-fabrication-3', 'Acrylic Letters'], ['sub-fabrication-6', 'Signboard Installation'], ['quote-signs', 'Lit sign board above a shop window']],
    faqs: [
      [['Do you visit the site to measure?', 'కొలతల కోసం స్థలానికి వస్తారా?'], ['For larger boards we need exact site measurements. Share the location on WhatsApp and we will arrange it with you.', 'పెద్ద బోర్డులకు స్థలం కచ్చితమైన కొలతలు కావాలి. లొకేషన్ వాట్సాప్‌లో పంపండి; మీతో మాట్లాడి ఏర్పాటు చేస్తాము.']],
      [['How do you protect frames from rust?', 'ఫ్రేమ్‌లకు తుప్పు పట్టకుండా ఏమి చేస్తారు?'], ['Iron frames get a primer coat and paint. Stainless steel is a good choice where there is a lot of moisture.', 'ఐరన్ ఫ్రేమ్‌లకు ప్రైమర్, పెయింట్ వేస్తాము. తేమ ఎక్కువగా ఉండే చోట స్టెయిన్‌లెస్ స్టీల్ మంచిది.']],
      [['Can you cut my own design?', 'మా సొంత డిజైన్ కట్ చేస్తారా?'], ['Yes. Send a CDR, AI or DXF file, or a clear picture that we can redraw.', 'అవును. CDR, AI లేదా DXF ఫైల్ పంపండి, లేదా మేము తిరిగి గీయగల స్పష్టమైన చిత్రం పంపండి.']],
      [['Do I need permission for a big hoarding?', 'పెద్ద హోర్డింగ్‌కు అనుమతి కావాలా?'], ['Usually yes. Please check with your municipality or panchayat before the work starts.', 'సాధారణంగా కావాలి. పని మొదలయ్యే ముందు మీ మున్సిపాలిటీ లేదా పంచాయతీలో తెలుసుకోండి.']],
    ],
  },
};
