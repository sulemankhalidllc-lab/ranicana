import BrushDivider from '../components/BrushDivider.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

export default function Store() {
  return (
    <div>
      <section className="bg-cobalt py-16 md:py-20 text-center">
        <p className="font-mono text-sunburst text-xs tracking-widest uppercase mb-4">
          The Full Lineup
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-cream">
          The Ranicana Store
        </h1>
      </section>

      <BrushDivider color="#FFD400" />

      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid sm:grid-cols-2 gap-6">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
