// IntroGrid.jsx - Masonry Photo Grid Section

import React from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './IntroGrid.css'

function IntroGrid() {
  const baseUrl = import.meta.env.BASE_URL
  useScrollReveal('.intro-header, .grid-item, .intro-accent')

  const gridItems = [
    { 
      id: 1, 
      img: baseUrl + 'images/grid-1.jpg',  
      alt: 'Fashion portrait in natural light', 
      className: 'item-1' 
    },
    { 
      id: 2, 
      img: baseUrl + 'images/grid-2.jpg',  
      alt: 'Urban street photography', 
      className: 'item-2' 
    },
    { 
      id: 3, 
      img: baseUrl + 'images/grid-3.jpg',  
      alt: 'Elegant black and white portrait', 
      className: 'item-3' 
    },
    { 
      id: 4, 
      img: baseUrl + 'images/grid-4.jpg',  
      alt: 'Sunset silhouette photography', 
      className: 'item-4' 
    },
    { 
      id: 5, 
      img: baseUrl + 'images/grid-5.jpg',  
      alt: 'Editorial fashion shoot', 
      className: 'item-5' 
    },
  ]

  return (
    <section className="intro-grid" id="work">
      <div className="container">
        <div className="intro-header">
          <h2 className="intro-title">
            <span className="title-bold">Visual Stories</span>
            <span className="title-italic">That Speak</span>
          </h2>
          <p className="intro-description">
            Every photograph tells a story. Through careful composition, natural light, and authentic moments,
            I create images that resonate with emotion and beauty. My work spans fashion editorials, intimate portraits,
            and captivating lifestyle scenes.
          </p>
        </div>

        <div className="masonry-grid">
          {gridItems.map((item) => (
            <div key={item.id} className={`grid-item ${item.className}`}>
              <img src={item.img} alt={item.alt} />
            </div>
          ))}
        </div>

        <div className="intro-accent">Selected Works - 2024</div>
      </div>
    </section>
  )
}

export default IntroGrid