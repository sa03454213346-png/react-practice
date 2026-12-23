import { Link } from 'react-router-dom'

const products = [
  { name: 'Aero Runner', price: '$129', tag: 'New', bg: 'bg-rose-100', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
  { name: 'Street Low', price: '$99', tag: 'Hot', bg: 'bg-amber-100', img: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=600&q=80' },
  { name: 'Cloud Max', price: '$159', tag: 'New', bg: 'bg-sky-100', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80' },
  { name: 'Retro 90', price: '$119', tag: 'Sale', bg: 'bg-emerald-100', img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80' },
]

export default function Home() {
  return (
    <div className="bg-white">
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-60" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold tracking-widest">
              NEW SEASON · 2026
            </span>
            <h1 className="mt-5 text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
              Step into<br /><span className="text-emerald-600">SOLE.</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-md">
              Fresh kicks, dropped weekly. Recycled materials, 60-day comfort guarantee, free shipping over $100.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Link to="/about" className="rounded-full bg-slate-900 text-white font-semibold px-7 py-3 hover:bg-slate-800 transition">
                Shop the drop
              </Link>
              <Link to="/contact" className="rounded-full border border-slate-300 text-slate-800 font-semibold px-7 py-3 hover:border-slate-400 transition">
                Contact us
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-emerald-200 to-sky-200 overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80"
                alt="Featured sneaker"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg px-5 py-3">
              <p className="text-xs text-slate-500">Starting at</p>
              <p className="text-xl font-extrabold text-slate-900">$99</p>
            </div>
          </div>
        </div>
      </section>

      {/* trust strip */}
      <div className="border-y border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-sm text-slate-500 font-medium">
          <span>★ 12,400+ reviews</span>
          <span>♻ Recycled materials</span>
          <span>🚚 Free shipping $100+</span>
          <span>↩ 60-day returns</span>
        </div>
      </div>

      {/* products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Featured drops</h2>
            <p className="text-slate-500 mt-1">This week's most-loved pairs.</p>
          </div>
          <Link to="/about" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">View all →</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.map((p) => (
            <div key={p.name} className="group rounded-2xl border border-slate-200 p-3 hover:shadow-xl hover:-translate-y-1 transition">
              <div className={`relative aspect-square rounded-xl ${p.bg} overflow-hidden`}>
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-slate-800">{p.tag}</span>
              </div>
              <div className="mt-3 px-1 flex items-center justify-between">
                <p className="font-semibold text-slate-900 text-sm">{p.name}</p>
                <p className="text-slate-900 font-bold text-sm">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="rounded-3xl bg-slate-900 text-white px-8 py-12 sm:px-14 sm:py-16 text-center relative overflow-hidden">
          <div className="absolute -top-16 -left-16 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl" />
          <h3 className="relative text-3xl sm:text-4xl font-extrabold">Join the SOLE. club</h3>
          <p className="relative mt-3 text-slate-300 max-w-md mx-auto">Early access to drops, members-only prices, and 15% off your first order.</p>
          <Link to="/contact" className="relative inline-block mt-7 rounded-full bg-emerald-500 text-slate-900 font-bold px-8 py-3 hover:bg-emerald-400 transition">
            Get 15% off
          </Link>
        </div>
      </section>
    </div>
  )
}
