// ========================================
// Footer.jsx - Footer Section
// ========================================
// The footer contains contact info, navigation links,
// social media links, and copyright info.
//
// We use react-icons for social media icons.


import { FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        {/* Large logo text */}
        <div className="footer-logo">
          <h2 className="footer-logo-text">AIRLENS</h2>
        </div>

        {/* Footer content grid */}
        <div className="footer-content">
          {/* Column 1: Contact info */}
          <div className="footer-column">
            <h4 className="footer-label">Get in Touch</h4>
            <a href="mailto:hello@airlens.studio" className="footer-email">hello@airlens.studio</a>
            <p className="footer-location">Los Angeles, California<br />Available Worldwide</p>
          </div>

          {/* Column 2: Navigation links */}
          <div className="footer-column">
            <h4 className="footer-label">Navigation</h4>
            <ul className="footer-nav">
              <li><a href="#work">Portfolio</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Social links */}
          <div className="footer-column">
            <h4 className="footer-label">Follow Along</h4>
            <div className="social-links">
              <a href="" className="social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="" className="social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="" className="social-link" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="mailto:hello@airlens.studio" className="social-link" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
            <p className="footer-tagline">Capturing moments that last forever<br />One frame at a time</p>
          </div>
        </div>

        {/* Bottom bar with copyright */}
        <div className="footer-bottom">
          <p className="copyright">© 2024 Airlens Photography. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
