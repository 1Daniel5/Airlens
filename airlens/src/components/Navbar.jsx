// ========================================
// Navbar.jsx - Navigation Bar Component
// ========================================
// This component creates the top navigation bar.
// It has two main jobs:
// 1. Show navigation links (Work, Services, About, Contact)
// 2. Change appearance when user scrolls down
//
// We use the 'useState' hook to track whether:
// - The mobile menu is open/closed
// - The user has scrolled past 100px (to add background blur)

import React, { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  // ========================================
  // State Variables
  // ========================================
  // useState creates a variable AND a function to update it.
  // [variable, setVariable] = useState(initialValue)
  //
  // isScrolled: tracks if user has scrolled down (adds background)
  // isMobileMenuOpen: tracks if hamburger menu is open on mobile

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // ========================================
  // Scroll Effect
  // ========================================
  // useEffect runs side effects (like event listeners).
  // Here we listen for scroll events to know when to change navbar style.
  // The empty dependency array [] means this only runs once when mounted.

  useEffect(() => {
    // Function that runs every time user scrolls
    const handleScroll = () => {
      // window.scrollY tells us how many pixels user has scrolled down
      // If scrolled more than 100px, set isScrolled to true
      if (window.scrollY > 100) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    // Add the scroll listener to the window
    window.addEventListener('scroll', handleScroll)

    // Cleanup: remove listener when component unmounts (prevents memory leaks)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])  // Empty array = run once on mount

  // ========================================
  // Toggle Mobile Menu
  // ========================================
  // This function flips the mobile menu open/closed state.
  // When open, we also prevent body scrolling so user can't scroll behind menu.

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
    // Prevent body scroll when menu is open
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : ''
  }

  // ========================================
  // Close Mobile Menu
  // ========================================
  // Called when user clicks a nav link - closes the menu

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    document.body.style.overflow = ''
  }

  // ========================================
  // Render the Navbar
  // ========================================
  // We use template literals with backticks for class names.
  // The ${} syntax inserts JavaScript values into strings.
  // If isScrolled is true, add 'scrolled' class. Same for mobile menu.

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        {/* Logo - links to top of page */}
        <a href="#" className="nav-logo">AIRLENS</a>

        {/* Navigation Links - desktop view */}
        {/* The className changes based on isMobileMenuOpen state */}
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li><a href="#work" onClick={closeMobileMenu}>Work</a></li>
          <li><a href="#services" onClick={closeMobileMenu}>Services</a></li>
          <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
          <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
        </ul>

        {/* Hamburger Menu Button - only visible on mobile */}
        <button
          className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation"
        >
          {/* Three lines that animate into an X when menu is open */}
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
