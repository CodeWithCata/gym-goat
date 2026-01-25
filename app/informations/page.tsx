import Hero from "@/components/informations/Hero";
import About from "@/components/informations/About";
import Mission from "@/components/informations/Mission";
import Features from "@/components/informations/Features";
import CoreValues from "@/components/informations/CoreValues";
import Stats from "@/components/informations/Stats";
import Navbar from "@/components/landingPage/Navbar";
import Footer from "@/components/landingPage/Footer";
import CallToAction from "@/components/landingPage/CallToAction";

export default function Informations() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero Section */}
     <Hero />

      {/* About Section */}
      <About />

      {/* Mission & Vision */}
      <Mission />

      {/* Platform Details */}
      <Features />

      {/* Core Values */}
      <CoreValues />

      {/* Stats Section */}
      <Stats />

      {/* CTA Section */}
      <CallToAction />
    


    <Footer></Footer>

    </div>
  );
}