const img = (n) => `/images/${n}.jpg`;

export const SERVICES = [
  {
    key: 'sales',
    title: 'Vehicle Sales',
    kicker: 'Buy',
    text: 'Clean US-imported and pre-owned cars, inspected and ready. Car swap and car finance available.',
    photo: img('lot-rows'),
    cta: { label: 'View inventory', to: '/inventory' },
  },
  {
    key: 'rentals',
    title: 'Rentals',
    kicker: 'Drive',
    text: 'Self-drive or with a driver, by the day or the week. Sedans, SUVs and buses for every plan.',
    photo: img('lexus-lx-white'),
    cta: { label: 'Book a rental', hash: 'book' },
  },
  {
    key: 'chauffeur',
    title: 'Chauffeur Service',
    kicker: 'Ride',
    text: 'Professional drivers for airport runs, weddings, corporate days and daily commutes across Lagos.',
    photo: img('tuxedo-car'),
    cta: { label: 'Book a chauffeur', hash: 'book' },
  },
];

export const OCCASIONS = [
  { key: 'airport', label: 'Airport pickup', text: 'Flight tracked, driver waiting at arrivals, luggage handled. Murtala Muhammed or anywhere you land.', photo: img('merc-black-sedan') },
  { key: 'events', label: 'Weddings & events', text: 'Decorated cars, coordinated convoys and drivers in suits. Arrive like the moment deserves.', photo: img('wedding-merc') },
  { key: 'corporate', label: 'Corporate', text: 'Executive sedans and SUVs for meetings, visiting guests and company events, billed simply.', photo: img('chauffeur-driving') },
  { key: 'commute', label: 'Daily commute', text: 'Skip the Lagos stress. A reliable driver for your weekday runs: work, school, errands.', photo: img('city-traffic') },
];

export const FLEET = ['Executive sedan', 'Luxury SUV', 'Toyota SUV', 'Bus / van (events)', 'Wedding car'];

export const TRUST = ['US imports', 'Car swap', 'Car finance', 'Certified dealer', 'Lagos-based'];

export const PREORDER_STEPS = [
  { title: 'Choose your car', text: 'Tell us the make, model, year and budget. We share live options from US auctions and dealers.' },
  { title: 'We secure it', text: 'Once you approve, we buy and inspect the car and send you photos and documents.' },
  { title: 'Shipping & clearing', text: 'We handle shipping to Lagos and customs clearing, and update you at every stage.' },
  { title: 'Keys in hand', text: 'Collect your car in Lagos, cleared and ready to drive.' },
];

// Full-screen hero slider: inventory id + the wide photo to use + focal point
export const HERO_SLIDES = [
  { id: 'hilux-2024', photo: img('hilux-black'), pos: '55% 50%' },
  { id: 'challenger-2014', photo: img('challenger-grey'), pos: '60% 60%' },
  { id: 'gle350-2017', photo: img('merc-suv'), pos: '55% 55%' },
  { id: 'highlander-2019', photo: img('car-white-road'), pos: '50% 60%' },
];

export const BODY_PHOTOS = {
  SUV: img('merc-suv-white'),
  Sedan: img('sedan-silver'),
  Pickup: img('hilux-black'),
  Coupe: img('challenger-black'),
};

export const FEATURES = [
  { icon: 'shield', title: 'US imports', text: 'Clean foreign-used cars, inspected before sale' },
  { icon: 'swap', title: 'Car swap', text: 'Trade in your current car and upgrade' },
  { icon: 'card', title: 'Car finance', text: 'Spread the cost with a flexible plan' },
  { icon: 'steering', title: 'Chauffeur & rentals', text: 'Airport, events, corporate & daily rides' },
];

// Photos for the 3D ring (inventory cars)
export const RING_IDS = ['hilux-2024', 'challenger-2014', 'gle350-2017', 'highlander-2019', 'corolla-2017', 'ml350-2014', 'camry-2016', 'highlander-2016'];

export const PRELOAD = [img('hilux-black'), img('challenger-grey'), img('merc-suv'), img('car-white-road')];
