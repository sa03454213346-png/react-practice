export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-[80vh]">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* left — info */}
        <div>
          <span className="text-emerald-600 font-semibold text-sm tracking-widest">SUPPORT</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">Need help?</h1>
          <p className="mt-4 text-slate-600 max-w-sm">
            Order issues, sizing, returns — our team replies within 24 hours, 7 days a week.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center">✉</span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Email</p>
                <p className="text-sm text-slate-500">help@sole.store</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center">☎</span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Phone</p>
                <p className="text-sm text-slate-500">Mon–Fri · 9am–6pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* right — form */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sm:p-8">
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-sm font-medium text-slate-700">Name</label>
              <input type="text" placeholder="Your name" className="mt-1 w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input type="email" placeholder="you@email.com" className="mt-1 w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Message</label>
              <textarea rows={4} placeholder="How can we help?" className="mt-1 w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition" />
            </div>
            <button type="submit" className="mt-2 rounded-full bg-slate-900 text-white font-semibold py-3 hover:bg-slate-800 transition">
              Send message
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
