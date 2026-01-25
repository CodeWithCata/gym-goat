import React from "react";

interface BadgeProps {
  text: string;
}

function Badge(props: BadgeProps) {
  return (
    <div className="inline-block mb-6 px-4 py-2 bg-emerald-950/50 border border-emerald-900 rounded-full text-emerald-400 text-sm font-medium">
      {props.text}
    </div>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <Badge text="About Gym-Goat" />
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
          Redefining Fitness Technology
        </h1>
        <p className="text-xl text-zinc-400 leading-relaxed">
          Gym-Goat is more than a fitness app. We're a comprehensive training ecosystem designed to help athletes of all levels achieve their greatest potential through intelligent tracking, personalized guidance, and community support.
        </p>
      </div>
    </section>
  );
}

export default Hero;
