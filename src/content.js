// Content for the finder, tools, steps, quick answers and trust sections.
// Everything marked SAMPLE is filler. It shows on test links only, never on the live site.

const host = window.location.hostname;
export const SHOW_SAMPLES =
  host === 'localhost' ||
  (host.endsWith('.vercel.app') && host !== 'mgh-website-ravi-estate.vercel.app');

export const TYPES = ['All', 'Plot files', 'Ready plots', 'Commercial', 'Planned homes', 'Open land'];
export const SIZES = ['Any size', '4 Marla', '5 Marla', '8 Marla', '10 Marla', '1 Kanal'];
export const BUDGETS = [
  [0, 'Any budget'],
  [1000000, 'Up to Rs 1,000,000'],
  [2000000, 'Up to Rs 2,000,000'],
  [3000000, 'Up to Rs 3,000,000'],
];

// price is land cost in rupees; leave it out to show "Ask for price"
export const LISTINGS = [
  { id: 'f5z', title: '5 Marla Zamindar File', type: 'Plot files', size: '5 Marla', price: 850000, img: 'lake' },
  { id: 'f5a', title: '5 Marla Affidavit File', type: 'Plot files', size: '5 Marla', price: 950000, img: 'street' },
  { id: 'f10a', title: '10 Marla Affidavit File', type: 'Plot files', size: '10 Marla', price: 1750000, img: 'g5' },
  { id: 'f1k', title: '1 Kanal Affidavit File', type: 'Plot files', size: '1 Kanal', price: 2760000, img: 'g3' },
  { id: 'r1', title: 'Residential plot, Precinct 1', type: 'Ready plots', img: 'gate', note: 'Plots ready' },
  { id: 'c4', title: 'Commercial plot, 4 Marla', type: 'Commercial', size: '4 Marla', img: 'high' },
  { id: 'c8', title: 'Commercial plot, 8 Marla', type: 'Commercial', size: '8 Marla', img: 'bay' },
  { id: 'c1k', title: 'Commercial plot, 1 Kanal', type: 'Commercial', size: '1 Kanal', img: 'mall' },
  { id: 'apt', title: 'Luxury apartments', type: 'Planned homes', img: 'apt', note: 'Planned' },
  { id: 'farm', title: 'MGH farmhouses', type: 'Planned homes', img: 'farm', note: 'Planned' },
  { id: 'open', title: 'Open land for societies', type: 'Open land', img: 'g4' },
];

export const STEPS = [
  ['Choose', 'Pick a file or plot here and send it to us on WhatsApp.'],
  ['Visit', 'See the site at Mangla and the exact plot, if it is ready.'],
  ['Verify', 'Check the file or plot number with the MGH office.'],
  ['Transfer', 'Get price, charges and terms in writing, then pay and transfer.'],
];

export const ANSWERS = [
  ['What are the prices?', '5 Marla files start at Rs 850,000, 10 Marla is Rs 1,750,000 and 1 Kanal is Rs 2,760,000. This is land cost only.'],
  ['Which plots are ready?', 'Residential and commercial plots in Precinct 1. Precincts 2 to 6 are under development.'],
  ['Where is MGH?', '7 KM Mangla Gaddari Road, Mangla Cantt, Jhelum. It is about 100 km from Islamabad and 200 km from Lahore.'],
  ['When is the balloting?', 'Balloting for 10 Marla and 1 Kanal is expected in February 2027.'],
];

// SAMPLE: replace with real client reviews, with their permission
export const REVIEWS = [
  ['Client name', 'City', 'A real client review goes here. Two or three sentences about buying through Ravi Estate.'],
  ['Client name', 'City', 'A second review goes here, for example about the site visit.'],
  ['Client name', 'City', 'A third review goes here, for example about the file transfer.'],
];

// SAMPLE: replace 00 with real figures
export const TRUST_STATS = [
  ['00', 'years in business'],
  ['00', 'families served'],
  ['00', 'files transferred'],
];

// SAMPLE: replace with real document names and scans
export const DOCUMENTS = ['Approval or NOC', 'Dealer authorisation from MGH', 'Office registration'];
