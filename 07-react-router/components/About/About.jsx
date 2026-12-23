import { Link } from 'react-router-dom'

const stats = [
  { n: '40+', l: 'Countries' },
  { n: '120k', l: 'Happy feet' },
  { n: '60d', l: 'Comfort guarantee' },
  { n: '4.9★', l: 'Avg rating' },
]

export default function About() {
  return (
    <div className="bg-white">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-emerald-600 font-semibold text-sm tracking-widest">OUR STORY</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Great sneakers, <span className="text-emerald-600">fair prices.</span>
          </h1>
          <p className="mt-6 text-slate-600 leading-relaxed">
            SOLE started in a garage in 2021 with one idea: great sneakers shouldn't cost a fortune.
            Today we ship to 40+ countries, still obsessed with comfort, craft, and clean design.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Every pair is made from recycled materials and backed by a 60-day comfort guarantee —
            if your feet aren't happy, neither are we.
          </p>
          <Link to="/contact" className="inline-block mt-8 rounded-full bg-slate-900 text-white font-semibold px-7 py-3 hover:bg-slate-800 transition">
            Get in touch
          </Link>
        </div>

        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl bg-slate-100">
          <img
            src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80"
            alt="Our workshop"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <p className="text-4xl font-extrabold text-emerald-600">{s.n}</p>
              <p className="text-sm text-slate-500 mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
