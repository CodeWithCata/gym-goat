interface HeroProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export default function Hero({
  title = "Unleash Your Inner Goat 🐐",
  subtitle = "Transform your fitness journey with intelligent workout tracking, personalized training plans, and a community that pushes you to become the Greatest Of All Time.",
  badgeText = "The Ultimate Fitness Platform",
  ctaPrimary = "Get Started Free",
  ctaSecondary = "Learn More",
}: HeroProps) {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        
        {/* Badge */}
        <div className="inline-block mb-4 rounded-full border border-emerald-900 bg-emerald-950/50 px-4 py-2 text-sm font-medium text-emerald-400">
          {badgeText}
        </div>

        {/* Title */}
        <h1 className="mb-6 bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-5xl font-bold text-transparent sm:text-6xl lg:text-7xl">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="mb-12 text-xl leading-relaxed text-zinc-400 sm:text-2xl">
          {subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a href="/login" className="rounded-lg bg-emerald-600 px-8 py-4 font-semibold text-lg shadow-lg shadow-emerald-600/20 transition-all hover:scale-105 hover:bg-emerald-700">
            {ctaPrimary}
          </a>
          <a href="/informations" className="rounded-lg border border-zinc-700 bg-zinc-800 px-8 py-4 font-semibold text-lg transition-all hover:scale-105 hover:bg-zinc-700">
            {ctaSecondary}
          </a>
        </div>

      </div>
    </section>
  );
}
