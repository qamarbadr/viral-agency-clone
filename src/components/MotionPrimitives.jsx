import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ASSETS, FAQS, HERO_STORIES } from '../data/siteData'
import {
  IconChevronRight,
  IconPause,
  IconPlay,
  IconPlus,
  IconQuestion,
  LogoAmsterdam,
  LogoMilano,
  LogoTheo,
  LogoVenice,
} from './Icons'

export const EASE_FRAMER = [0.44, 0, 0.56, 1]

export function FadeUp({ children, delay = 0, className = '', style = {}, y = 20 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Badge({ children }) {
  return <span className="pill-badge">{children}</span>
}

export function AnimatedCounter({ target, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let rafId
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(eased * target))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

export function StoryCard() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const videoRef = useRef(null)
  const current = HERO_STORIES[activeIndex]

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_STORIES.length)
    setProgress(0)
  }

  useEffect(() => {
    if (videoRef.current) {
      if (paused) {
        videoRef.current.pause()
      } else {
        videoRef.current.play().catch(() => {})
      }
    }
  }, [paused, activeIndex])

  useEffect(() => {
    if (paused) return
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % HERO_STORIES.length)
          return 0
        }
        return prev + 1.25
      })
    }, 100)
    return () => clearInterval(interval)
  }, [paused, activeIndex])

  return (
    <motion.div
      className="story-card-shell"
      initial={{ opacity: 0, y: 28, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.3, ease: EASE_FRAMER } }}
      onClick={goNext}
    >
      <div className="story-card-viewport">
        <video
          ref={videoRef}
          key={current.video}
          src={current.video}
          poster={current.poster}
          className="story-card-video"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="story-card-top-gradient" />

        <div className="story-card-top-ui" onClick={(e) => e.stopPropagation()}>
          <div className="story-progress-row">
            {HERO_STORIES.map((story, idx) => {
              const width = idx < activeIndex ? '100%' : idx === activeIndex ? `${progress}%` : '0%'
              return (
                <div key={story.id} className="story-progress-track">
                  <div className="story-progress-fill" style={{ width }} />
                </div>
              )
            })}
          </div>
          <div className="story-header-row">
            <div className="story-author">
              <img src={current.avatar} alt={current.username} className="story-avatar" />
              <span className="story-username">{current.username}</span>
              <span className="story-time">{current.time}</span>
            </div>
            <button
              type="button"
              className="story-pause-btn"
              aria-label={paused ? 'Play story' : 'Pause story'}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? <IconPlay /> : <IconPause />}
            </button>
          </div>
        </div>

        <button
          type="button"
          className="story-next-hint"
          aria-label="Next story"
          onClick={(e) => {
            e.stopPropagation()
            goNext()
          }}
        >
          <IconChevronRight size={34} color="#fff" />
        </button>

        <div className="progressive-blur-bottom" />
      </div>

      {/* Overlapping Viral asterisk badge matching live site */}
      <div
        className="viral-icon-box viral-icon-box-lg"
        style={{
          position: 'absolute',
          bottom: -22,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.16), rgba(255, 255, 255, 0.15) 0px 0px 0px 1px',
        }}
        aria-hidden="true"
      >
        <img src={ASSETS.viralIcon} alt="Viral mark" />
      </div>
    </motion.div>
  )
}

export function BrandMarquee() {
  const logos = [
    { key: 'milano', el: <LogoMilano /> },
    { key: 'venice', el: <LogoVenice /> },
    { key: 'theo', el: <LogoTheo /> },
    { key: 'amsterdam', el: <LogoAmsterdam /> },
  ]
  const repeated = [...logos, ...logos, ...logos, ...logos]

  return (
    <section className="brand-marquee-section" aria-label="Partner brands">
      <div className="brand-marquee-inner">
        <p className="brand-marquee-label">Brands we’ve helped grow on social.</p>
        <div className="brand-marquee-mask">
          <div className="brand-marquee-track">
            {repeated.map((logo, idx) => (
              <div key={`${logo.key}-${idx}`} className="brand-logo-item">
                {logo.el}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CreatorAvatarStack() {
  return (
    <div className="avatar-stack-row">
      <div className="avatar-stack">
        {ASSETS.creatorStack.map((src, i) => (
          <img key={src} src={src} alt={`Creator ${i + 1}`} />
        ))}
      </div>
      <span className="text-small" style={{ color: 'var(--ink)' }}>
        Grown over 176+ creators
      </span>
    </div>
  )
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-container">
      <FadeUp className="faq-card-wrap">
        <div className="viral-icon-box viral-icon-box-lg faq-floating-icon" aria-hidden="true">
          <IconQuestion size={22} color="#fff" />
        </div>
        <div className="faq-card">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <Badge>Questions</Badge>
            <h2 className="text-h2-sm">
              Frequently Asked <span className="serif-italic">Questions</span>
            </h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span
                      className="faq-toggle-box"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                      aria-hidden="true"
                    >
                      <IconPlus size={16} color="#fff" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE_FRAMER }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-answer-inner">{item.answer}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

export function GetStartedCTA() {
  return (
    <section className="section-container">
      <div className="cta-split-grid">
        <FadeUp className="cta-left-card">
          <Badge>Get started</Badge>
          <h2 className="text-h2-md">
            Your viral journey starts <span className="serif-italic">right here.</span>
          </h2>
          <p className="text-list" style={{ color: 'var(--ink-muted)', maxWidth: 420 }}>
            Book a free 30 min strategy call and we&apos;ll show you how to turn followers into customers.
          </p>
          <Link to="/book-a-call" className="btn-primary" style={{ marginTop: 8 }}>
            Book a call
          </Link>
        </FadeUp>

        <FadeUp delay={0.1} className="cta-right-card">
          <video
            src={ASSETS.serviceManagementVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        </FadeUp>
      </div>
    </section>
  )
}
