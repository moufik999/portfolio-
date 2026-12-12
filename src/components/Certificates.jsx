import { useEffect, useState } from 'react'
import codeTrap from '../assets/certificates/code-trap-2025.jpg'
import awsPrompt from '../assets/certificates/aws-prompt-engineering.jpg'
import typingTitans from '../assets/certificates/typing-titans-2025.jpg'
import msCopilot from '../assets/certificates/microsoft-365-copilot.jpg'
import cdcSeminar from '../assets/certificates/cdc-ai-seminar.jpg'

const CERTS = [
  {
    title: 'Essentials of Prompt Engineering',
    issuer: 'AWS Training & Certification',
    date: 'June 2025',
    type: 'Completion',
    img: awsPrompt,
  },
  {
    title: 'Ask Questions and Analyze Content with Microsoft 365 Copilot',
    issuer: 'Microsoft',
    date: 'June 2025',
    type: 'Completion',
    img: msCopilot,
  },
  {
    title: 'DIU Code Trap Programming Contest, Spring 2025',
    issuer: 'DIU Software Engineering Club',
    date: 'Spring 2025',
    type: 'Participation',
    img: codeTrap,
  },
  {
    title: 'Typing Titans 2025 Contest',
    issuer: 'Software Engineering Club (SEC), Dept. of SWE, DIU',
    date: '2025',
    type: 'Participation',
    img: typingTitans,
  },
  {
    title: 'Empowering Future Leaders: Harnessing AI for Innovation and Career Success',
    issuer: 'Career Development Center (CDC), DIU',
    date: 'March 2025',
    type: 'Seminar',
    img: cdcSeminar,
  },
]

export default function Certificates() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = e => { if (e.key === 'Escape') setOpen(null) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <section id="certificates" className="shade-b scroll-mt-24 py-16 md:py-20 relative w-full">
      <div className="max-w-5xl mx-auto px-5">

        <div className="text-center mb-10 fade-in">
          <p className="text-navy-600 dark:text-navy-300 text-sm font-bold uppercase tracking-widest mb-3">Achievements</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold dark:text-white text-slate-900">
            My <span className="navy-grad-text">Certificates</span>
          </h2>
          <span className="mt-4 block w-12 h-1 navy-grad-bg rounded-full mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 fade-in">
          {CERTS.map(c => (
            <button
              key={c.title}
              type="button"
              onClick={() => setOpen(c)}
              aria-label={`View certificate: ${c.title}`}
              className="card-hover text-left bg-white/95 dark:bg-slate-900/90 rounded-2xl border dark:border-white/8 border-black/7 shadow-sm shadow-slate-200/70 dark:shadow-none overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={c.img}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5 flex flex-col gap-2 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="navy-pill">{c.type}</span>
                  <span className="text-xs dark:text-slate-400 text-slate-500 font-medium">{c.date}</span>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold dark:text-white text-slate-900 leading-snug">{c.title}</h3>
                <p className="text-xs dark:text-slate-400 text-slate-500 leading-relaxed">{c.issuer}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center text-lg font-bold"
            >
              ×
            </button>
            <img src={open.img} alt={`${open.title} certificate`} className="w-full max-h-[80vh] object-contain rounded-xl bg-white" />
            <p className="mt-3 text-center text-sm font-semibold text-white">{open.title}</p>
          </div>
        </div>
      )}
    </section>
  )
}
