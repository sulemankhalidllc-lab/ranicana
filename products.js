export const products = [
  {
    slug: 'orange',
    name: 'Ranicana Orange',
    tagline: 'Real orange pulp. Real fruit sacs. Real splash.',
    kcal: 53,
    image: '/assets/orange-can.jpg',
    accent: '#F5821F',
    color: 'Orange',
    description:
      "Made with real orange pulp (15%) and natural orange sacs (10%), Ranicana Orange delivers a juicy, tangy hit in every can. No shortcuts — just fruit, chilled and ready to chew.",
    ingredients: [
      'Water', 'Sugar', 'Orange pulp 15%', 'Natural orange sacs 10%',
      'Acidity regulator (citric acid E-330, sodium citrate E-331)',
      'Antioxidant (ascorbic acid E-300)',
      'Preservative (sodium benzoate E-211)',
      'Stabilizer E-466', 'Permitted food color', 'Nature identical orange flavor',
    ],
    nutrition: {
      serving: 'Per 100ml (Approximate)',
      rows: [
        ['Energy', '53 Kcal'],
        ['Protein', '0g'],
        ['Carbohydrate', '15g'],
        ['Total Sugar', '12.8g'],
        ['Fat', '0g'],
        ['Sodium', '40mg'],
        ['Fiber', '0g'],
      ],
    },
  },
  {
    slug: 'mango',
    name: 'Ranicana Mango',
    tagline: 'Real mango pulp. Real fruit pieces. Real indulgence.',
    kcal: 128,
    image: '/assets/mango-can.jpg',
    accent: '#FFB627',
    color: 'Mango',
    description:
      "Ranicana Mango is built on 15% real mango pulp and 10% mango slice, giving you thick, golden, chewable sweetness in every sip. A tropical favorite in a can.",
    ingredients: [
      'Water', 'Mango pulp 15%', 'Slice 10%', 'Sugar',
      'Acidity regulator (citric acid E-331)',
      'Antioxidant (ascorbic acid E-300)',
      'Preservative (sodium benzoate E-211)',
      'Stabilizer E-466', 'Permitted food color (E-160a)',
      'Nature identical mango flavor',
    ],
    nutrition: {
      serving: 'Per 100ml (Approximate)',
      rows: [
        ['Energy', '48 Kcal'],
        ['Carbohydrate', '17g'],
        ['Total Sugar', '12.8g'],
        ['Fat', '0g'],
        ['Protein', '0g'],
        ['Sodium', '0.04g'],
      ],
    },
  },
]

export const getProduct = (slug) => products.find((p) => p.slug === slug)
