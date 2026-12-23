import { useState } from "react";
import { MotionConfig } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Transformation from "./components/Transformation";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Estimator from "./components/Estimator";
import Testimonials from "./components/Testimonials";
import StatsSection from "./components/StatsSection";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import FloatingActions from "./components/FloatingActions";
import ViewCursor from "./components/ViewCursor";

export default function App() {
  // null = closed; otherwise the values the enquiry form starts with
  const [enquiry, setEnquiry] = useState(null);
  const openContact = () => setEnquiry({});
  const openQuote = (preset) => setEnquiry(preset);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn btn-gold fixed top-3 left-3 z-[120] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <ScrollProgress />
      <Header onOpenContact={openContact} />

      <div id="top" className="overflow-x-clip">
        <main id="main">
          <Hero onOpenContact={openContact} />
          <About onOpenContact={openContact} />
          <Services onOpenContact={openContact} />
          <Portfolio onQuote={openQuote} />
          <Transformation />
          <WhyChooseUs />
          <Process />
          <Estimator onQuote={openQuote} />
          <Testimonials />
          <StatsSection />
          <FAQ />
          <Contact />
        </main>
        <Footer onOpenContact={openContact} />
      </div>

      <FloatingActions onOpenContact={openContact} />
      <ViewCursor />
      <ContactModal preset={enquiry} onClose={() => setEnquiry(null)} />
    </MotionConfig>
  );
}
