import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/base.css';
import './styles/garish.css';
import './styles/corporate.css';
import './styles/payoff.css';

import UglyHero from './sections/UglyHero';
import JargonWall from './sections/JargonWall';
import Snap from './sections/Snap';
import Roast from './sections/Roast';
import VsCards from './sections/VsCards';
import YikesCta from './sections/YikesCta';
import Offer from './sections/Offer';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  return (
    <>
      {/* ACT 1 — the specimen: an uninterrupted dogshit funnel */}
      <UglyHero />
      <JargonWall />
      {/* THE CUT */}
      <Snap />
      {/* ACT 2 — mine: calm, vast, a different league */}
      <Roast />
      <VsCards />
      <YikesCta />
      <Offer />
      <Footer />
    </>
  );
}
