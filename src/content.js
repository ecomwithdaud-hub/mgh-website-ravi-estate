// All facts, prices and page details live here. To add a property, add a line to LISTINGS;
// its card, its own page and its place in the search all follow from that.

import { LANG, t, translate } from './i18n/index.js';

import { SITE } from './site.js';

export { SITE };
export const PHONES = ['3204154156', '3004154156', '3354154156']; // the first is the main number, used by every call and WhatsApp button
// Social pages: key, name, link, what to show beside it. Icons are in src/icons.jsx, colours in src/style.css (.soc)
export const SOCIALS = [
  ['whatsapp', 'WhatsApp', 'https://wa.me/92' + PHONES[0], '0' + PHONES[0].slice(0, 3) + '-' + PHONES[0].slice(3)],
  ['instagram', 'Instagram', 'https://www.instagram.com/ravi_estate.pk', '@ravi_estate.pk'],
  ['facebook', 'Facebook', 'https://www.facebook.com/p/Ravi-Estate-61566842098280/', 'Ravi Estate'],
  ['tiktok', 'TikTok', 'https://www.tiktok.com/@raviestate.pk', '@raviestate.pk'],
  ['youtube', 'YouTube', 'https://www.youtube.com/@raviestatepk', '@raviestatepk'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/company/ravi-estate/', 'Ravi Estate'],
];
export const OFFICE = '98-D, DHA Phase 8, Broadway Commercial, Lahore';
export const SITE_ADDRESS = '7 KM Mangla Gaddari Road, Mangla Cantt, Jhelum';
// The MGH Pakistan pin on Google Maps, plus code 5J9R+CR Mangla
export const MAP_PIN = '33.16856,73.64206';
export const MAP_QUERY = 'MGH Pakistan, Mangla Gaddari Road, Mangla Cantt, Jhelum';

// Tabs of the property search. Residential covers everything but commercial and open land.
export const TABS = ['All', 'Residential', 'GT Road land', 'Lake View plots', 'Zamindar file', 'Commercial'];
export const TYPES = ['All', 'Lake View plots', 'GT Road land', 'Zamindar file', 'Commercial', 'Planned homes', 'Open land'];
export const SIZES = ['Any size', '4 Marla', '5 Marla', '8 Marla', '10 Marla', '1 Kanal', '2 Kanal'];
export const BUDGETS = [
  [0, 'Any budget'],
  [1000000, 'Up to 10 Lac'],
  [2000000, 'Up to 20 Lac'],
  [3000000, 'Up to 30 Lac'],
];

// price is land cost in rupees; leave it out to show "Ask for price"
// points are the facts a buyer should know; pic says what the picture shows when it is not the land itself
const GT_POINTS = [
  'This land is not on the lake. It is Precincts 3 to 6, on the GT Road.',
  'It covers Moza Bakrala and Moza Lehri, near Al-Qadir University and Mian Jee Hotel.',
  'It is one patch of land, with 2.5 to 3 km of front on the GT Road. The upcoming M-13 motorway is at its other end.',
  'It is undeveloped today. Plot locations are expected in February 2027, and the balloting announcement a few days later.',
  'Your paper is an affidavit file. It must be in your name before the balloting, because open files do not enter it.',
  'You pay the full land cost with the file. After that only development charges remain, paid when possession is announced.',
];
const RESALE_POINTS = [
  'Precincts 1 and 2 are sold out. You buy from an owner who is reselling, when a plot is available.',
  'It is on the ground and ready for possession.',
  'The price is agreed with that owner. We meet the owner and settle it for you.',
  'Some plots still have instalments to pay. We check how many are paid and how many remain before you agree.',
];
const VISION = 'Artist’s impression. Today it is undeveloped land.';
export const LISTINGS = [
  { id: '5-marla-gt-road', title: '5 Marla, GT Road', type: 'GT Road land', size: '5 Marla', price: 950000, img: 'p4b', pic: VISION, about: '5 Marla of undeveloped land at land cost.', points: GT_POINTS },
  { id: '10-marla-gt-road', title: '10 Marla, GT Road', type: 'GT Road land', size: '10 Marla', price: 1750000, img: 'p4a', pic: VISION, about: '10 Marla of undeveloped land at land cost.', points: GT_POINTS },
  { id: '1-kanal-gt-road', title: '1 Kanal, GT Road', type: 'GT Road land', size: '1 Kanal', price: 2760000, img: 'p5a', pic: VISION, about: '1 Kanal of undeveloped land at land cost.', points: GT_POINTS },
  { id: '5-marla-zamindar-file', title: '5 Marla Zamindar file', type: 'Zamindar file', size: '5 Marla', price: 850000, img: 'aerial', about: 'The lowest price on our list. It can be adjusted in any MGH property, under a quota.', points: [
    'These files were issued in 2023 to landowners who sold their land to MGH.',
    'A file can be adjusted at Lake View, on the GT Road land or in commercial.',
    'There is a 10% quota: of every 100 plots given, 10 are for Zamindar files. This is written on the file paper.',
    'Serene Farms also accepts these files, merged towards a farmhouse.',
    'Ask us which plots it can be adjusted against today, before you pay.',
  ] },
  { id: 'commercial-plot-4-marla', title: 'Commercial plot, 4 Marla', type: 'Commercial', size: '4 Marla', img: 'mallview', pic: 'Artist’s impression', ready: true, note: 'Resale only', about: 'Some commercial plots are available in Precinct 2 at Lake View. Bring your own builder, open a franchise or run your own business.', points: RESALE_POINTS },
  { id: 'commercial-plot-8-marla', title: 'Commercial plot, 8 Marla', type: 'Commercial', size: '8 Marla', img: 'night', pic: 'Artist’s impression', ready: true, note: 'Resale only', about: 'Some commercial plots are available in Precinct 2 at Lake View. Bring your own builder, open a franchise or run your own business.', points: RESALE_POINTS },
  { id: 'residential-plot-precinct-1', title: 'Residential plot, Precinct 1', type: 'Lake View plots', sizes: ['2 Kanal'], sizeText: '2 to 8 Kanal, and 13 Kanal', img: 'street', ready: true, note: 'Resale only', about: 'Sold out. Large plots at Lake View sometimes come up for resale, among villas that are already built.', points: RESALE_POINTS },
  { id: 'residential-plot-precinct-2', title: 'Residential plot, Precinct 2', type: 'Lake View plots', sizes: ['5 Marla', '10 Marla', '1 Kanal', '2 Kanal'], sizeText: '5 Marla to 2 Kanal', img: 'p2', pic: 'Artist’s impression', ready: true, note: 'Resale only', about: 'Sold out. Plots at Lake View sometimes come up for resale, in 5 Marla, 10 Marla, 1 Kanal and 2 Kanal.', points: RESALE_POINTS },
  { id: 'luxury-apartments', title: 'Luxury apartments', type: 'Planned homes', img: 'apt', note: 'Planned', about: 'Modern amenities and wide views.' },
  { id: 'mgh-farmhouses', title: 'MGH farmhouses', type: 'Planned homes', img: 'farm', note: 'Planned', about: 'Quiet settings for rest, among green landscapes.' },
  { id: 'open-land', title: 'Open land for societies', type: 'Open land', img: 'hillside', about: 'Open land is available, including land for societies.' },
];

// pic says what the picture shows, when it is not a photo of the precinct itself
export const PRECINCTS = [
  { n: 1, title: 'Precinct 1', area: 'Lake View', line: 'Built villas and large plots, from 2 to 8 Kanal and 13 Kanal. There is no commercial here.', ready: true, img: 'street' },
  { n: 2, title: 'Precinct 2', area: 'Lake View', line: 'Residential plots from 5 Marla to 2 Kanal, and some commercial plots of 4 and 8 Marla.', ready: true, img: 'p2', pic: 'Artist’s impression' },
  { n: 3, title: 'Precinct 3', area: 'GT Road', line: 'Undeveloped land today. Smart homes are planned.', img: 'p4b', pic: 'Artist’s impression' },
  { n: 4, title: 'Precinct 4', area: 'GT Road', line: 'Undeveloped land today. Villas and modern houses are planned.', img: 'p4a', pic: 'Artist’s impression' },
  { n: 5, title: 'Precinct 5', area: 'GT Road', line: 'Undeveloped land today. Designer farmhouses are planned.', img: 'p5b', pic: 'Artist’s impression' },
  { n: 6, title: 'Precinct 6', area: 'GT Road', line: 'Undeveloped land today. A luxury resort is planned.', img: 'p6a', pic: 'Artist’s impression' },
];
export const statusOf = (p) => (p.ready ? 'Sold out, resale only' : 'Undeveloped land');

// The three parts of the project: name, short line, facts, picture, page, button
export const PARTS = [
  ['Lake View', 'Precincts 1 and 2, on Mangla Lake.', ['Pakistan’s first lake view project', 'Sold out, with some plots on resale', 'Some commercial in Precinct 2, none in Precinct 1', 'On the ground, ready for possession'], 'villas', '/properties/residential-plot-precinct-2', 'Ask about resale'],
  ['GT Road', 'Precincts 3, 4, 5 and 6, on the GT Road.', ['2.5 to 3 km of front on the GT Road', '5 Marla, 10 Marla and 1 Kanal', 'Undeveloped land, sold at land cost. The picture is an artist’s impression', 'Covers Moza Bakrala and Moza Lehri', 'Plot locations expected in February 2027'], 'p4b', '/prices', 'See land prices'],
  ['Zamindar file', 'A 5 Marla file for any part of MGH.', ['Issued to landowners who sold their land to MGH', 'Can be adjusted at Lake View, GT Road or commercial', 'Works under a 10% quota', 'The lowest price on our list'], 'aerial', '/properties/5-marla-zamindar-file', 'See the Zamindar file'],
];

export const FACILITIES = [
  ['Parasailing', 'wind'], ['Jet ski', 'wave'], ['Golf club', 'flag'], ['Boating', 'anchor'],
  ['Fishing', 'fish'], ['Horse riding', 'compass'], ['Hospital', 'heart'], ['School', 'book'],
  ['Supermarket', 'bag'], ['Smart homes', 'cpu'], ['Power backup', 'bolt'],
];

export const STEPS = [
  ['Choose', 'Pick a plot or land size here and send it to us on WhatsApp.', 'villas'],
  ['Visit', 'See the site at Mangla and the exact plot, if it is ready.', 'gate'],
  ['Verify', 'Check the file or plot number with the MGH office.', 'street'],
  ['Transfer', 'Get price, charges and terms in writing, then pay and transfer.', 'sunset'],
];

// Any of these can be hidden from the /admin page
const pricesAnswer = () => {
  const found = ['5-marla-zamindar-file', '5-marla-gt-road', '10-marla-gt-road', '1-kanal-gt-road'].map((id) => LISTINGS.find((l) => l.id === id)?.price);
  return found.every(Boolean)
    ? t('A 5 Marla Zamindar file is {0}. GT Road land is {1} for 5 Marla, {2} for 10 Marla and {3} for 1 Kanal. Development charges are separate. Lake View prices are agreed with each owner.', ...found.map(full))
    : 'The Prices page shows the current land cost. Ask about development, transfer and other charges.';
};
export const faqs = () => [
  ['Is all of MGH on the lake?', 'No. Only Precincts 1 and 2 are on Mangla Lake. Precincts 3 to 6 are on the GT Road.'],
  ['Can I still buy at Lake View?', 'Precincts 1 and 2 are sold out. Some plots come up for resale, and Precinct 2 has some commercial available. There is no commercial in Precinct 1.'],
  ['What is GT Road land?', 'Precincts 3 to 6. It is one patch between the GT Road and the upcoming M-13 motorway, with 2.5 to 3 km of front on the GT Road. It is undeveloped land, sold at land cost in 5 Marla, 10 Marla and 1 Kanal. Your paper is an affidavit file, and the plot location is given later.'],
  ['What are the prices?', pricesAnswer()],
  ['What should I check before paying?', 'Check the file or plot with the MGH office. Ask to see the land papers. Get price, charges and transfer terms in writing.'],
  ['When is the balloting?', 'GT Road plot locations are expected in February 2027, and the balloting announcement a few days later. These dates can change.'],
  ['What is an open file?', 'A file that is not yet transferred into the buyer’s name. Open files do not enter the balloting. A file can be transferred up to the day before it, so do it early.'],
  ['What is a Zamindar file?', 'A 5 Marla file issued in 2023 to landowners who sold their land to MGH. It can be adjusted in any MGH property, including commercial, under a 10% quota: of every 100 plots given, 10 are for these files.'],
  ['When do I pay development charges?', 'On GT Road land they are separate from the land cost, and are paid when possession is announced.'],
  ['Where is MGH?', t('Lake View is at {0}. The GT Road land covers Moza Bakrala and Moza Lehri, near Al-Qadir University and Mian Jee Hotel.', t(SITE_ADDRESS))],
];

// News posts from the /admin page: { title, text, date }
export const NEWS = [];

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
  { name: 'Eman Asif', title: 'Marketing Manager', photo: 'team-eman' },
];

