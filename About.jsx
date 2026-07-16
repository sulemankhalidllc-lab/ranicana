import BrushDivider from '../components/BrushDivider.jsx'

export default function About() {
  return (
    <div>
      <section className="bg-cobalt py-16 md:py-20 text-center">
        <p className="font-mono text-sunburst text-xs tracking-widest uppercase mb-4">
          Our Story
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-cream max-w-2xl mx-auto">
          We Don't Flavor Water. We Can Fruit.
        </h1>
      </section>

      <BrushDivider color="#FFD400" />

      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8 space-y-6 text-ink/85 text-lg leading-relaxed">
          <p>
            Most fruit drinks are flavor pretending to be fruit. Ranicana starts
            the other way around — real orange pulp, real orange sacs, real mango
            pieces, suspended in the can so the first thing you notice isn't a
            taste, it's a texture.
          </p>
          <p>
            That's why every can carries a chew symbol, not just a sip symbol.
            Shake it, pour it, and you'll find pieces of the fruit itself —
            not an aftertaste standing in for it.
          </p>
          <p>
            We keep the ingredient list short and the fruit content high: 15%
            pulp, 10% sacs or pieces, the rest is water, a touch of sugar, and
            just enough stabilizer to keep the fruit suspended instead of
            settling at the bottom.
          </p>
        </div>
      </section>

      <BrushDivider flip color="#F5821F" />

      <section className="bg-cobalt py-16">
        <div className="max-w-5xl mx-auto px-5 md:px-8 grid sm:grid-cols-3 gap-8 text-cream text-center">
          <div>
            <p className="font-display text-2xl text-sunburst mb-2">Sourced</p>
            <p className="text-sm text-cream/70">Real orange and mango pulp, not concentrate-only syrups.</p>
          </div>
          <div>
            <p className="font-display text-2xl text-sunburst mb-2">Textured</p>
            <p className="text-sm text-cream/70">Fruit sacs and pieces you can feel, not just taste.</p>
          </div>
          <div>
            <p className="font-display text-2xl text-sunburst mb-2">Honest</p>
            <p className="text-sm text-cream/70">Full nutrition and ingredient transparency on every can.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
