import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrandShowcase from "./components/BrandShowcase";
import SearchSection from "./components/SearchSection";
import FeaturedCars from "./components/FeaturedCars";
import Stats from "./components/Stats";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandShowcase />
      <SearchSection />
      <FeaturedCars />
      <Stats />
      <Newsletter />
      <Footer />
    </>
  );
}
