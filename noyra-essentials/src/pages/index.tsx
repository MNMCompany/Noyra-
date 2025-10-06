import SEO from "@/components/common/SEO";
import HeroSection from "@/components/sections/HeroSection";
import ProductGrid from "@/components/sections/ProductGrid";
import AboutIntro from "@/components/sections/AboutIntro";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <SEO />
      <HeroSection />
      <ProductGrid />
      <AboutIntro />
      <Testimonials />
      <Newsletter />
    </>
  );
}
