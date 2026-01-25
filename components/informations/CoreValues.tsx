import React from "react";

interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

const values: CoreValue[] = [
  {
    icon: "💪",
    title: "Empowerment",
    description:
      "We believe everyone deserves access to the tools and knowledge needed to transform their health and fitness.",
  },
  {
    icon: "🎯",
    title: "Precision",
    description:
      "Data-driven decisions lead to better results. We obsess over accuracy and actionable insights.",
  },
  {
    icon: "🤝",
    title: "Community",
    description:
      "We grow stronger together. Support, accountability, and shared victories drive long-term success.",
  },
];

interface ValueCardProps extends CoreValue {}

function ValueCard(props: ValueCardProps) {
  return (
    <div className="text-center">
      <div className="w-20 h-20 bg-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <span className="text-4xl">{props.icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-3">{props.title}</h3>
      <p className="text-zinc-400">{props.description}</p>
    </div>
  );
}

function CoreValues() {
  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map(function (value) {
            return <ValueCard key={value.title} {...value} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default CoreValues;
