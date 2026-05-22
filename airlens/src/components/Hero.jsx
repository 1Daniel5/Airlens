// Hero.jsx - Hero Section Component

import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import "./Hero.css"

function Hero() {
  const baseUrl = import.meta.env.BASE_URL
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' }
    }
  }

  return (
    <section className="hero" id="hero">
      <motion.div className="hero-bg-text" style={{ y }}>
        CAPTURE
      </motion.div>

      <div className="hero-content">
        <motion.div
          className="hero-image-container"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <img
            src={baseUrl + 'images/hero-photographer.png'}
            alt="Professional photographer with camera"
            className="hero-image"
          />
        </motion.div>

        <motion.div
          className="hero-text"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <p className="hero-tagline">Moments frozen in time</p>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero