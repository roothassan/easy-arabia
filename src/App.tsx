import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { BookingFinder } from './components/sections/BookingFinder'
import { FAQ } from './components/sections/FAQ'
import { FinalCTA } from './components/sections/FinalCTA'
import { Hero } from './components/sections/Hero'
import { RoutesPricing } from './components/sections/RoutesPricing'
import { Testimonials } from './components/sections/Testimonials'
import { HowItWorks, Services, Vehicles, WhyChooseUs } from './components/sections/TripInformation'
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp'
import { ar } from './i18n/ar'
import { en } from './i18n/en'

export function App({ arabic }: { arabic: boolean }) {
  const content = arabic ? ar : en

  return (
    <div className="flex min-h-dvh flex-col bg-surface text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:bg-white focus:p-3">
        {content.skipToContent}
      </a>
      <Header arabic={arabic} content={content} />
      <main id="main" tabIndex={-1} className="flex-1">
        <Hero content={content} />
        <BookingFinder content={content} />
        <WhyChooseUs content={content} />
        <Vehicles content={content} />
        <RoutesPricing content={content} />
        <HowItWorks content={content} />
        <Services content={content} />
        <Testimonials language={arabic ? 'ar' : 'en'} title={content.testimonialsTitle} />
        <FAQ content={content} />
        <FinalCTA content={content} />
      </main>
      <Footer home={arabic ? '/ar/' : '/'} content={content} />
      <FloatingWhatsApp content={content} />
    </div>
  )
}
