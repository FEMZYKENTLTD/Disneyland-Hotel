/**
 * On-property dining.
 *
 * Every venue below appears in the Google Maps listing's own Directory panel,
 * along with its category, floor, price band, rating and next opening time.
 * Those are the only facts reproduced. Menus, closing times and seasonal
 * schedules are not published on the listing and are therefore not stated.
 */

export interface Venue {
  slug: string;
  name: string;
  category: string;
  floor: string;
  priceBand: string | null;
  rating: number | null;
  reviewCount: number | null;
  opensAt: string;
  blurb: string;
  image: string;
  imageSm: string;
  alt: string;
  accent: 'tiki' | 'kitchen' | 'terrace';
}

export const venues: Venue[] = [
  {
    slug: 'goofys-kitchen',
    name: "Goofy's Kitchen",
    category: 'American restaurant',
    floor: 'Floor 1',
    priceBand: '$$$',
    rating: 4.3,
    reviewCount: 3_885,
    opensAt: '7:00 AM',
    blurb:
      'The listing’s highest-volume restaurant: an American kitchen on the ground floor, rated 4.3 across nearly four thousand Google reviews.',
    image: 'goofys-buffet',
    imageSm: 'goofys-buffet-sm',
    alt: 'The buffet counter at Goofy’s Kitchen, with stone mosaic walls, pastel pendant lights and cereal dispensers.',
    accent: 'kitchen',
  },
  {
    slug: 'trader-sams',
    name: "Trader Sam's Enchanted Tiki Bar",
    category: 'Bar',
    floor: 'Floor 1',
    priceBand: '$$',
    rating: 4.4,
    reviewCount: 1_888,
    opensAt: '8:00 AM',
    blurb:
      'A thatched, lantern-lit tiki bar on the ground floor — the best-rated of the hotel’s three listed venues at 4.4.',
    image: 'trader-sams',
    imageSm: 'trader-sams-sm',
    alt: 'The interior of Trader Sam’s Enchanted Tiki Bar: a carved totem column, backlit aquarium window and bamboo stools.',
    accent: 'tiki',
  },
  {
    slug: 'tangaroa-terrace',
    name: 'Tangaroa Terrace Tropical Bar & Grill',
    category: 'American restaurant',
    floor: 'Floor 1',
    priceBand: null,
    rating: 4.3,
    reviewCount: 435,
    opensAt: '7:00 AM',
    blurb:
      'A tropical bar and grill under a pitched Polynesian roofline, opening at seven in the morning alongside Goofy’s Kitchen.',
    image: 'tangaroa-terrace',
    imageSm: 'tangaroa-terrace-sm',
    alt: 'The gabled entrance to Tangaroa Terrace Tropical Bar & Grill, with carved tiki masks and a yellow ochre façade.',
    accent: 'terrace',
  },
];

/** What the listing actually publishes about opening times. */
export const diningDisclosure =
  'The business listing publishes the next opening time for each venue only. Closing times, seasonal hours and table-service reservation policies are not shown there — confirm directly with the hotel on (714) 778-6600 before you plan around them.';

export const diningHighlights = [
  {
    title: 'Three venues, one ground floor',
    body: 'All three listed restaurants sit on Floor 1, which makes the lobby level the natural first stop after check-in.',
    icon: 'utensils',
  },
  {
    title: 'Breakfast from 7:00 AM',
    body: 'Goofy’s Kitchen and Tangaroa Terrace both open at 7:00 AM — early enough to eat before a park opening.',
    icon: 'sunrise',
  },
  {
    title: 'A bar that opens at 8:00 AM',
    body: 'Trader Sam’s is listed as an all-day bar rather than an evening-only venue, opening at 8:00 AM.',
    icon: 'martini',
  },
] as const;
