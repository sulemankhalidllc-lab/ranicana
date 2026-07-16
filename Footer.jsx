import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <p className="font-display text-xl text-cream mb-3">
            RANI<span className="text-sunburst">CANA</span>
          </p>
          <p className="text-sm leading-relaxed">
            Real fruit. Real sacs. Real pieces.
            No shortcuts in the can.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-sunburst mb-3">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-sunburst">Home</Link></li>
            <li><Link to="/store" className="hover:text-sunburst">Store</Link></li>
            <li><Link to="/about" className="hover:text-sunburst">About</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-sunburst mb-3">Flavors</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/product/orange" className="hover:text-sunburst">Orange</Link></li>
            <li><Link to="/product/mango" className="hover:text-sunburst">Mango</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-sunburst mb-3">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>hello@ranicana.com</li>
            <li>Sales & Marketing By RJ</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Ranicana. All rights reserved.
      </div>
    </footer>
  )
}
