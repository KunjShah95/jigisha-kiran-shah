import Reviews from '../components/Reviews'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'

export default function ReviewsPage() {
  useSEO({
    title: 'Best LIC Agent in Ahmedabad | Reviews, 5.0★ on Google',
    description:
      'Client reviews for LIC agent Jigisha Kiran Shah in Ahmedabad: 5.0 on Google from 70+ reviews, video testimonials, and what to check before choosing any LIC agent.',
    ogTitle: 'Best LIC Agent in Ahmedabad? Reviews & Testimonials',
    ogDescription:
      'Why families rate Jigisha Kiran Shah 5.0★ on Google. 70+ Google reviews and video testimonials from Ahmedabad clients.',
    path: '/reviews',
    keywords:
      'LIC agent reviews Ahmedabad, best LIC agent in Ahmedabad, best insurance agent in Ahmedabad, best insurance advisor in Gujarat, Jigisha Kiran Shah reviews, best LIC advisor ratings, life insurance testimonials Gujarat',
    breadcrumbLabel: 'Reviews',
  })

  useScrollReveal()

  return <Reviews />
}
