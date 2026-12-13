import {
  Accessibility,
  Baby,
  BedDouble,
  Beer,
  Briefcase,
  Car,
  Castle,
  Coffee,
  Dumbbell,
  Flame,
  Martini,
  ParkingCircle,
  Shirt,
  Snowflake,
  Sparkles,
  Sun,
  Sunrise,
  Train,
  UtensilsCrossed,
  Waves,
  Wifi,
  Footprints,
  Ticket,
  ShoppingBag,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const registry: Record<string, LucideIcon> = {
  wifi: Wifi,
  breakfast: Coffee,
  parking: ParkingCircle,
  accessible: Accessibility,
  pool: Waves,
  ac: Snowflake,
  laundry: Shirt,
  business: Briefcase,
  roomservice: UtensilsCrossed,
  kids: Baby,
  restaurant: UtensilsCrossed,
  hottub: Flame,
  fitness: Dumbbell,
  bar: Beer,
  bed: BedDouble,
  sparkles: Sparkles,
  sun: Sun,
  sunrise: Sunrise,
  martini: Martini,
  train: Train,
  car: Car,
  walk: Footprints,
  phone: Sparkles,
  castle: Castle,
  shops: ShoppingBag,
  ferris: Ticket,
  utensils: UtensilsCrossed,
};

export function iconFor(id: string): LucideIcon {
  return registry[id] ?? Sparkles;
}

export function Icon({ id, className }: { id: string; className?: string }) {
  const Cmp = iconFor(id);
  return <Cmp className={className} aria-hidden="true" />;
}
