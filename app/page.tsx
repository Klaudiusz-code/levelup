import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustIndicators from "@/components/TrustIndicators";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Partners from "@/components/Partners";
import Team from "@/components/Team";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Location from "@/components/Location";
import Footer from "@/components/Footer"; // Ten komponent robiliśmy wcześniej
import AboutClinic from "@/components/About";
import CtaSection from "@/components/Cta";

export default function Home() {
  return (
    <main className="bg-white text-slate-900 font-sans antialiased">
      <TopBar />
      <Navbar />
      <Hero />
      <TrustIndicators />
      <AboutClinic />
      <Services />
      <WhyUs />
      <Partners />
      <Team />
      <Process />
      <Testimonials />
      <Faq />
      <Location />
      <CtaSection />
      <Footer />
    </main>
  );
}
