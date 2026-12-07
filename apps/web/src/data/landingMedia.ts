export interface LandingMediaAsset {
  src: string
  alt: string
}

export const PROPERTY_DEMO_IMAGES: Record<string, LandingMediaAsset> = {
  Bengaluru: {
    src: 'https://images.unsplash.com/photo-1792151305937-98650e9bca55?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern high-rise residential tower with landscaped balconies in Bengaluru',
  },
  Mumbai: {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Luxury contemporary residence with floor-to-ceiling glass in Mumbai',
  },
  Pune: {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern architectural villa and terrace with warm stone in Pune',
  },
  Gurugram: {
    src: 'https://images.unsplash.com/photo-1792151305937-98650e9bca55?auto=format&fit=crop&w=1200&q=80',
    alt: 'Contemporary luxury apartment exterior in Gurugram',
  },
  Kolkata: {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern luxury residential tower in Salt Lake, Kolkata',
  },
}

export function getPropertyDemoImage(city: string): LandingMediaAsset {
  return (
    PROPERTY_DEMO_IMAGES[city] ?? {
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Verified modern Indian residential property',
    }
  )
}
