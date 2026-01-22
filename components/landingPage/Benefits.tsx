// Data for benefits
const BENEFITS = [
  {
    title: "No More Guesswork",
    description: "Data-driven insights tell you exactly what's working and what needs adjustment.",
  },
  {
    title: "Train Anywhere",
    description: "Gym, home, or outdoors. Our platform adapts to your environment and equipment.",
  },
  {
    title: "Stay Accountable",
    description: "Track streaks, set reminders, and share progress with friends who keep you motivated.",
  },
  {
    title: "Expert-Backed Programs",
    description: "Training plans designed by certified coaches and backed by sports science.",
  },
];

// Single benefit component
function BenefitItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600">
        <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <h4 className="mb-1 text-lg font-semibold">{title}</h4>
        <p className="text-zinc-400">{description}</p>
      </div>
    </div>
  );
}

// Single stat card component
function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-emerald-400">{value}</div>
      <div className="text-sm text-zinc-400">{label}</div>
    </div>
  );
}

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Text & benefits */}
          <div>
            <h2 className="mb-6 text-4xl sm:text-5xl font-bold">Why Choose Gym-Goat?</h2>
            <p className="mb-8 text-xl text-zinc-400">
              We're not just another fitness app. We're your complete training partner.
            </p>
            <div className="space-y-4">
              {BENEFITS.map((b, idx) => (
                <BenefitItem key={idx} title={b.title} description={b.description} />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-2xl border border-emerald-600/30 bg-linear-to-br from-emerald-600/20 to-emerald-900/20 p-12 text-center">
            <div className="mb-6 text-6xl">🏆</div>
            <h3 className="mb-4 text-3xl font-bold">Join 50,000+ Athletes</h3>
            <p className="mb-6 text-lg text-zinc-300">Who are already crushing their goals with Gym-Goat</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <StatCard value="4.9" label="App Rating" />
              <StatCard value="2M+" label="Workouts Logged" />
              <StatCard value="98%" label="Success Rate" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
