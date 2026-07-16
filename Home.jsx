import { Link } from 'react-router-dom'
import Can3D from '../components/Can3D.jsx'
import BrushDivider from '../components/BrushDivider.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-cobalt relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-10 md:pt-24 md:pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-sunburst text-xs tracking-widest uppercase mb-4">
              Real fruit sacs · Real fruit pieces
            </p>
            <h1 className="font-display text-4xl md:text-6xl text-cream leading-[1.05] mb-6">
              CHEW YOUR
              <br />
              <span className="text-sunburst">JUICE.</span>
            </h1>
            <p className="text-cream/80 max-w-md mb-8 text-lg">
              Ranicana packs real orange sacs and real mango pieces into
              every can — a fruit drink you taste, chew, and remember.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/store"
                className="bg-sunburst text-ink font-display text-sm px-7 py-3.5 rounded-full hover:bg-mango transition-colors"
              >
                Shop Now
              </Link>
              <Link
                to="/about"
                className="border border-cream/40 text-cream font-display text-sm px-7 py-3.5 rounded-full hover:border-sunburst hover:text-sunburst transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="relative">
            <Can3D image="/assets/orange-can.jpg" height={440} />
            {/* Ambient droplets echo the can's splash artwork */}
            <span className="absolute top-6 left-10 w-2 h-2 rounded-full bg-sunburst animate-drip" style={{ animationDelay: '0s' }} />
            <span className="absolute top-2 right-16 w-3 h-3 rounded-full bg-citrus animate-drip" style={{ animationDelay: '0.8s' }} />
            <span className="absolute top-10 right-1/3 w-1.5 h-1.5 rounded-full bg-mango animate-drip" style={{ animationDelay: '1.5s' }} />
          </div>
        </div>
      </section>

      <BrushDivider color="#FFD400" />

      {/* PRODUCT TEASER GRID */}
      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-3xl md:text-4xl text-ink">
              Two Flavors.<br />One Real Promise.
            </h2>
            <Link to="/store" className="hidden md:inline text-citrus font-display text-sm hover:text-mango">
              View full store →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <BrushDivider flip color="#F5821F" />

      {/* BRAND STRIP */}
      <section className="bg-citrus py-14">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid sm:grid-cols-3 gap-8 text-cream text-center">
          <div>
            <p className="font-display text-4xl mb-1">15%</p>
            <p className="text-sm uppercase tracking-widest text-cream/90">Real Fruit Pulp</p>
          </div>
          <div>
            <p className="font-display text-4xl mb-1">10%</p>
            <p className="text-sm uppercase tracking-widest text-cream/90">Fruit Sacs / Pieces</p>
          </div>
          <div>
            <p className="font-display text-4xl mb-1">2</p>
            <p className="text-sm uppercase tracking-widest text-cream/90">Flavors, Chewable</p>
          </div>
        </div>
      </section>
    </div>
  )
}
