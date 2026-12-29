// All facts, prices and page details live here. To add a property, add a line to LISTINGS;
// its card, its own page and its place in the search all follow from that.

export const SITE = 'https://mgh-website-ravi-estate.vercel.app';
export const PHONES = ['3004154156', '3204154156', '3354154156'];
export const OFFICE = '98-D, DHA Phase 8, Broadway Commercial, Lahore';
export const SITE_ADDRESS = '7 KM Mangla Gaddari Road, Mangla Cantt, Jhelum';
export const MAP_QUERY = 'MGH Pakistan, Mangla Gaddari Road, Mangla Cantt, Jhelum';

export const TYPES = ['All', 'Plot files', 'Ready plots', 'Commercial', 'Planned homes', 'Open land'];
export const SIZES = ['Any size', '4 Marla', '5 Marla', '8 Marla', '10 Marla', '1 Kanal'];
export const BUDGETS = [
  [0, 'Any budget'],
  [1000000, 'Up to 10 Lac'],
  [2000000, 'Up to 20 Lac'],
  [3000000, 'Up to 30 Lac'],
];

// price is land cost in rupees; leave it out to show "Ask for price"
export const LISTINGS = [
  { id: '5-marla-zamindar-file', title: '5 Marla Zamindar File', type: 'Plot files', size: '5 Marla', price: 850000, img: 'cove', about: 'The lowest priced way into MGH on our list.' },
  { id: '5-marla-affidavit-file', title: '5 Marla Affidavit File', type: 'Plot files', size: '5 Marla', price: 950000, img: 'villas', about: 'A 5 Marla residential file on affidavit.' },
  { id: '10-marla-affidavit-file', title: '10 Marla Affidavit File', type: 'Plot files', size: '10 Marla', price: 1750000, img: 'sunset', about: 'Balloting for 10 Marla is expected in February 2027.' },
  { id: '1-kanal-affidavit-file', title: '1 Kanal Affidavit File', type: 'Plot files', size: '1 Kanal', price: 2760000, img: 'aerial', about: 'Balloting for 1 Kanal is expected in February 2027.' },
  { id: 'residential-plot-precinct-1', title: 'Residential plot, Precinct 1', type: 'Ready plots', img: 'street', note: 'Plots ready', about: 'Precinct 1 has residential plots ready. Confirm the exact plot number on site.' },
  { id: 'commercial-plot-4-marla', title: 'Commercial plot, 4 Marla', type: 'Commercial', size: '4 Marla', img: 'mallview', about: 'Space for retail, dining and offices. Precinct 1 has ready commercial plots.' },
  { id: 'commercial-plot-8-marla', title: 'Commercial plot, 8 Marla', type: 'Commercial', size: '8 Marla', img: 'night', about: 'Space for retail, dining and offices. Precinct 1 has ready commercial plots.' },
  { id: 'commercial-plot-1-kanal', title: 'Commercial plot, 1 Kanal', type: 'Commercial', size: '1 Kanal', img: 'boats', about: 'Space for retail, dining and offices. Precinct 1 has ready commercial plots.' },
  { id: 'luxury-apartments', title: 'Luxury apartments', type: 'Planned homes', img: 'apt', note: 'Planned', about: 'Modern amenities and wide views.' },
  { id: 'mgh-farmhouses', title: 'MGH farmhouses', type: 'Planned homes', img: 'farm', note: 'Planned', about: 'Quiet settings for rest, among green landscapes.' },
  { id: 'open-land', title: 'Open land for societies', type: 'Open land', img: 'hillside', about: 'Open land is available, including land for societies.' },
];

