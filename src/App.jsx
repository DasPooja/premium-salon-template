import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Branches from "./components/Branches";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import { CTABanner, Footer } from "./components/CTAFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <Header />
      <Hero />
      <Services />
      <Branches />
      <Testimonials />
      <Gallery />
      <CTABanner />
      <Footer />
    </div>
  );
}
