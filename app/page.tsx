import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import ChaosWave from "@/components/ChaosWave";
import DeepDives from "@/components/DeepDives";
import HowItWorks from "@/components/HowItWorks";
import Ticker from "@/components/Ticker";
import MessagePath from "@/components/MessagePath";
import RingDemo from "@/components/RingDemo";
import Tasc from "@/components/Tasc";
import UseCases from "@/components/UseCases";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <span id="top" />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Trust />
        <MessagePath />
        <ChaosWave />
        <DeepDives />
        <RingDemo />
        <HowItWorks />
        <Tasc />
        <UseCases />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
