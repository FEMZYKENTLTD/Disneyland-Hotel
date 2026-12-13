import { Hero } from '../components/Hero';
import { Standfirst } from '../components/home/Standfirst';
import { Towers } from '../components/home/Towers';
import { Recreation } from '../components/home/Recreation';
import { Dining } from '../components/home/Dining';
import { Location } from '../components/home/Location';
import { Voice } from '../components/home/Voice';
import { PlanTeaser } from '../components/home/PlanTeaser';
import { ClosingCta } from '../components/home/ClosingCta';
import { useSeo } from '../lib/useSeo';

export default function Home() {
  useSeo({
    title: 'Disneyland Hotel, Anaheim — An Independent Guest Guide',
    description:
      'Everything the public business listing confirms about Disneyland Hotel in Anaheim: rooms and towers, three on-site restaurants, two Monorail waterslides, location, telephone and verified guest details.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <Standfirst />
      <Towers />
      <Recreation />
      <Dining />
      <Location />
      <Voice />
      <PlanTeaser />
      <ClosingCta />
    </>
  );
}
