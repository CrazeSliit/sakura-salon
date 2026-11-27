import About from "@/components/About";
import BreathLab from "@/components/BreathLab";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PetalGame from "@/components/PetalGame";
import Process from "@/components/Process";
import Rituals from "@/components/Rituals";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Ticker from "@/components/Ticker";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Rituals />
        <Services />
        <Process />
        <BreathLab />
        <Stats />
        <Ticker />
        <Team />
        <PetalGame />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