// SAMPLE: these three lists are filler. They show on test links only, never on the live site.
export const REVIEWS = [
  ['Client name', 'City', 'A real client review goes here. Two or three sentences about buying through Ravi Estate.'],
  ['Client name', 'City', 'A second review goes here, for example about the site visit.'],
  ['Client name', 'City', 'A third review goes here, for example about the file transfer.'],
];
export const TRUST_STATS = [['00', 'years in business'], ['00', 'families served'], ['00', 'files transferred']];
export const DOCUMENTS = ['Approval letter', 'Dealer authorisation from MGH', 'Office registration'];

// Rupees per unit of money. These are used until the day's rates load (see useRates in overseas.jsx).
export const RATES = { date: '2026-12-29', gbp: 353.02, aed: 75.26, usd: 276.39, sar: 73.7, eur: 294.79 };
export const CURRENCIES = [
  ['gbp', 'UK pound', 'GBP'], ['aed', 'UAE dirham', 'AED'], ['usd', 'US dollar', 'USD'], ['sar', 'Saudi riyal', 'SAR'], ['eur', 'Euro', 'EUR'],
];

// lac and rs are English, for WhatsApp messages to the office. lacs and full are what visitors read.
export const lac = (n) => (n / 100000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' Lac';
export const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US');
export const lacs = (n) => (LANG === 'ur' ? lac(n).replace(' Lac', ' لاکھ') : LANG === 'ar' ? Math.round(n).toLocaleString('en-US') : lac(n));
export const full = (n) => ({ en: 'Rs ', ur: '', ar: '' })[LANG] + Math.round(n).toLocaleString('en-US') + { en: '', ur: ' روپے', ar: ' روبية' }[LANG];
export const short = (n) => ({ en: 'Rs ', ur: '', ar: '' })[LANG] + lacs(n) + { en: '', ur: ' روپے', ar: ' روبية' }[LANG];

// path, menu name, page title, description, share picture
export const PAGES = [
  ['/', 'Home', 'MGH Pakistan, Mangla Lake and GT Road | Ravi Estate', 'Pakistan’s first lake view project, with 2.5 to 3 km of land on the GT Road. 5 Marla from Rs 850,000.', 'cover.jpg'],
  ['/properties', 'Properties', 'Plots and land at MGH Pakistan | Ravi Estate', 'Search resale plots at Lake View, 5 Marla, 10 Marla and 1 Kanal land on the GT Road, and commercial plots.'],
  ['/prices', 'Prices', 'MGH land prices and calculator | Ravi Estate', 'Land cost for GT Road land and Zamindar files, how resale prices work, and a marla to square feet converter.'],
  ['/precincts', 'Precincts', 'The six precincts of MGH Pakistan | Ravi Estate', 'Precincts 1 and 2 are on Mangla Lake and sold out. Precincts 3 to 6 are undeveloped land on the GT Road.'],
  ['/commercial', 'Commercial', 'Commercial plots at MGH Pakistan | Ravi Estate', 'Resale commercial plots of 4 Marla and 8 Marla in Precinct 2, ready for possession.'],
  ['/lifestyle', 'Lifestyle', 'Life beside Mangla Lake | Ravi Estate', 'Boating, golf, horse riding, schools and planned homes at MGH Pakistan.'],
  ['/gallery', 'Gallery', 'MGH Pakistan pictures and video | Ravi Estate', 'Pictures and video of MGH Pakistan.'],
  ['/location', 'Location', 'Where is MGH Pakistan? | Ravi Estate', 'Lake View is on Mangla Lake. The GT Road land covers Moza Bakrala and Moza Lehri.'],
  ['/news', 'News', 'February 2027 balloting | Ravi Estate', 'GT Road plot locations are expected in February 2027, and the balloting announcement a few days later.'],
  ['/guide', 'Buying guide', 'How to buy at MGH Pakistan | Ravi Estate', 'Four steps to buy at MGH, and what to check before you pay.'],
  ['/overseas', 'Overseas buyers', 'Buy at MGH Pakistan from abroad | Ravi Estate', 'MGH land prices in pounds, dirhams and dollars, a video call, and the steps to buy from the UK, UAE or USA.'],
  ['/visit', 'Book a visit', 'Book a site visit at MGH Pakistan | Ravi Estate', 'Pick a day and time to see Lake View and the GT Road land, or book a video call.'],
  ['/about', 'About us', 'About Ravi Estate', 'Ravi Estate deals in all kinds of properties from DHA Phase 8, Lahore.'],
  ['/contact', 'Contact', 'Contact Ravi Estate', 'Call or WhatsApp 0320-4154156, or visit us at 98-D, DHA Phase 8, Broadway Commercial, Lahore.'],
];

export function metaFor(path, lang = LANG) {
  const tr = (s) => translate(lang, s);
  const page = PAGES.find((p) => p[0] === path);
  if (page) return { title: tr(page[2]), description: tr(page[3]), image: page[4] || 'cover.jpg' };
  const l = LISTINGS.find((x) => path === '/properties/' + x.id);
  if (l)
    return {
      title: `${tr(l.title)} | ${tr('MGH Pakistan | Ravi Estate')}`,
      description: `${l.price ? translate(lang, 'Rs {0} land cost.', l.price.toLocaleString('en-US')) + ' ' : ''}${tr(l.about)}`,
      image: 'cover.jpg',
    };
  return { title: tr('Page not found | Ravi Estate'), description: '', image: 'cover.jpg' };
}
export const PATHS = [...PAGES.map((p) => p[0]), ...LISTINGS.map((l) => '/properties/' + l.id)];
