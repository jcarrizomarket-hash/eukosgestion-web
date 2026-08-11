import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import Problema from "../components/Problema";
import Capturas from "../components/Capturas";
import ComoFunciona from "../components/ComoFunciona";
import ParaQuien from "../components/ParaQuien";
import Roadmap from "../components/Roadmap";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <NavBar />
      <main>
        <Hero />
        <Problema />
        <Capturas />
        <ComoFunciona />
        <ParaQuien />
        <Roadmap />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
