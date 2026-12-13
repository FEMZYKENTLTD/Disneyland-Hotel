/**
 * Pools, recreation and location.
 *
 * Sources: the official property and recreation pages linked from the listing,
 * plus the listing's own amenity panel. Named pools, the waterslide count and
 * the spa names are all stated on those pages.
 */

export interface Experience {
  id: string;
  name: string;
  kicker: string;
  body: string;
  image: string;
  imageSm: string;
  alt: string;
  span: 'wide' | 'tall' | 'regular';
}

export const experiences: Experience[] = [
  {
    id: 'monorail-slides',
    name: 'Two Monorail Waterslides',
    kicker: 'Recreation',
    body: 'Two towering waterslides modelled on the classic park monorail, with a dedicated water play area beside them.',
    image: 'monorail-slide',
    imageSm: 'monorail-slide-sm',
    alt: 'A guest splashing into the pool beneath a large yellow and white monorail waterslide at Disneyland Hotel.',
    span: 'wide',
  },
  {
    id: 'e-ticket-pool',
    name: 'E-Ticket & D-Ticket Pools',
    kicker: 'Recreation',
    body: 'Two quieter pools for a calmer swim, with plush chaise lounges nearby.',
    image: 'night-pool',
    imageSm: 'night-pool-sm',
    alt: 'The freeform pool at Disneyland Hotel glowing turquoise at night, ringed by lantern-lit palms and folded umbrellas.',
    span: 'regular',
  },
  {
    id: 'spas',
    name: 'Mickey & Minnie Spas',
    kicker: 'Recreation',
    body: 'Two whirlpool spas for a slower soak after a day in the parks.',
    image: 'pool-aerial',
    imageSm: 'pool-aerial-sm',
    alt: 'An elevated view across the resort pools, deck chairs and landscaped gardens.',
    span: 'regular',
  },
  {
    id: 'cabanas',
    name: 'Private Poolside Cabanas',
    kicker: 'Recreation',
    body: 'Cabanas are available poolside for an additional fee, alongside the palace-shaped pool at the Villas with its Steamboat Willie splash pad.',
    image: 'pool-overview',
    imageSm: 'pool-overview-sm',
    alt: 'Poolside cabanas and lounge chairs arranged around the turquoise pools at Disneyland Hotel.',
    span: 'tall',
  },
];

export const proximity = [
  {
    name: 'Disneyland Park',
    detail: 'Within a 15-minute walk, per the listing',
    icon: 'castle',
  },
  {
    name: 'Downtown Disney District',
    detail: 'Steps from the hotel lobby',
    icon: 'shops',
  },
  {
    name: 'Disney California Adventure Park',
    detail: 'A short stroll away',
    icon: 'ferris',
  },
] as const;

export const gettingHere = [
  {
    title: 'By car',
    body: '1150 Magic Way, Anaheim, CA 92802. Parking is available and is listed as paid — the listing does not publish a tariff.',
    icon: 'car',
    action: { label: 'Open directions', href: 'directions' },
  },
  {
    title: 'On foot from the parks',
    body: 'The hotel sits inside the resort, within a 15-minute walk of Disneyland Park and immediately beside Downtown Disney.',
    icon: 'walk',
  },
  {
    title: 'By telephone',
    body: 'Call the hotel directly on (714) 778-6600 for arrival questions, accessibility needs or anything the listing does not answer.',
    icon: 'phone',
    action: { label: 'Call the hotel', href: 'tel' },
  },
] as const;
