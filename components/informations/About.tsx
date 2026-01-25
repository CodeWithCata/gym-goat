import React from "react";

const aboutParagraphs: string[] = [
  "Gym-Goat is a cutting-edge fitness platform that combines advanced workout tracking, artificial intelligence, and behavioral science to create a truly personalized training experience. Founded in 2024, we've rapidly grown to serve over 50,000 active athletes across 120 countries.",
  "Our platform serves everyone from fitness beginners taking their first steps into health and wellness, to competitive athletes fine-tuning their performance. We believe that everyone has the potential to become the Greatest Of All Time in their own fitness journey, and our mission is to provide the tools, knowledge, and support to make that happen.",
  "What sets Gym-Goat apart is our holistic approach. We don't just track your workouts—we help you understand your progress, identify patterns, optimize your training schedule, prevent injuries, and stay motivated through every phase of your fitness evolution.",
];

function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-white">What is Gym-Goat?</h2>
        <div className="prose prose-invert prose-lg max-w-none">
          {aboutParagraphs.map(function (para, idx) {
            return (
              <p key={idx} className="text-zinc-300 text-lg leading-relaxed mb-6">
                {para}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