// pic says what the picture shows, when it is not a photo of the precinct itself
export const PRECINCTS = [
  { n: 1, title: 'Precinct 1', line: 'Serene, peaceful living with a touch of luxury.', ready: true, img: 'street' },
  { n: 2, title: 'Precinct 2', line: 'Nature and luxury, with views of Mangla Lake.', img: 'p2', pic: 'Artist’s impression' },
  { n: 3, title: 'Precinct 3', line: 'Planned smart homes with AI and remote-control features.', img: 'cove', pic: 'Lake view, precinct picture to come' },
  { n: 4, title: 'Precinct 4', line: 'A planned collection of luxury villas and modern houses.', img: 'p4a', pic: 'Artist’s impression' },
  { n: 5, title: 'Precinct 5', line: 'Planned designer farmhouses with dense plantation around them.', img: 'p5b', pic: 'Artist’s impression' },
  { n: 6, title: 'Precinct 6', line: 'Planned international-style luxury resort.', img: 'p6a', pic: 'Artist’s impression' },
];

export const FACILITIES = [
  ['Parasailing', 'wind'], ['Jet ski', 'wave'], ['Golf club', 'flag'], ['Boating', 'anchor'],
  ['Fishing', 'fish'], ['Horse riding', 'compass'], ['Hospital', 'heart'], ['School', 'book'],
  ['Supermarket', 'bag'], ['Smart homes', 'cpu'], ['Power backup', 'bolt'],
];

export const STEPS = [
  ['Choose', 'Pick a file or plot here and send it to us on WhatsApp.', 'villas'],
  ['Visit', 'See the site at Mangla and the exact plot, if it is ready.', 'gate'],
  ['Verify', 'Check the file or plot number with the MGH office.', 'street'],
  ['Transfer', 'Get price, charges and terms in writing, then pay and transfer.', 'sunset'],
];

export const FAQS = [
  ['Which plots are ready?', 'Residential and commercial plots in Precinct 1. Confirm the exact plot number on site. Precincts 2 to 6 are under development.'],
  ['What files are available?', 'Zamindar file in 5 Marla. Affidavit files in 5 Marla, 10 Marla and 1 Kanal.'],
  ['What are the prices?', '5 Marla files start at Rs 850,000, 10 Marla is Rs 1,750,000 and 1 Kanal is Rs 2,760,000. This is land cost only. Ask about development, transfer and other charges.'],
  ['What should I check before paying?', 'Verify the file or plot with the MGH office, and get price, charges and transfer terms in writing before paying.'],
  ['Where is MGH?', SITE_ADDRESS + '. It is about 100 km from Islamabad and 200 km from Lahore.'],
  ['When is the balloting?', 'Balloting and location for 10 Marla and 1 Kanal are expected to be revealed in February 2027.'],
];

export const GALLERY = [
  ['lake', 'Villas overlooking Mangla Lake', 'Lake'],
  ['villas', 'Rows of villas with terracotta roofs', 'Homes'],
  ['entrance', 'The domed entrance gate, from our video', 'Entrance'],
  ['sunset', 'Villas at sunset', 'Homes'],
  ['cove', 'Homes above the water', 'Lake'],
  ['gate', 'MGH entrance gate', 'Entrance'],
  ['night', 'Lakeside at night, artist’s impression', 'Vision'],
  ['aerial', 'MGH homes between green hills and the lake', 'Homes'],
  ['boats', 'Evening on the water, from our video', 'Vision'],
  ['hillside', 'Villas on the hillside', 'Homes'],
  ['street', 'Road through the villas', 'Homes'],
  ['farm', 'Farmhouse vision', 'Vision'],
  ['apt', 'Apartment vision', 'Vision'],
  ['dam', 'Mangla Dam', 'Lake'],
  ['p4a', 'Villa vision, Precinct 4', 'Vision'],
  ['p4b', 'Modern houses vision, Precinct 4', 'Vision'],
  ['p5a', 'Farmhouse vision, Precinct 5', 'Vision'],
  ['p5b', 'Farmhouse pool vision, Precinct 5', 'Vision'],
  ['p6a', 'Resort vision, Precinct 6', 'Vision'],
];

// The team on the About page, in this order. photo is a name in public/assets; phone is optional.
export const TEAM = [
  { name: 'M Nawaz Lashari', title: 'CEO', photo: 'team-nawaz', phone: '3004154156' },
  { name: 'M Daud Ali Lashari', title: 'Managing Director', photo: 'team-daud', phone: '3204154156' },
  { name: 'Malik Abdur-Rahman', title: 'GM Sales', photo: 'team-malik', phone: '3146365550' },
  { name: 'Bilal Shah', title: 'GM Technical Operations', photo: 'team-bilal', phone: '3258166829' },
  { name: 'Eman Asif', title: 'Marketing Manager', avatar: '/assets/avatar-female.svg' },
];

