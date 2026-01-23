export default function Informations() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-zinc-950/90 backdrop-blur-sm border-b border-zinc-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="text-2xl">🐐</div>
              <span className="text-xl font-bold bg-linear-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                Gym-Goat
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-zinc-400 hover:text-white transition-colors">About</a>
              <a href="#mission" className="text-zinc-400 hover:text-white transition-colors">Mission</a>
              <a href="#platform" className="text-zinc-400 hover:text-white transition-colors">Platform</a>
              <a href="#team" className="text-zinc-400 hover:text-white transition-colors">Team</a>
              <button className="bg-emerald-600 hover:bg-emerald-700 px-6 py-2 rounded-lg font-medium transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-emerald-950/50 border border-emerald-900 rounded-full text-emerald-400 text-sm font-medium">
            About Gym-Goat
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-linear-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
            Redefining Fitness Technology
          </h1>
          <p className="text-xl text-zinc-400 leading-relaxed">
            Gym-Goat is more than a fitness app. We're a comprehensive training ecosystem designed to help athletes of all levels achieve their greatest potential through intelligent tracking, personalized guidance, and community support.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">What is Gym-Goat?</h2>
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              Gym-Goat is a cutting-edge fitness platform that combines advanced workout tracking, artificial intelligence, and behavioral science to create a truly personalized training experience. Founded in 2024, we've rapidly grown to serve over 50,000 active athletes across 120 countries.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              Our platform serves everyone from fitness beginners taking their first steps into health and wellness, to competitive athletes fine-tuning their performance. We believe that everyone has the potential to become the Greatest Of All Time in their own fitness journey, and our mission is to provide the tools, knowledge, and support to make that happen.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              What sets Gym-Goat apart is our holistic approach. We don't just track your workouts—we help you understand your progress, identify patterns, optimize your training schedule, prevent injuries, and stay motivated through every phase of your fitness evolution.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-zinc-800/30 border border-zinc-700 rounded-2xl p-8">
              <div className="w-16 h-16 bg-emerald-600/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-zinc-300 text-lg leading-relaxed">
                To democratize world-class fitness coaching and make professional-grade training tools accessible to everyone, regardless of their location, budget, or experience level. We're committed to breaking down the barriers that prevent people from achieving their fitness goals.
              </p>
            </div>

            <div className="bg-zinc-800/30 border border-zinc-700 rounded-2xl p-8">
              <div className="w-16 h-16 bg-emerald-600/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-zinc-300 text-lg leading-relaxed">
                To create a global community where fitness is not intimidating, but empowering. Where data drives smarter decisions, where progress is celebrated, and where every person feels supported in becoming the strongest, healthiest version of themselves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Details */}
      <section id="platform" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">The Gym-Goat Platform</h2>
          
          <div className="space-y-16">
            {/* Feature 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Intelligent Workout Tracking</h3>
                <p className="text-zinc-300 text-lg leading-relaxed mb-4">
                  Our workout tracking system is designed for speed and accuracy. Log exercises in seconds with our smart auto-complete, save custom routines, and access your entire workout history at a glance.
                </p>
                <ul className="space-y-3 text-zinc-300">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Over 2,000 pre-loaded exercises with video demonstrations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Custom exercise creation for your unique movements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Rest timer with customizable intervals and notifications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Plate calculator for quick weight loading</span>
                  </li>
                </ul>
              </div>
              <div className="bg-linear-to-br from-emerald-600/10 to-emerald-900/10 border border-emerald-600/30 rounded-2xl p-8 h-64 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-2xl font-bold text-emerald-400">2M+ Workouts Logged</p>
                  <p className="text-zinc-400 mt-2">And counting every day</p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-linear-to-br from-emerald-600/10 to-emerald-900/10 border border-emerald-600/30 rounded-2xl p-8 h-64 flex items-center justify-center md:order-1">
                <div className="text-center">
                  <div className="text-6xl mb-4">🤖</div>
                  <p className="text-2xl font-bold text-emerald-400">AI-Powered Coaching</p>
                  <p className="text-zinc-400 mt-2">Personalized to your goals</p>
                </div>
              </div>
              <div className="md:order-2">
                <h3 className="text-3xl font-bold mb-4">Personalized Training Plans</h3>
                <p className="text-zinc-300 text-lg leading-relaxed mb-4">
                  Our AI algorithm analyzes your goals, fitness level, available equipment, schedule, and recovery capacity to generate training programs that adapt as you progress.
                </p>
                <ul className="space-y-3 text-zinc-300">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Programs for strength, hypertrophy, endurance, and weight loss</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Automatic progressive overload and deload weeks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Alternative exercises based on your equipment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Integration with your calendar for optimal scheduling</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Advanced Analytics & Insights</h3>
                <p className="text-zinc-300 text-lg leading-relaxed mb-4">
                  Transform your raw workout data into actionable insights. Our analytics dashboard reveals trends, identifies plateaus, and helps you make data-driven decisions about your training.
                </p>
                <ul className="space-y-3 text-zinc-300">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Volume, intensity, and frequency tracking over time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Personal records and strength progression charts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Muscle group distribution and recovery status</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Weekly and monthly summary reports</span>
                  </li>
                </ul>
              </div>
              <div className="bg-linear-to-br from-emerald-600/10 to-emerald-900/10 border border-emerald-600/30 rounded-2xl p-8 h-64 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📈</div>
                  <p className="text-2xl font-bold text-emerald-400">Real-Time Progress</p>
                  <p className="text-zinc-400 mt-2">Watch yourself improve</p>
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-linear-to-br from-emerald-600/10 to-emerald-900/10 border border-emerald-600/30 rounded-2xl p-8 h-64 flex items-center justify-center md:order-1">
                <div className="text-center">
                  <div className="text-6xl mb-4">🌍</div>
                  <p className="text-2xl font-bold text-emerald-400">Global Community</p>
                  <p className="text-zinc-400 mt-2">50K+ active members</p>
                </div>
              </div>
              <div className="md:order-2">
                <h3 className="text-3xl font-bold mb-4">Community & Social Features</h3>
                <p className="text-zinc-300 text-lg leading-relaxed mb-4">
                  Fitness is better together. Connect with training partners, join challenges, share your victories, and draw inspiration from a supportive community of athletes worldwide.
                </p>
                <ul className="space-y-3 text-zinc-300">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Monthly fitness challenges with leaderboards</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Share workouts and achievements with friends</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Public and private training groups</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">▸</span>
                    <span>Motivational streak tracking and badges</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">💪</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Empowerment</h3>
              <p className="text-zinc-400">
                We believe everyone deserves access to the tools and knowledge needed to transform their health and fitness.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Precision</h3>
              <p className="text-zinc-400">
                Data-driven decisions lead to better results. We obsess over accuracy and actionable insights.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Community</h3>
              <p className="text-zinc-400">
                We grow stronger together. Support, accountability, and shared victories drive long-term success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Gym-Goat by the Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-400 mb-2">50K+</div>
              <div className="text-zinc-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-400 mb-2">2M+</div>
              <div className="text-zinc-400">Workouts Logged</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-400 mb-2">120</div>
              <div className="text-zinc-400">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-400 mb-2">4.9</div>
              <div className="text-zinc-400">App Store Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Join the Gym-Goat Family</h2>
          <p className="text-xl text-zinc-400 mb-8">
            Experience the future of fitness tracking and join thousands of athletes who are already crushing their goals.
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-700 px-12 py-5 rounded-lg font-bold text-xl transition-all hover:scale-105 shadow-2xl shadow-emerald-600/30">
            Start Free Today
          </button>
          <p className="text-zinc-500 mt-6">No credit card required • Free forever plan available</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="text-2xl">🐐</div>
                <span className="text-xl font-bold bg-linear-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                  Gym-Goat
                </span>
              </div>
              <p className="text-zinc-400 mb-4">
                Empowering athletes worldwide to reach their peak performance through intelligent training and community support.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Download</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-sm">© 2025 Gym-Goat. All rights reserved.</p>
            <div className="flex gap-6 text-zinc-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}