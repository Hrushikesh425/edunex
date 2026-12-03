import type { Category } from '../types'

export const categories: Category[] = [
  {
    id: 'digital-literacy',
    name: 'Digital Literacy',
    tagline: 'Confidence with everyday technology',
    description:
      'Phones, payments, safety and the everyday digital skills that keep you independent.',
    icon: 'smartphone',
  },
  {
    id: 'technology',
    name: 'Technology & Computers',
    tagline: 'From first clicks to useful tools',
    description:
      'Computers, email, spreadsheets and the practical software used at work and at home.',
    icon: 'laptop',
  },
  {
    id: 'communication',
    name: 'Communication Skills',
    tagline: 'Be understood, with clarity',
    description:
      'Speaking, writing and conversational English for work, services and community life.',
    icon: 'messages',
  },
  {
    id: 'financial',
    name: 'Financial Literacy',
    tagline: 'Make money decisions with clarity',
    description:
      'Budgets, savings, interest and loans explained in plain language, with real examples.',
    icon: 'wallet',
  },
  {
    id: 'environment',
    name: 'Environmental Awareness',
    tagline: 'Small habits, shared impact',
    description:
      'Waste, water and local ecology — practical steps that begin at your doorstep.',
    icon: 'leaf',
  },
  {
    id: 'entrepreneurship',
    name: 'Entrepreneurship',
    tagline: 'Turn a skill into a livelihood',
    description:
      'For small shop owners, makers and anyone exploring a local enterprise.',
    icon: 'store',
  },
  {
    id: 'practical',
    name: 'Practical Life Skills',
    tagline: 'Everyday competence, step by step',
    description:
      'First aid, home repairs, gardening and the skills that make daily life safer.',
    icon: 'wrench',
  },
]

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<Category['id'], Category>
