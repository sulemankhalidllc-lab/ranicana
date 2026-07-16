import { Link, NavLink } from 'react-router-dom'

const navLink = ({ isActive }) =>
  `relative pb-1 transition-colors ${
    isActive ? 'text-sunburst' : 'text-cream/90 hover:text-sunburst'
  }`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cobalt/95 backdrop-blur border-b border-cobalt-light/40">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 md:px-8 h-16">
        <Link to="/" className="font-display text-2xl tracking-tight text-cream">
          RANI<span className="text-sunburst">CANA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-body font-medium text-sm uppercase tracking-wide">
          <NavLink to="/" end className={navLink}>Home</NavLink>
          <NavLink to="/store" className={navLink}>Store</NavLink>
          <NavLink to="/about" className={navLink}>About</NavLink>
        </div>

        <Link
          to="/store"
          className="hidden md:inline-block bg-citrus hover:bg-mango text-cream font-display text-xs px-5 py-2.5 rounded-full transition-colors"
        >
          Shop Now
        </Link>

        {/* Mobile: simple link row, no JS menu needed for this scope */}
        <div className="flex md:hidden gap-4 text-cream text-xs font-body uppercase">
          <NavLink to="/store" className={navLink}>Store</NavLink>
          <NavLink to="/about" className={navLink}>About</NavLink>
        </div>
      </nav>
    </header>
  )
}
