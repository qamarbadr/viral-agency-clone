import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ASSETS, NAV_LINKS } from '../data/siteData'

export function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isActive = (to) => {
    if (to === '/') return pathname === '/'
    return pathname === to || pathname.startsWith(to + '/')
  }

  return (
    <>
      <header className="navbar-wrapper">
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} aria-label="Main navigation">
          <Link to="/" className="viral-wordmark" aria-label="Qamar Home">
            <span className="viral-icon-box">
              <img src={ASSETS.viralIcon} alt="Viral icon" />
            </span>
            <span>Qamar</span>
          </Link>

          <div className="navbar-links-desktop">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/book-a-call" className="btn-primary btn-nav">
              Book a call
            </Link>
          </div>

          <button
            type="button"
            className="navbar-hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              style={{
                position: 'relative',
                width: 20,
                height: 14,
                display: 'inline-flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <motion.span
                style={{
                  position: 'absolute',
                  width: 20,
                  height: 2,
                  borderRadius: 2,
                  backgroundColor: '#000',
                  display: 'block',
                }}
                animate={menuOpen ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }}
                transition={{ duration: 0.25, ease: [0.44, 0, 0.56, 1] }}
              />
              <motion.span
                style={{
                  position: 'absolute',
                  width: 20,
                  height: 2,
                  borderRadius: 2,
                  backgroundColor: '#000',
                  display: 'block',
                }}
                animate={menuOpen ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }}
                transition={{ duration: 0.25, ease: [0.44, 0, 0.56, 1] }}
              />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.44, 0, 0.56, 1] }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-menu-link ${isActive(link.to) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/book-a-call"
              className="btn-primary"
              style={{ width: '100%', marginTop: 8 }}
            >
              Book a call
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
