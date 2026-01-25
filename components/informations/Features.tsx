 
 export default function Features() {
  return (<section id="platform" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-950 to-zinc-900">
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
      </section>)
 }

 
 
 
 
 
 