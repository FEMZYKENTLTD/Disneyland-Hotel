/**
 * Room and accommodation types.
 *
 * Sources:
 *  • Google Maps listing price panel — "1 king bed", "2 queen beds" configurations.
 *  • Official property page — tower names, light-up Sleeping Beauty Castle
 *    headboards, and the Villas at Disneyland Hotel floor-plate descriptions.
 *
 * No nightly rates are published here. Google surfaces live third-party rates
 * that change by date; quoting a figure would be a fabrication.
 */

export type BedConfig = '1 king bed' | '2 queen beds' | '1 king bed + 1 queen sleeper' | 'Varies';

export interface RoomType {
  slug: string;
  name: string;
  kicker: string;
  beds: BedConfig;
  sleeps: string;
  tower: string;
  blurb: string;
  highlights: string[];
  image: string;
  imageSm: string;
  alt: string;
  available: boolean;
}

export const rooms: RoomType[] = [
  {
    slug: 'king-tower-room',
    name: 'King Tower Room',
    kicker: 'Signature stay',
    beds: '1 king bed',
    sleeps: '2 adults · 1 child',
    tower: 'Adventure · Fantasy · Frontier',
    blurb:
      'The listing’s first published configuration: one king bed, in a room styled after the classic years of Disneyland Park.',
    highlights: [
      'Light-up Sleeping Beauty Castle headboard',
      'Original park-themed artwork',
      'Air-conditioned, with Wi-Fi',
      'Room service available',
    ],
    image: 'room-studio-desk',
    imageSm: 'room-studio-desk-sm',
    alt: 'A tower room at Disneyland Hotel with a marble-topped desk, illuminated mirror, two upholstered stools and a teal banquette.',
    available: true,
  },
  {
    slug: 'two-queen-tower-room',
    name: 'Two Queen Tower Room',
    kicker: 'Built for families',
    beds: '2 queen beds',
    sleeps: '4 guests',
    tower: 'Adventure · Fantasy · Frontier',
    blurb:
      'Two queen beds — the second configuration Google publishes for the hotel, and the natural fit for travelling families.',
    highlights: [
      'Hand-carved castle mural above the beds',
      'Sleeps four comfortably',
      'Kid-friendly, per the listing',
      'Laundry service available',
    ],
    image: 'room-castle-wall',
    imageSm: 'room-castle-wall-sm',
    alt: 'A carved wooden Disneyland castle mural glowing above two queen beds with white linens and navy accent pillows.',
    available: true,
  },
  {
    slug: 'club-level-room',
    name: 'Club Level Room',
    kicker: 'High Key Club access',
    beds: '1 king bed',
    sleeps: '2 guests',
    tower: 'Adventure · Fantasy · Frontier',
    blurb:
      'A tower room with entry to the High Key Club — the reimagined concierge lounge celebrating the sounds of Disneyland Park, circa 1955 and beyond.',
    highlights: [
      'High Key Club lounge access',
      'Light bites served in the lounge',
      'Fireworks viewing on select nights',
      'Live synchronised soundtrack broadcast',
    ],
    image: 'high-key-club',
    imageSm: 'high-key-club-sm',
    alt: 'The High Key Club lounge at Disneyland Hotel, with mid-century banquettes, terrazzo tables and a wide music-themed mural.',
    available: true,
  },
  {
    slug: 'duo-studio',
    name: 'Duo Studio',
    kicker: 'Villas at Disneyland Hotel',
    beds: '1 king bed',
    sleeps: '2 guests',
    tower: 'Discovery Tower',
    blurb:
      'The smallest villa floor-plan: a compact studio with a mini-refrigerator, designed for parties of two.',
    highlights: [
      'Mini-refrigerator in the studio',
      'Shares the hotel’s pools, dining and recreation',
      'Part of the Disney Vacation Club collection',
      'Ideal for a couple’s short stay',
    ],
    image: 'room-studio-desk',
    imageSm: 'room-studio-desk-sm',
    alt: 'A modern studio interior with an illuminated wall panel, mirror and light timber joinery.',
    available: true,
  },
  {
    slug: 'deluxe-studio',
    name: 'Deluxe Studio',
    kicker: 'Villas at Disneyland Hotel',
    beds: '2 queen beds',
    sleeps: 'Up to 4 guests',
    tower: 'Discovery Tower',
    blurb:
      'A studio with a kitchenette, sleeping up to four — the middle ground between a hotel room and a full apartment.',
    highlights: [
      'Kitchenette for light meals',
      'Comfortably sleeps up to 4',
      'Access to every hotel amenity',
      'Washer and dryer in larger villas',
    ],
    image: 'room-castle-wall',
    imageSm: 'room-castle-wall-sm',
    alt: 'A bright studio bedroom with two beds and a carved castle headboard.',
    available: true,
  },
  {
    slug: 'one-to-three-bedroom-villa',
    name: 'One- to Three-Bedroom Villa',
    kicker: 'Villas at Disneyland Hotel',
    beds: 'Varies',
    sleeps: 'Larger parties',
    tower: 'Discovery Tower',
    blurb:
      'Full villa accommodation with a kitchen, private bedrooms and an in-room washer and dryer — built for longer stays and multi-generation groups.',
    highlights: [
      'Full kitchen',
      'Private bedrooms',
      'In-room washer and dryer',
      'One-, two- and three-bedroom layouts',
    ],
    image: 'room-studio-desk',
    imageSm: 'room-studio-desk-sm',
    alt: 'A villa living space with warm timber, soft upholstery and a wide window.',
    available: true,
  },
];

export const roomFacts = [
  { label: 'Check-in from', value: '3:00 PM' },
  { label: 'Check-out by', value: '11:00 AM' },
  { label: 'Towers', value: 'Adventure · Fantasy · Frontier' },
  { label: 'Villa tower', value: 'Discovery Tower' },
] as const;
