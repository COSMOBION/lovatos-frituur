import Header from "../components/Header";
import Hero from "../components/Hero";
import SocialProof from "../components/SocialProof";
import USP from "../components/USP";
import VisualImpact from "../components/VisualImpact";
import VeganDifferentiator from "../components/VeganDifferentiator";
import HowItWorks from "../components/HowItWorks";
import Location from "../components/Location";
import PaymentMethods from "../components/PaymentMethods";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-accent selection:text-brand-bg">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <USP />
        <VisualImpact />
        <VeganDifferentiator />
        <HowItWorks />
        <Location />
        <PaymentMethods />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
