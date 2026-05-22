


// Import all our section components
// Each import brings in a separate file that handles one section
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IntroGrid from './components/IntroGrid'
import FeaturedProjects from './components/FeaturedProjects'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

// ========================================
// The App Component
// ========================================
// This is a FUNCTION component - the modern way to write React.
// It simply returns JSX (HTML-like code) that describes what to render.
//
// Note: We wrap everything in a <React.Fragment> (the <>...</> shorthand)
// because React components must return ONE root element.

function App() {
  return (
    <>
      {/* Navigation bar - always visible at top */}
      <Navbar />

      {/* Hero section - the big impressive first section */}
      <Hero />

      {/* Intro grid - masonry photo grid */}
      <IntroGrid />

      {/* Featured projects - detailed project showcases */}
      <FeaturedProjects />

      {/* Services - what photography services are offered */}
      <Services />

      {/* Why Choose Me - stats and features */}
      <WhyChoose />

      {/* Testimonials - client reviews slider */}
      <Testimonials />

      {/* FAQ - accordion questions and answers */}
      <FAQ />

      {/* Footer - contact info and links */}
      <Footer />
    </>
  )
}

// Export the component so other files can import it
export default App
