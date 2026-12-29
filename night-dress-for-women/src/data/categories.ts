import type { Category } from './types.ts'

export const categories: Category[] = [
  {
    slug: 'night-suits', name: 'Night Suits',
    intro: 'Matching tops and trousers for easy evenings and slow mornings.',
    image: 'cat-night-suits', focus: '50% 40%', searchTerms: 'nightsuit',
  },
  {
    slug: 'satin-nightwear', name: 'Satin Nightwear',
    intro: 'Smooth, softly shining styles for nights that feel a little dressed up.',
    image: 'cat-satin', focus: '50% 30%',
  },
  {
    slug: 'pajama-sets', name: 'Pajama Sets',
    intro: 'Relaxed sets to change into the moment you are home.',
    image: 'cat-pajama-sets', focus: '50% 60%', searchTerms: 'pyjama pjs',
  },
  {
    slug: 'night-gowns', name: 'Night Gowns',
    intro: 'Long and short night dresses with an easy, flowing shape.',
    image: 'cat-night-gowns', focus: '70% 50%', searchTerms: 'night dress nightdress nighty nightie',
  },
  {
    slug: 'robes', name: 'Robes',
    intro: 'Tie-waist layers to wrap over anything you sleep in.',
    image: 'cat-robes', focus: '50% 30%',
  },
  {
    slug: 'lounge-wear', name: 'Lounge Wear',
    intro: 'Comfortable sets for rest days, reading and late breakfasts.',
    image: 'cat-lounge', focus: '45% 50%', searchTerms: 'loungewear',
  },
]
