import Header from '../components/Header';
import Footer from '../components/Footer';
import About from '../components/sections/About';
import Contact from '../components/sections/Contact';
import Creatures from '../components/sections/Creatures';
import Hero from '../components/sections/Hero';
import SelectedWork from '../components/sections/SelectedWork';
import ShopFeature from '../components/sections/ShopFeature';
import Services from '../components/sections/Services';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <ShopFeature />
        <Services />
        <Creatures />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
