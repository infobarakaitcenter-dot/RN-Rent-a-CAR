export type PageRoute = 'home' | 'fleet' | 'offers' | 'about' | 'contact';

export type VehicleCategory = 'All' | 'Hybrid' | 'Compact' | 'Sedan' | 'Family';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: Exclude<VehicleCategory, 'All'>;
  image: string;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  seats: number;
  luggage: number;
  transmission: 'Automatic' | 'e-CVT Automatic';
  fuel: 'Hybrid' | 'Petrol';
  economy: string;
  engine: string;
  availability: 'Available today' | 'High demand';
  summary: string;
  features: string[];
  idealFor: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subline: string;
  image: string;
  ctaLabel: string;
  ctaAction: 'fleet' | 'offers' | 'book';
  vehicleId?: string;
  offerCode?: string;
  promoDetail: string;
  imagePosition?: string;
}

export interface PromotionalOffer {
  id: string;
  code: string;
  title: string;
  discountLabel: string;
  validThrough: string;
  minDuration: string;
  appliesTo: string;
  summary: string;
  terms: string[];
  vehicleId?: string;
  image: string;
}

export const IMAGES = {
  prius: '/src/assets/images/hero_prius_showroom_1797650381375.jpg',
  aqua: '/src/assets/images/hero_aqua_coastal_1797650380985.jpg',
  fit: '/src/assets/images/hero_fit_urban_1797650380031.jpg',
  corolla: '/src/assets/images/fleet_corolla_sedan_1797650382765.jpg',
  noah: '/src/assets/images/fleet_noah_family_1797650380566.jpg',
  handover: '/src/assets/images/promo_corporate_handover_1797650383698.jpg',
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-prius',
    kicker: 'Hybrid Fleet · 2024 Collection',
    headline: 'Toyota Prius, ready for every mile.',
    subline:
      'Quiet hybrid efficiency, generous cabin space, and spotless maintenance for daily city drives or long highway runs.',
    image: IMAGES.prius,
    ctaLabel: 'Book the Prius',
    ctaAction: 'book',
    vehicleId: 'toyota-prius',
    promoDetail: 'From $48 / day · Free airport pickup on 3+ days',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-aqua',
    kicker: 'Weekend Offer · Save 15%',
    headline: 'Go further for less in the Toyota Aqua.',
    subline:
      'Our most fuel-efficient compact hybrid delivers up to 35 km/L. Pick up Friday morning and enjoy 15% off through Monday.',
    image: IMAGES.aqua,
    ctaLabel: 'Claim Weekend Offer',
    ctaAction: 'offers',
    offerCode: 'WEEKEND15',
    promoDetail: 'Use code WEEKEND15 · Compact Hybrid',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-fit',
    kicker: 'City Commuter · Easy Parking',
    headline: 'Nimble Honda Fit for urban schedules.',
    subline:
      'Versatile rear seating, sharp visibility, and effortless handling tailored for busy downtown appointments and errands.',
    image: IMAGES.fit,
    ctaLabel: 'Reserve Honda Fit',
    ctaAction: 'book',
    vehicleId: 'honda-fit',
    promoDetail: 'From $39 / day · Unlimited local mileage',
    imagePosition: 'object-center',
  },
  {
    id: 'slide-corporate',
    kicker: 'Corporate & Long-Term · Save 22%',
    headline: 'Seamless handovers built for business.',
    subline:
      'Dedicated account billing, priority terminal delivery, and replacement-vehicle cover for teams and extended monthly rentals.',
    image: IMAGES.handover,
    ctaLabel: 'Explore Offers',
    ctaAction: 'offers',
    offerCode: 'CORP22',
    promoDetail: 'Monthly rates from $790 · Flexible terms',
    imagePosition: 'object-top',
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'toyota-prius',
    name: 'Toyota Prius',
    brand: 'Toyota',
    model: 'Prius Hybrid Liftback',
    year: 2024,
    category: 'Hybrid',
    image: IMAGES.prius,
    dailyRate: 48,
    weeklyRate: 295,
    monthlyRate: 980,
    seats: 5,
    luggage: 3,
    transmission: 'e-CVT Automatic',
    fuel: 'Hybrid',
    economy: '28 km/L',
    engine: '1.8L Hybrid',
    availability: 'Available today',
    summary:
      'Our flagship hybrid liftback blends remarkably low fuel spend with refined ride comfort, quiet highway cruising, and a wide hatchback trunk.',
    features: [
      'Apple CarPlay & Android Auto',
      'Adaptive cruise control',
      'Rearview parking camera',
      'Dual-zone climate control',
      'Lane departure warning',
      'Keyless push-button start',
    ],
    idealFor: 'Business trips, airport transfers, and intercity travel',
  },
  {
    id: 'toyota-aqua',
    name: 'Toyota Aqua',
    brand: 'Toyota',
    model: 'Aqua Compact Hybrid',
    year: 2023,
    category: 'Hybrid',
    image: IMAGES.aqua,
    dailyRate: 38,
    weeklyRate: 235,
    monthlyRate: 790,
    seats: 5,
    luggage: 2,
    transmission: 'e-CVT Automatic',
    fuel: 'Hybrid',
    economy: '35 km/L',
    engine: '1.5L Hybrid',
    availability: 'Available today',
    summary:
      'Lightweight, dependable, and extraordinarily economical. The Toyota Aqua keeps running costs minimal for solo travelers and couples.',
    features: [
      'Bluetooth audio & USB charging',
      'Reverse camera with guidelines',
      'Eco & EV driving modes',
      'Automatic climate control',
      'ABS & stability control',
      'Compact tight turning radius',
    ],
    idealFor: 'Daily commuting, weekend escapes, and fuel-conscious drivers',
  },
  {
    id: 'honda-fit',
    name: 'Honda Fit',
    brand: 'Honda',
    model: 'Fit Hatchback',
    year: 2023,
    category: 'Compact',
    image: IMAGES.fit,
    dailyRate: 39,
    weeklyRate: 240,
    monthlyRate: 810,
    seats: 5,
    luggage: 2,
    transmission: 'Automatic',
    fuel: 'Petrol',
    economy: '21 km/L',
    engine: '1.3L i-VTEC',
    availability: 'Available today',
    summary:
      'Clever interior packaging with fold-flat Magic Seats gives the Honda Fit surprising cargo flexibility inside a sleek, easy-to-park footprint.',
    features: [
      'Fold-flat Magic Seats',
      'Touchscreen infotainment',
      'Rear parking sensors & camera',
      'LED daytime running lights',
      'Isofix child seat anchors',
      'Multiple cabin storage ports',
    ],
    idealFor: 'City errands, shopping trips, and flexible urban driving',
  },
  {
    id: 'toyota-corolla-axio',
    name: 'Toyota Corolla Axio',
    brand: 'Toyota',
    model: 'Corolla Axio Sedan',
    year: 2023,
    category: 'Sedan',
    image: IMAGES.corolla,
    dailyRate: 45,
    weeklyRate: 280,
    monthlyRate: 920,
    seats: 5,
    luggage: 3,
    transmission: 'Automatic',
    fuel: 'Petrol',
    economy: '19 km/L',
    engine: '1.5L VVT-i',
    availability: 'Available today',
    summary:
      'An understated executive sedan trusted by corporate clients for its smooth suspension, separate lockable boot, and proven long-term reliability.',
    features: [
      'Spacious 3-suitcase trunk',
      'Cruise control & steering audio',
      'Rearview camera',
      'Auto-dimming interior mirror',
      'Pre-collision safety system',
      'Acoustic cabin insulation',
    ],
    idealFor: 'Client meetings, hotel transfers, and comfortable touring',
  },
  {
    id: 'toyota-noah',
    name: 'Toyota Noah',
    brand: 'Toyota',
    model: 'Noah 7-Seat MPV',
    year: 2024,
    category: 'Family',
    image: IMAGES.noah,
    dailyRate: 74,
    weeklyRate: 460,
    monthlyRate: 1550,
    seats: 7,
    luggage: 5,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    economy: '18 km/L',
    engine: '2.0L Hybrid',
    availability: 'High demand',
    summary:
      'Power sliding doors, three spacious rows, and whisper-quiet hybrid glide make the Toyota Noah the preferred vehicle for families and delegations.',
    features: [
      'Dual power sliding doors',
      'Three-row captain seating',
      'Rear passenger climate zone',
      '360-degree parking view',
      'Rear privacy sunshades',
      'Expanded airport luggage bay',
    ],
    idealFor: 'Family holidays, airport group pickups, and team travel',
  },
];

