import { GALLERY } from './data/gallery'
import { lazy } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import { useSEO } from './hooks/useSEO'
import { whatsappUrl } from './lib/contact'

// Route-level code splitting: home eager (LCP), rest lazy.
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const AreasIndexPage = lazy(() => import('./pages/AreasIndexPage'))
const AreaPage = lazy(() => import('./pages/AreaPage'))
const BlogIndexPage = lazy(() => import('./pages/BlogIndexPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const GuidesIndexPage = lazy(() => import('./pages/GuidesIndexPage'))
const GuidePage = lazy(() => import('./pages/GuidePage'))
const BookPage = lazy(() => import('./pages/BookPage'))
const ProtectionCheckPage = lazy(() => import('./pages/ProtectionCheckPage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const CalculatorsPage = lazy(() => import('./pages/CalculatorsPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const GujaratiPage = lazy(() => import('./pages/GujaratiPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const HindiPage = lazy(() => import('./pages/HindiPage'))
const PolicyCardPage = lazy(() => import('./pages/PolicyCardPage'))
const GlossaryPage = lazy(() => import('./pages/GlossaryPage'))
const SiteMapPage = lazy(() => import('./pages/SiteMapPage'))
const PressPage = lazy(() => import('./pages/PressPage'))

function NotFound() {
  useSEO({
    title: 'Page not found',
    description: 'The page you are looking for does not exist. Explore LIC plans, about, reviews, or contact Jigisha Kiran Shah, LIC advisor in Ahmedabad.',
    path: '/404',
    noindex: true,
  })
  return (
    <main className="pt-28 lg:pt-32 pb-16 lg:pb-24 bg-cream">
      <div className="container relative z-10 max-w-2xl mx-auto text-center">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold-dark mb-4">Error 404</p>
        <h1 className="text-center text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">Page not found</h1>
        <p className="text-base text-gray-600 font-light mb-8">The page you are looking for does not exist or may have moved. Try one of these instead — or just call or message Jigisha and ask.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <Link to="/" className="inline-flex items-center justify-center px-6 py-3 bg-midnight text-white text-sm font-bold rounded-full hover:bg-gold active:scale-[0.98] transition-ui min-h-11">Go back to homepage</Link>
          <Link to="/sitemap" className="inline-flex items-center justify-center px-6 py-3 bg-white border border-border text-midnight text-sm font-bold rounded-full hover:border-gold/60 hover:text-gold-dark active:scale-[0.98] transition-ui min-h-11">Browse all pages</Link>
          <a href={whatsappUrl("Hi Jigisha ben, I found your website but could not find the page I was looking for. Can you help?")} target="_blank" rel="noopener noreferrer" data-cta="404-whatsapp" className="inline-flex items-center justify-center px-6 py-3 bg-whatsapp text-white text-sm font-bold rounded-full hover:bg-whatsapp-dark active:scale-[0.98] transition-ui min-h-11">Ask on WhatsApp</a>
        </div>
        <nav aria-label="Popular pages" className="text-left rounded-2xl border border-border bg-white p-5 sm:p-6 mb-6">
          <h2 className="font-display font-bold text-midnight mb-3">Popular pages</h2>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {[
              ['/services', 'LIC plans & services'],
              ['/book', 'Book a free consultation'],
              ['/protection-check', 'Protection Check'],
              ['/calculators', 'Free calculators'],
              ['/guides', 'Guides & comparisons'],
              ['/contact', 'Contact — phone, email, office'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="font-medium text-midnight hover:text-gold-dark underline-offset-2 hover:underline inline-flex items-center min-h-11 sm:min-h-0 sm:py-1">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-gray-600">
          Prefer to talk? Call{' '}
          <a href="tel:+919824025435" data-cta="404-call" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">+91 98240 25435</a>{' '}
          (Mon–Sat 9 AM–9 PM, Sun 9 AM–2 PM).
        </p>
      </div>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/gu" element={<GujaratiPage />} />
        <Route path="/gu/guides/:slug" element={<GuidePage />} />
        <Route path="/hi" element={<HindiPage />} />
        <Route path="/policy-card" element={<PolicyCardPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/protection-check" element={<ProtectionCheckPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/calculators" element={<CalculatorsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/areas" element={<AreasIndexPage />} />
        <Route path="/areas/:slug" element={<AreaPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/guides" element={<GuidesIndexPage />} />
        <Route path="/guides/:slug" element={<GuidePage />} />
        {GALLERY.map((photo, index) => (
          <Route key={photo.id} path={`/gallery/${photo.id}`} element={<GalleryPage index={index} />} />
        ))}
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/sitemap" element={<SiteMapPage />} />
        <Route path="/press" element={<PressPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
