import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="group relative bg-cobalt rounded-3xl p-6 flex flex-col items-center text-center overflow-hidden">
      <span
        className="absolute top-4 right-4 font-mono text-xs text-cream bg-citrus rounded-full px-3 py-1"
        style={{ backgroundColor: product.accent }}
      >
        {product.kcal} KCAL
      </span>

      <img
        src={product.image}
        alt={`Ranicana ${product.color} can`}
        className="w-40 h-auto object-contain mb-6 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
      />

      <h3 className="font-display text-lg text-cream mb-1">{product.name}</h3>
      <p className="text-cream/70 text-sm mb-6">{product.tagline}</p>

      <Link
        to={`/product/${product.slug}`}
        className="mt-auto inline-block bg-sunburst text-ink font-display text-xs px-5 py-2.5 rounded-full hover:bg-mango transition-colors"
      >
        View Details
      </Link>
    </div>
  )
}
