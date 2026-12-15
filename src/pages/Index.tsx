import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Platform from "@/components/Platform";
import Pricing from "@/components/Pricing";
import Honesty from "@/components/Honesty";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <div className="boppi-dot-pattern" aria-hidden="true" />

      <div className="relative z-10">
        <Nav />
        <main id="main">
          <Hero />
          <HowItWorks />
          <Platform />
          <Pricing />
          <Honesty />
        </main>
        <Footer />
      </div>

    </div>
  );
};

export default Index;
