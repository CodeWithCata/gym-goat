import Image from "next/image";
import Navbar from "@/components/landingPage/Navbar";
import Hero from "@/components/landingPage/Hero";
import Features from "@/components/landingPage/Features";
import Tutorial from "@/components/landingPage/Tutorial";
import Benefits from "@/components/landingPage/Benefits";
import CallToAction from "@/components/landingPage/CallToAction";
import Footer from "@/components/landingPage/Footer";

export default function Home() {
  return (
 <div className="min-h-screen bg-zinc-950 text-white">
  
    <Navbar></Navbar>
      {/* Hero Section */}
     <Hero />

      {/* Features Section */}
      <Features />

      {/* How It Works Section */}
     <Tutorial />

      {/* Benefits Section */}
      <Benefits />

      {/* CTA Section */}
      <CallToAction />

     <Footer />

    </div>

  );
}
