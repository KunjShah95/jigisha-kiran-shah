import Reviews from '../components/Reviews'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'

export default function ReviewsPage() {
  useSEO({
    title: 'Client Reviews & Testimonials | 5.0★ LIC Agent Ahmedabad',
    description:
      'Client reviews for LIC advisor Jigisha Kiran Shah in Ahmedabad: 5.0 on Google from 70+ reviews, plus video testimonials. Retirement, term, pension and child-plan stories.',
    ogTitle: 'Top Rated LIC Agent Ahmedabad — Client Testimonials',
    ogDescription:
      'Why families rate Jigisha Kiran Shah 5.0★ on Google. 70+ Google reviews and video testimonials from Ahmedabad clients.',
    path: '/reviews',
    keywords:
      'LIC agent reviews Ahmedabad, Jigisha Kiran Shah reviews, best LIC advisor ratings, life insurance testimonials Gujarat',
    breadcrumbLabel: 'Reviews',
  })

  useScrollReveal()

  return <Reviews />
}
