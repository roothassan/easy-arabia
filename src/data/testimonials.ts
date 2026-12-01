type Testimonial = {
  id: string
  quote: string
  attribution: string
}

export const testimonials: Readonly<Record<'en' | 'ar', readonly Testimonial[]>> = {
  en: [],
  ar: [],
}