// SAMPLE: these three lists are filler. They show on test links only, never on the live site.
export const REVIEWS = [
  ['Client name', 'City', 'A real client review goes here. Two or three sentences about buying through Ravi Estate.'],
  ['Client name', 'City', 'A second review goes here, for example about the site visit.'],
  ['Client name', 'City', 'A third review goes here, for example about the file transfer.'],
];
export const TRUST_STATS = [['00', 'years in business'], ['00', 'families served'], ['00', 'files transferred']];
export const DOCUMENTS = ['Approval or NOC', 'Dealer authorisation from MGH', 'Office registration'];

export const lac = (n) => (n / 100000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' Lac';
export const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US');

// path, menu name, page title, description, share picture
export const PAGES = [
  ['/', 'Home', 'MGH Pakistan, Mangla Lake | Ravi Estate', 'Plots, files and commercial property at MGH Pakistan, Mangla Lake. 5 Marla from Rs 850,000 land cost.', 'cover.jpg'],
  ['/properties', 'Properties', 'Plots and files at MGH Pakistan | Ravi Estate', 'Search 5 Marla, 10 Marla and 1 Kanal files, ready plots and commercial plots at MGH Pakistan.'],
  ['/prices', 'Prices', 'MGH file prices and land calculator | Ravi Estate', 'Land cost for every MGH file, with a cost calculator and a marla to square feet converter.'],
  ['/precincts', 'Precincts', 'The six precincts of MGH Pakistan | Ravi Estate', 'Precinct 1 has plots ready. See what is planned for Precincts 2 to 6 beside Mangla Lake.'],
  ['/commercial', 'Commercial', 'Commercial plots at MGH Pakistan | Ravi Estate', 'Commercial plots in 4 Marla, 8 Marla and 1 Kanal, with ready plots in Precinct 1.'],
  ['/lifestyle', 'Lifestyle', 'Life beside Mangla Lake | Ravi Estate', 'Boating, golf, horse riding, schools and planned homes at MGH Pakistan.'],
  ['/gallery', 'Gallery', 'MGH Pakistan pictures and video | Ravi Estate', 'Pictures and video of MGH Pakistan at Mangla Lake.'],
  ['/location', 'Location', 'Where is MGH Pakistan? | Ravi Estate', 'Mangla Gaddari Road, Mangla Cantt, Jhelum. About 100 km from Islamabad and 200 km from Lahore.'],
  ['/news', 'News', 'February 2027 balloting | Ravi Estate', 'Balloting and location for 10 Marla and 1 Kanal are expected in February 2027.'],
  ['/guide', 'Buying guide', 'How to buy at MGH Pakistan | Ravi Estate', 'Four steps to buy a file or plot at MGH, and what to check before you pay.'],
  ['/about', 'About us', 'About Ravi Estate', 'Ravi Estate deals in all kinds of properties from DHA Phase 8, Lahore.'],
  ['/contact', 'Contact', 'Contact Ravi Estate', 'Call or WhatsApp 0300-4154156, or visit us at 98-D, DHA Phase 8, Broadway Commercial, Lahore.'],
];

export function metaFor(path) {
  const page = PAGES.find((p) => p[0] === path);
  if (page) return { title: page[2], description: page[3], image: page[4] || 'cover.jpg' };
  const l = LISTINGS.find((x) => path === '/properties/' + x.id);
  if (l)
    return {
      title: `${l.title} at MGH Pakistan | Ravi Estate`,
      description: `${l.price ? rs(l.price) + ' land cost. ' : ''}${l.about}`,
      image: 'cover.jpg',
    };
  return { title: 'Page not found | Ravi Estate', description: '', image: 'cover.jpg' };
}
export const PATHS = [...PAGES.map((p) => p[0]), ...LISTINGS.map((l) => '/properties/' + l.id)];