export const PROMOTIONAL_OFFERS: PromotionalOffer[] = [
  {
    id: 'offer-weekend',
    code: 'WEEKEND15',
    title: 'Weekend Hybrid Escape',
    discountLabel: '15% off base rate',
    validThrough: 'Valid through March 31, 2027',
    minDuration: '2 to 4 days (Fri–Mon)',
    appliesTo: 'Toyota Aqua & Honda Fit',
    summary:
      'Book a Friday morning pickup and return Monday noon to unlock 15% off our most economical city hatchbacks with unlimited local mileage included.',
    terms: [
      'Applies automatically to bookings starting Friday after 08:00.',
      'Free cancellation up to 24 hours before scheduled pickup.',
      'Comprehensive basic collision waiver included.',
    ],
    vehicleId: 'toyota-aqua',
    image: IMAGES.aqua,
  },
  {
    id: 'offer-weekly',
    code: 'WEEKLY20',
    title: 'Seven-Day Touring Bundle',
    discountLabel: '20% off + free delivery',
    validThrough: 'Ongoing seasonal rate',
    minDuration: '7+ consecutive days',
    appliesTo: 'All vehicles in fleet',
    summary:
      'Planning a full week of travel or client visits? Save 20% against our standard daily rate and receive complimentary door-to-door vehicle delivery.',
    terms: [
      'Free pickup and return within 20 km of central branch.',
      'One complimentary additional authorized driver included.',
      '24/7 roadside assistance across the full rental period.',
    ],
    vehicleId: 'toyota-prius',
    image: IMAGES.prius,
  },
  {
    id: 'offer-corporate',
    code: 'CORP22',
    title: 'Monthly Corporate Fleet Plan',
    discountLabel: 'Up to 22% off',
    validThrough: 'Flexible rolling terms',
    minDuration: '30+ days',
    appliesTo: 'Toyota Prius, Corolla Axio & Noah',
    summary:
      'Predictable monthly invoicing for businesses and long-stay visitors. Routine servicing, tire checks, and courtesy swap vehicles are handled by our team.',
    terms: [
      'Dedicated account coordinator for schedule changes.',
      'Consolidated monthly tax invoice with zero hidden fees.',
      'Priority replacement vehicle within 3 hours if needed.',
    ],
    vehicleId: 'toyota-corolla-axio',
    image: IMAGES.handover,
  },
  {
    id: 'offer-family',
    code: 'FAMILY10',
    title: 'Family Group Airport Package',
    discountLabel: '10% off + free child seat',
    validThrough: 'Valid all year',
    minDuration: '3+ consecutive days',
    appliesTo: 'Toyota Noah 7-Seat MPV',
    summary:
      'Travel together without splitting into two cars. Enjoy 10% off the Toyota Noah MPV plus complimentary airport meet-and-greet and one child safety seat.',
    terms: [
      'Flight tracking ensures your vehicle waits if arrivals shift.',
      'Up to 2 child or booster seats available on advance request.',
      'Extra luggage capacity for 5 full-sized suitcases.',
    ],
    vehicleId: 'toyota-noah',
    image: IMAGES.noah,
  },
];

