const GROUPS = [
  {
    title: 'Strengths',
    pills: ['Energetic', 'Hardworking'],
  },
  {
    title: 'Personal Interests',
    pills: ['Traveling', 'Watching Movies', 'Shopping', 'Reading Books'],
  },
]

export default function Skills() {
  return (
    <section id="interests" className="shade-a scroll-mt-24 py-16 md:py-20 relative w-full">
      <div className="max-w-5xl mx-auto px-5">

        <div className="text-center mb-10 fade-in">
          <p className="text-navy-600 dark:text-navy-300 text-sm font-bold uppercase tracking-widest mb-3">Beyond The Classroom</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold dark:text-white text-slate-900">
            Strengths &amp; <span className="navy-grad-text">Interests</span>
          </h2>
          <span className="mt-4 block w-12 h-1 navy-grad-bg rounded-full mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4 fade-in">
          {GROUPS.map(g => (
            <div
              key={g.title}
              className="card-hover bg-white/95 dark:bg-slate-900/90 rounded-2xl border dark:border-white/8 border-black/7 shadow-sm shadow-slate-200/60 dark:shadow-none p-6"
            >
              <p className="text-sm font-bold dark:text-white text-slate-900 mb-4">{g.title}</p>
              <div className="flex flex-wrap gap-2">
                {g.pills.map(p => <span key={p} className="navy-pill">{p}</span>)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
