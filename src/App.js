import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/base.css';
import './styles/garish.css';
import './styles/corporate.css';
import './styles/payoff.css';

import UglyHero from './sections/UglyHero';
import Roast from './sections/Roast';
import Snap from './sections/Snap';
import VsCards from './sections/VsCards';
import HallOfShame from './sections/HallOfShame';
import JargonWall from './sections/JargonWall';
import YikesCta from './sections/YikesCta';
import Offer from './sections/Offer';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  return (
    <>
      <UglyHero />
      <Roast />
      <Snap />
      <VsCards />
      <HallOfShame />
      <JargonWall />
      <YikesCta />
      <Offer />
      <Footer />
    </>
  );
}