export const PICKUP_LOCATIONS = [
  'Main City Branch — Gulshan Avenue',
  'International Airport — Arrival Gate 2',
  'Banani Business Hub',
  'Uttara Sector 7 Depot',
  'Door-to-Door Delivery (City Limits)',
];

export const COMPANY_STATS = [
  { value: '120+', label: 'Maintained vehicles in active fleet' },
  { value: '98.6%', label: 'On-time handover rate across 2026' },
  { value: '14 min', label: 'Average pickup check-in duration' },
  { value: '24 / 7', label: 'Roadside support and live dispatch' },
];

export const SERVICE_PILLARS = [
  {
    number: '01.',
    title: 'Transparent All-In Pricing',
    description:
      'Every quote itemizes base rental, standard protection, and mileage terms upfront. No surprise counter surcharges when you collect the keys.',
  },
  {
    number: '02.',
    title: 'Hybrid-First Efficiency',
    description:
      'Over 65% of our fleet consists of late-model Toyota Prius, Toyota Aqua, and hybrid MPVs — cutting fuel spend sharply on both short and long routes.',
  },
  {
    number: '03.',
    title: '48-Point Pre-Rental Inspection',
    description:
      'Each car completes mechanical diagnostics, tire pressure calibration, brake verification, and interior sanitization before every handover.',
  },
  {
    number: '04.',
    title: 'Doorstep & Airport Handovers',
    description:
      'Meet our concierge curbside at the arrival terminal or request scheduled delivery directly to your residence, hotel, or corporate office.',
  },
];
