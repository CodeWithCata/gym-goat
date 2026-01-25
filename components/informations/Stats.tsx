import React from "react";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "50K+", label: "Active Users" },
  { value: "2M+", label: "Workouts Logged" },
  { value: "120", label: "Countries" },
  { value: "4.9", label: "App Store Rating" },
];

function StatCard(stat: Stat) {
  return (
    <div className="text-center">
      <div className="text-5xl font-bold text-emerald-400 mb-2">{stat.value}</div>
      <div className="text-zinc-400">{stat.label}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Gym-Goat by the Numbers</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map(function (stat, idx) {
            return <StatCard key={idx} {...stat} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default Stats;
