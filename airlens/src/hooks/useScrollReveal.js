// ========================================
// useScrollReveal.js - Custom React Hook
// ========================================
// A "hook" is a special React function that lets us reuse logic.
// This hook watches for elements scrolling into view and adds
// the 'active' class so they fade in with CSS animations.
//
// We use the 'react-intersection-observer' library because it
// makes this MUCH easier than writing our own IntersectionObserver.
// Think of it as a helper that says "hey, this element is now visible!"

import { useEffect } from 'react'

// ========================================
// The useScrollReveal Hook
// ========================================
// This is a CUSTOM hook we created. Custom hooks start with "use".
// It takes a CSS selector string (like '.section-header, .grid-item')
// and automatically adds the 'active' class when those elements
// scroll into the viewport (the visible part of the screen).
//
// How it works:
// 1. When the component mounts (first appears), we find all matching elements
// 2. We create an IntersectionObserver that watches each element
// 3. When an element enters the viewport, we add 'active' class
// 4. Once animated, we stop watching that element (unobserve)

export function useScrollReveal(selector) {
  // useEffect runs AFTER the component renders on screen
  // The empty dependency array [] means it only runs ONCE when mounted
  useEffect(() => {
    // Find all elements that match our selector
    const elements = document.querySelectorAll(selector)

    // Create an IntersectionObserver - this is a browser API
    // that watches elements and tells us when they enter/leave the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        // entries is an array of all observed elements
        entries.forEach((entry) => {
          // isIntersecting means "is this element visible on screen?"
          if (entry.isIntersecting) {
            // Add the 'active' class which triggers the CSS animation
            entry.target.classList.add('active')
            // Stop watching this element - we only animate once
            observer.unobserve(entry.target)
          }
        })
      },
      {
        // threshold: 0.1 means trigger when 10% of the element is visible
        threshold: 0.1,
        // rootMargin: start watching 50px BEFORE element enters viewport
        rootMargin: '0px 0px -50px 0px'
      }
    )

    // Start watching each element
    elements.forEach((el) => {
      el.classList.add('reveal')  // Add initial hidden state
      observer.observe(el)         // Start observing
    })

    // Cleanup function - runs when component unmounts (is removed)
    // This prevents memory leaks by disconnecting the observer
    return () => {
      observer.disconnect()
    }
  }, [selector])  // Re-run if selector changes (rarely happens)
}
