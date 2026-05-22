// Testimonials.jsx - Client Reviews Slider

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay, Keyboard } from 'swiper/modules'
import 'swiper/swiper-bundle.css'
import './Testimonials.css'

function Testimonials() {
  const baseUrl = import.meta.env.BASE_URL

  const testimonials = [
    {
      id: 1,
      image: baseUrl + 'images/testimonial-sarah.jpg',
      alt: 'Sarah Mitchell',
      quote: "Working with Airlens was an absolute dream. The attention to detail and artistic vision transformed our editorial into something truly magical. Every shot was perfection.",
      name: 'Sarah Mitchell',
      role: 'Creative Director, Vogue'
    },
    {
      id: 2,
      image: baseUrl + 'images/testimonial-james.jpg',
      alt: 'James Chen',
      quote: 'The ability to capture the essence of my collection while adding a unique artistic perspective is rare. These images exceeded all my expectations.',
      name: 'James Chen',
      role: 'Fashion Designer'
    },
    {
      id: 3,
      image: baseUrl + 'images/testimonial-emma.jpg',
      alt: 'Emma Rodriguez',
      quote: "Our wedding photos are absolutely stunning. Every emotion, every moment was captured beautifully. We'll treasure these forever.",
      name: 'Emma Rodriguez',
      role: 'Bride, Wedding Client'
    },
    {
      id: 4,
      image: baseUrl + 'images/testimonial-michael.jpg',
      alt: 'Michael Park',
      quote: 'The commercial work delivered for our campaign was exceptional. Professional, creative, and perfectly aligned with our brand identity.',
      name: 'Michael Park',
      role: 'CEO, Luxe Brand'
    }
  ]

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Client Stories</span>
          <h2 className="section-title">
            <span className="title-bold">Kind</span>
            <span className="title-italic">Words</span>
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Autoplay, Keyboard]}
          navigation
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          keyboard={{ enabled: true }}
          spaceBetween={24}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="testimonial-card">
                <div className="testimonial-image">
                  <img src={item.image} alt={item.alt} />
                </div>
                <div className="testimonial-content">
                  <p className="testimonial-quote">"{item.quote}"</p>
                  <div className="testimonial-author">
                    <span className="author-name">{item.name}</span>
                    <span className="author-role">{item.role}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials