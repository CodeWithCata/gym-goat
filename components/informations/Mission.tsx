 
 export default function Mission() {
  return (<section id="mission" className="py-20 px-4 sm:px-6 lg:px-8">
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
      </section>)
 }
 
 