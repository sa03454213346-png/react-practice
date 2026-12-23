import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <p className="text-white font-extrabold text-2xl">SOLE<span className="text-emerald-500">.</span></p>
            <p className="text-sm text-slate-400 mt-3 max-w-xs">Fresh kicks, weekly drops. Built for comfort, made to last.</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3 text-sm">Shop</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">New in</Link></li>
              <li><Link to="/about" className="hover:text-white transition">Our story</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3 text-sm">Help</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li><Link to="/contact" className="hover:text-white transition">Support</Link></li>
              <li><Link to="/github" className="hover:text-white transition">Founder</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3 text-sm">Follow</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition">TikTok</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">© 2026 SOLE. · built by Sajjad</p>
          <p className="text-xs text-slate-500">Made with React Router</p>
        </div>
      </div>
    </footer>
  )
}
