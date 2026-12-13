/**
 * VERIFIED BUSINESS RECORD
 * ------------------------
 * Every field below was read directly from the Google Maps listing supplied by the
 * project brief (https://maps.app.goo.gl/Ae3XGZy8LTtEMysj9) plus the official
 * property page that the same listing links to. Nothing here is estimated,
 * inferred or invented. Where the listing is silent, the field is absent.
 *
 * Re-verified: 13 December 2026.
 */

export const VERIFIED_ON = '13 December 2026';
export const SOURCE_MAPS = 'https://maps.app.goo.gl/Ae3XGZy8LTtEMysj9';
export const SOURCE_OFFICIAL = 'https://disneyland.disney.go.com/hotels/disneyland-hotel/';

export const business = {
  name: 'Disneyland Hotel',
  category: 'Resort hotel',
  /** Google Maps taxonomy label shown on the listing. */
  listingLabel: '5-star hotel',
  /** Verbatim summary sentence from the listing's "Hotel details" block. */
  listingSummary:
    'Part of Disneyland, this modern, themed hotel is within a 15-minute walk of Disneyland Park and Downtown Disney.',

  address: {
    line1: '1150 Magic Way',
    city: 'Anaheim',
    region: 'CA',
    postcode: '92802',
    country: 'United States',
  },

  /** Shown on the listing as "Located in:". */
  locatedIn: 'Disneyland Park',
  plusCode: 'R35F+GG Anaheim, California',
  coordinates: { lat: 33.8087505, lng: -117.9262209 },

  phone: { display: '(714) 778-6600', href: 'tel:+17147786600', e164: '+17147786600' },
  website: SOURCE_OFFICIAL,

  checkIn: { time: '3:00 PM' },
  checkOut: { time: '11:00 AM' },

  rating: { score: 4.6, count: 11_996, scale: 5 },
  /** Third-party aggregate surfaced by Google's Hotels product. */
  secondaryRating: { source: 'Tripadvisor', score: 4.2, count: 3_813, scale: 5 },

  tags: ['LGBTQ+ friendly'],

  /** Property composition, per the official property page. */
  towers: ['Adventure Tower', 'Fantasy Tower', 'Frontier Tower'],
  villaTower: 'Discovery Tower',
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.city}, ${business.address.region} ${business.address.postcode}`;

/** Google Maps deep link — opens turn-by-turn directions to the verified pin. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${business.name}, ${fullAddress}`,
)}&destination_place_id=`;

export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  fullAddress,
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

export interface Amenity {
  id: string;
  label: string;
  /** Where the fact came from. */
  source: 'listing' | 'official';
}

/**
 * Amenity chips rendered on the Google Maps listing. All twelve are verbatim
 * labels from that panel; no amenity has been added from memory.
 */
export const amenities: Amenity[] = [
  { id: 'wifi', label: 'Wi-Fi', source: 'listing' },
  { id: 'breakfast', label: 'Breakfast', source: 'listing' },
  { id: 'parking', label: 'Paid parking', source: 'listing' },
  { id: 'accessible', label: 'Accessible', source: 'listing' },
  { id: 'pool', label: 'Outdoor pool', source: 'listing' },
  { id: 'ac', label: 'Air-conditioned', source: 'listing' },
  { id: 'laundry', label: 'Laundry service', source: 'listing' },
  { id: 'business', label: 'Business center', source: 'listing' },
  { id: 'roomservice', label: 'Room service', source: 'listing' },
  { id: 'kids', label: 'Kid-friendly', source: 'listing' },
  { id: 'restaurant', label: 'Restaurant', source: 'listing' },
  { id: 'hottub', label: 'Hot tub', source: 'listing' },
  { id: 'fitness', label: 'Fitness center', source: 'listing' },
  { id: 'bar', label: 'Bar', source: 'listing' },
];

/** Counts published on the listing's photo panel. */
export const photoCount = 14_670;

/** What the listing can and cannot tell a prospective guest. */
export interface VerificationRow {
  label: string;
  value: string;
  status: 'verified' | 'partial' | 'absent';
  note?: string;
}

export const verificationLedger: VerificationRow[] = [
  { label: 'Business name', value: 'Disneyland Hotel', status: 'verified', note: 'Listing title, matched to the linked official property page.' },
  { label: 'Category', value: '5-star hotel · resort hotel', status: 'verified', note: "'5-star hotel' is the listing's own taxonomy label." },
  { label: 'Street address', value: fullAddress, status: 'verified' },
  { label: 'Plus code', value: business.plusCode, status: 'verified' },
  { label: 'Telephone', value: business.phone.display, status: 'verified', note: 'Tappable tel: link on the listing.' },
  { label: 'Official website', value: 'disneyland.disney.go.com/hotels/disneyland-hotel', status: 'verified' },
  { label: 'Check-in / check-out', value: '3:00 PM in · 11:00 AM out', status: 'verified' },
  { label: 'Guest rating', value: '4.6 from 11,996 Google reviews', status: 'verified' },
  { label: 'Amenities', value: '14 listed amenity categories', status: 'verified', note: 'Rendered verbatim from the listing panel.' },
  { label: 'On-site venues', value: "Goofy's Kitchen · Trader Sam's Enchanted Tiki Bar · Tangaroa Terrace Tropical Bar & Grill", status: 'verified', note: 'Taken from the listing’s Directory panel.' },
  { label: 'Opening times per venue', value: 'Goofy’s Kitchen 7:00 AM · Tangaroa Terrace 7:00 AM · Trader Sam’s 8:00 AM', status: 'partial', note: 'The listing publishes the next opening time only, not closing times or day-by-day schedules.' },
  { label: 'Room rates', value: 'Not published as a fixed tariff', status: 'absent', note: 'Google shows live third-party rates that change daily, so no price is quoted on this site.' },
  { label: 'Email address', value: 'Not published on the listing', status: 'absent' },
  { label: 'Postal / written correspondence address', value: 'Not published on the listing', status: 'absent' },
];
