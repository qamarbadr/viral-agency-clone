import React from 'react'
import { Link } from 'react-router-dom'
import { ASSETS } from '../data/siteData'
import { IconInstagram, IconTwitterX } from './Icons'

export function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="viral-wordmark" aria-label="Viral Home">
              <span className="viral-icon-box">
                <img src={ASSETS.viralIcon} alt="Viral icon" />
              </span>
              <span>viral</span>
            </Link>

            <h3 className="text-h3-lg" style={{ letterSpacing: '-0.06em', lineHeight: '110%', marginTop: 4 }}>
              Social media that drives <span className="serif-italic">real</span> results
            </h3>
            <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
              Built for creators, businesses, and brands.
            </p>

            <div className="footer-socials">
              <a
                href="https://x.com/hxmzaehsan"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-circle"
                aria-label="X / Twitter"
              >
                <span style={{ width: 15, height: 15, display: 'inline-flex' }}>
                  <IconTwitterX color="#fff" />
                </span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-circle"
                aria-label="Instagram"
              >
                <span style={{ width: 15, height: 15, display: 'inline-flex' }}>
                  <IconInstagram color="#fff" />
                </span>
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-link-col">
              <span className="footer-col-heading">Navigate</span>
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/case-studies" className="nav-link">Case Studies</Link>
              <Link to="/blog" className="nav-link">Blog</Link>
            </div>

            <div className="footer-link-col">
              <span className="footer-col-heading">Connect</span>
              <Link to="/book-a-call" className="nav-link">Book a call</Link>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="nav-link">LinkedIn</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="nav-link">Twitter</a>
            </div>

            <div className="footer-link-col">
              <span className="footer-col-heading">Legal</span>
              <Link to="/privacy-policy" className="nav-link">Privacy Policy</Link>
              <Link to="/terms-of-service" className="nav-link">Terms of Service</Link>
              <a href="mailto:hello@viral.co" className="nav-link">Contact</a>
              <Link to="/404" className="nav-link">404</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom text-small" style={{ color: 'var(--ink-muted)' }}>
          <p>
            © 2025 Viral. Created by{' '}
            <a href="https://hxmzaehsan.com" target="_blank" rel="noopener noreferrer" className="footer-credit-link">
              Hamza Ehsan
            </a>
            .
          </p>
          <a href="https://www.framer.com" target="_blank" rel="noopener noreferrer" className="footer-credit-link">
            Built in Framer
          </a>
        </div>
      </div>
    </footer>
  )
}
