// Step data
const STEPS = [
  {
    number: 1,
    title: "Sign Up",
    description: "Create your free account in seconds and set your fitness goals.",
  },
  {
    number: 2,
    title: "Train",
    description: "Follow your personalized workout plan or create your own custom routines.",
  },
  {
    number: 3,
    title: "Track",
    description: "Log every workout and watch your performance data build over time.",
  },
  {
    number: 4,
    title: "Improve",
    description: "Analyze your progress, adjust your approach, and become the GOAT.",
  },
];

// Reusable step card
function StepCard({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-2xl font-bold">
        {number}
      </div>
      <h3 className="mb-2 text-xl font-bold">{title}</h3>
      <p className="text-zinc-400">{description}</p>
    </div>
  );
}

export default function Tutorial() {
  return (
    <section id="how" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl sm:text-5xl font-bold">How It Works</h2>
          <p className="text-xl text-zinc-400">
            Your journey to greatness in four simple steps
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {STEPS.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
