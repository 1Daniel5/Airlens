// ========================================
// Services.jsx - Photography Services Section
// ========================================
// This section shows the 4 photography services offered.
// Each service has an icon, title, and description.
//
// We use 'react-icons' library for icons instead of Font Awesome.
// react-icons gives us popular icon sets (FontAwesome, Material, etc.)
// as React components. It's easier to use and tree-shakes unused icons.

import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
// Import specific icons from react-icons/fa (Font Awesome)
import { FaCamera, FaGem, FaUsers, FaStar } from 'react-icons/fa'
import './Services.css'

function Services() {
  // Activate scroll reveal
  useScrollReveal('.services-header, .service-card')

  // ========================================
  // Services Data
  // ========================================
  // Each service has an icon component, title, and description.
  // We store the icon as a reference to the imported component.

  const services = [
    {
      id: 1,
      icon: FaCamera,    // Reference to the Camera icon component
      title: 'Portrait Sessions',
      description: 'Individual, couple, and family portraits that capture authentic personalities and genuine connections.'
    },
    {
      id: 2,
      icon: FaGem,
      title: 'Fashion Editorial',
      description: 'High-end fashion photography for brands, magazines, and lookbooks with artistic direction.'
    },
    {
      id: 3,
      icon: FaUsers,
      title: 'Event Coverage',
      description: 'Documenting weddings, corporate events, and special occasions with a storytelling approach.'
    },
    {
      id: 4,
      icon: FaStar,
      title: 'Commercial Work',
      description: 'Product photography and brand campaigns that elevate your visual identity and marketing.'
    }
  ]

  return (
    <section className="services" id="services">
      <div className="container">
        {/* Section header */}
        <div className="services-header">
          <span className="section-subtitle">What I Offer</span>
          <h2 className="section-title">
            <span className="title-bold">Photography</span>
            <span className="title-italic">Services</span>
          </h2>
          <p className="services-description">
            From concept to final delivery, I provide comprehensive photography services
            tailored to your unique vision and needs.
          </p>
        </div>

        {/* Services grid - 4 cards */}
        <div className="services-grid">
          {services.map((service) => {
            // Create the icon component from the reference
            // We use PascalCase variable names for components
            const IconComponent = service.icon

            return (
              <div key={service.id} className="service-card">
                {/* Icon wrapper with dark background */}
                <div className="service-icon">
                  {/* Render the icon component */}
                  <IconComponent />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
