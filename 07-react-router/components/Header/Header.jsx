import { Link, NavLink } from "react-router-dom"

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition ${isActive ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'}`

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-slate-900">
          SOLE<span className="text-emerald-500">.</span>
        </Link>

        <div className="flex items-center gap-5 sm:gap-8">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <NavLink to="/github" className={linkClass}>Founder</NavLink>
        </div>

        <Link
          to="/contact"
          className="hidden sm:inline-flex items-center rounded-full bg-slate-900 text-white text-sm font-semibold px-5 py-2 hover:bg-slate-800 transition"
        >
          Shop
        </Link>
      </nav>
    </header>
  )
}

export default Header
