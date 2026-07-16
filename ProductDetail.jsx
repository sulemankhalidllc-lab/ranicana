import { useParams, Link, Navigate } from 'react-router-dom'
import Can3D from '../components/Can3D.jsx'
import BrushDivider from '../components/BrushDivider.jsx'
import { getProduct, products } from '../data/products.js'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)

  if (!product) return <Navigate to="/store" replace />

  const other = products.find((p) => p.slug !== slug)

  return (
    <div>
      <section className="bg-cobalt">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <Can3D image={product.image} height={460} />

          <div>
            <p
              className="inline-block font-mono text-xs px-3 py-1 rounded-full text-ink mb-4"
              style={{ backgroundColor: product.accent }}
            >
              {product.kcal} KCAL / 100ML
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-cream mb-4">
              {product.name}
            </h1>
            <p className="text-cream/80 text-lg mb-8 max-w-md">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/store"
                className="bg-sunburst text-ink font-display text-sm px-7 py-3.5 rounded-full hover:bg-mango transition-colors"
              >
                Back to Store
              </Link>
              <Link
                to={`/product/${other.slug}`}
                className="border border-cream/40 text-cream font-display text-sm px-7 py-3.5 rounded-full hover:border-sunburst hover:text-sunburst transition-colors"
              >
                Try {other.name} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BrushDivider color={product.accent} />

      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl text-ink mb-4">Ingredients</h2>
            <ul className="space-y-2 text-sm text-ink/80">
              {product.ingredients.map((ing) => (
                <li key={ing} className="flex gap-2">
                  <span className="text-citrus">•</span>{ing}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-ink mb-4">Nutrition Facts</h2>
            <p className="font-mono text-xs text-ink/60 mb-3 uppercase tracking-wide">
              {product.nutrition.serving}
            </p>
            <table className="w-full text-sm border-collapse">
              <tbody>
                {product.nutrition.rows.map(([label, value]) => (
                  <tr key={label} className="border-b border-ink/10">
                    <td className="py-2 font-medium">{label}</td>
                    <td className="py-2 text-right font-mono">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
