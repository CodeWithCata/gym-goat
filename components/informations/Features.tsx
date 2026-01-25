import React from "react";

interface Feature {
  title: string;
  description: string;
  highlights: string[];
  icon: string;
  statsTitle: string;
  statsSubtitle: string;
  reverse?: boolean;
}

const features: Feature[] = [
  {
    title: "Intelligent Workout Tracking",
    description:
      "Our workout tracking system is designed for speed and accuracy. Log exercises in seconds with our smart auto-complete, save custom routines, and access your entire workout history at a glance.",
    highlights: [
      "Over 2,000 pre-loaded exercises with video demonstrations",
      "Custom exercise creation for your unique movements",
      "Rest timer with customizable intervals and notifications",
      "Plate calculator for quick weight loading",
    ],
    icon: "📊",
    statsTitle: "2M+ Workouts Logged",
    statsSubtitle: "And counting every day",
  },
  {
    title: "Personalized Training Plans",
    description:
      "Our AI algorithm analyzes your goals, fitness level, available equipment, schedule, and recovery capacity to generate training programs that adapt as you progress.",
    highlights: [
      "Programs for strength, hypertrophy, endurance, and weight loss",
      "Automatic progressive overload and deload weeks",
      "Alternative exercises based on your equipment",
      "Integration with your calendar for optimal scheduling",
    ],
    icon: "🤖",
    statsTitle: "AI-Powered Coaching",
    statsSubtitle: "Personalized to your goals",
    reverse: true,
  },
  {
    title: "Advanced Analytics & Insights",
    description:
      "Transform your raw workout data into actionable insights. Our analytics dashboard reveals trends, identifies plateaus, and helps you make data-driven decisions about your training.",
    highlights: [
      "Volume, intensity, and frequency tracking over time",
      "Personal records and strength progression charts",
      "Muscle group distribution and recovery status",
      "Weekly and monthly summary reports",
    ],
    icon: "📈",
    statsTitle: "Real-Time Progress",
    statsSubtitle: "Watch yourself improve",
  },
  {
    title: "Community & Social Features",
    description:
      "Fitness is better together. Connect with training partners, join challenges, share your victories, and draw inspiration from a supportive community of athletes worldwide.",
    highlights: [
      "Monthly fitness challenges with leaderboards",
      "Share workouts and achievements with friends",
      "Public and private training groups",
      "Motivational streak tracking and badges",
    ],
    icon: "🌍",
    statsTitle: "Global Community",
    statsSubtitle: "50K+ active members",
    reverse: true,
  },
];

interface FeatureCardProps extends Feature {}

function FeatureCard(props: FeatureCardProps) {
  const { title, description, highlights, icon, statsTitle, statsSubtitle, reverse = false } = props;

  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className={reverse ? "md:order-2" : "md:order-1"}>
        <h3 className="text-3xl font-bold mb-4">{title}</h3>
        <p className="text-zinc-300 text-lg leading-relaxed mb-4">{description}</p>
        <ul className="space-y-3 text-zinc-300">
          {highlights.map(function (highlight, idx) {
            return (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">▸</span>
                <span>{highlight}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={reverse ? "md:order-1" : "md:order-2"}>
        <div className="bg-linear-to-br from-emerald-600/10 to-emerald-900/10 border border-emerald-600/30 rounded-2xl p-8 h-64 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">{icon}</div>
            <p className="text-2xl font-bold text-emerald-400">{statsTitle}</p>
            <p className="text-zinc-400 mt-2">{statsSubtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Features() {
  return (
    <section id="platform" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">The Gym-Goat Platform</h2>
        <div className="space-y-16">
          {features.map(function (feature, idx) {
            return <FeatureCard key={idx} {...feature} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
