// WhyChoose.jsx - Stats & Features Section

import { useScrollReveal } from '../hooks/useScrollReveal'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import './WhyChoose.css'

function WhyChoose() {
  const baseUrl = import.meta.env.BASE_URL
  useScrollReveal('.section-header, .stat-item, .feature-card, .wide-image-section')

  const { ref: statsRef, inView: statsInView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  })

  const stats = [
    { id: 1, value: 8, suffix: '+', label: 'Years Experience' },
    { id: 2, value: 500, suffix: '+', label: 'Projects Completed' },
    { id: 3, value: 98, suffix: '%', label: 'Client Satisfaction' },
    { id: 4, value: 12, suffix: '', label: 'Industry Awards' }
  ]

  const features = [
    {
      id: 1,
      image: baseUrl + 'images/feature-creative.jpg',  
      alt: 'Behind the scenes photography session',
      title: 'Creative Vision',
      description: 'Every shoot begins with understanding your story and translating it into compelling visual narratives.'
    },
    {
      id: 2,
      image: baseUrl + 'images/feature-technical.jpg',  
      alt: 'Professional camera equipment',
      title: 'Technical Excellence',
      description: 'State-of-the-art equipment combined with expert post-processing for flawless results every time.'
    }
  ]

  return (
    <section className="why-choose" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Why Work With Me</span>
          <h2 className="section-title">
            <span className="title-bold">The</span>
            <span className="title-italic">Experience</span>
          </h2>
        </div>

        <div className="stats-section" ref={statsRef}>
          <span className="stats-label">By The Numbers</span>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.id} className="stat-item">
                <div className="stat-value">
                  <CountUp
                    start={0}
                    end={statsInView ? stat.value : 0}
                    duration={2}
                    separator=","
                    preserveValue={true}
                  />
                </div>
                <div className="stat-suffix">{stat.suffix}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="feature-cards">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-image">
                <img src={feature.image} alt={feature.alt} />
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="wide-image-section">
          <div className="wide-image">
            <img src={baseUrl + 'images/wide-landscape.jpg'} alt="Panoramic landscape photography" />
            <div className="wide-overlay">
              <h3 className="wide-title">Let's Create Together</h3>
              <p className="wide-description">
                Your vision, my lens. Let's craft something extraordinary that stands the test of time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose