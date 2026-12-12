export default function About() {
  return (
    <section id="about" className="shade-b scroll-mt-24 py-16 md:py-20 relative w-full">
      <div className="max-w-5xl mx-auto px-5">

        <div className="text-center mb-10 fade-in">
          <p className="text-navy-600 dark:text-navy-300 text-sm font-bold uppercase tracking-widest mb-3">About Me</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold dark:text-white text-slate-900">
            Who I <span className="navy-grad-text">Am</span>
          </h2>
          <span className="mt-4 block w-12 h-1 navy-grad-bg rounded-full mx-auto" />
        </div>

        <div className="card-hover bg-white/95 dark:bg-slate-900/90 rounded-3xl border dark:border-white/8 border-black/7 shadow-sm shadow-slate-200/70 dark:shadow-none overflow-hidden fade-in">

          <div className="p-6 sm:p-8 md:p-9">
            <div className="space-y-4 text-sm sm:text-[15px] dark:text-slate-400 text-slate-600 leading-relaxed max-w-2xl">
              <p>
                Hi, I am{' '}
                <span className="navy-grad-text font-semibold">Sahanaj Aman Ritu</span> from Bangladesh, a dedicated{' '}
                <span className="dark:text-slate-200 text-slate-800 font-semibold">Software Engineering student at Daffodil International University (DIU)</span>,
                passionate about learning and creating{' '}
                <span className="text-navy-600 dark:text-navy-300 font-medium">impactful solutions</span>.
              </p>
              <p>
                I enjoy collaborating with others, applying my knowledge to{' '}
                <span className="text-navy-600 dark:text-navy-300 font-medium">real-world challenges</span>, and working on projects that benefit people directly.
              </p>
              <p>
                I thrive in creative, team-driven, and problem-solving environments.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {['Energetic', 'Hardworking', 'Team Player', 'DIU Student'].map(tag => (
                <span key={tag} className="navy-pill">{tag}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
