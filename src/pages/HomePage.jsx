import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  ASSETS,
  COMPARISON_OTHER,
  COMPARISON_VIRAL,
  HOW_WE_WORK_STEPS,
  MISSION_PARAGRAPHS,
  SERVICES,
  TEAM,
} from '../data/siteData'
import {
  IconCheckCircle,
  IconFacebook,
  IconFilterSquare,
  IconInstagram,
  IconPhone,
  IconPinterest,
  IconQuote,
  IconThreads,
  IconTikTok,
  IconTwitterX,
  IconXCircle,
  IconXDiamond,
} from '../components/Icons'
import {
  AnimatedCounter,
  Badge,
  BrandMarquee,
  FadeUp,
  FaqAccordion,
  GetStartedCTA,
  StoryCard,
} from '../components/MotionPrimitives'

const SOCIAL_ICONS = [
  { key: 'facebook', Component: IconFacebook },
  { key: 'tiktok', Component: IconTikTok },
  { key: 'instagram', Component: IconInstagram },
  { key: 'x', Component: IconTwitterX },
  { key: 'pinterest', Component: IconPinterest },
  { key: 'threads', Component: IconThreads },
]

function StepIcon({ name }) {
  if (name === 'diamond') return <IconXDiamond color="#000" />
  if (name === 'phone') return <IconPhone color="#000" />
  return <IconFilterSquare color="#000" />
}

function DashedCurve() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <svg
      ref={ref}
      className="steps-curve-svg"
      role="presentation"
      viewBox="0 0 703 90"
      fill="none"
    >
      <motion.path
        d="M 0 29.775 C 15.958 29.775 81.894 56.622 156.611 59 C 231.329 61.378 314.828 39.287 351.25 29.899 C 533.712 -37.301 703 29.775 703 29.775"
        fill="transparent"
        stroke="rgba(0, 0, 0, 0.08)"
        strokeWidth="4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeMiterlimit="4"
        transform="translate(0 15)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export function HomePage() {
  useEffect(() => {
    document.title = 'Viral - Social Media Agency Website Template for Framer'
  }, [])

  return (
    <main className="page-main">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-left">
          <motion.div
            className="social-strip"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Supported social platforms"
          >
            <div className="social-strip-inner">
              {[...SOCIAL_ICONS, ...SOCIAL_ICONS].map(({ key, Component }, idx) => (
                <span key={`${key}-${idx}`} className="social-strip-icon">
                  <Component color="#000" />
                </span>
              ))}
            </div>
          </motion.div>

          <motion.h1
            className="text-hero"
            style={{ maxWidth: 757 }}
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            Short form done <span className="serif-italic">right</span>
          </motion.h1>

          <motion.p
            className="text-lead-sm hero-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            We combine content, management, and paid media to help brands grow and convert on the social platforms that matter most to you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/book-a-call" className="btn-primary hero-cta-btn">
              Get in touch
            </Link>
          </motion.div>
        </div>

        <StoryCard />
      </section>

      {/* 2. BRAND MARQUEE #1 */}
      <BrandMarquee />

      {/* 3. SERVICES */}
      <section className="section-container">
        <FadeUp className="section-header-center">
          <Badge>Services</Badge>
          <h2 className="text-h2-xl">
            How we can help you <span className="serif-italic">grooow</span>
          </h2>
        </FadeUp>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <FadeUp key={service.title} delay={idx * 0.08} className="service-card">
              <div className="service-card-video-wrap">
                <video
                  src={service.video}
                  className="service-card-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </div>
              <div className="service-card-copy">
                <h3 className="text-h3">{service.title}</h3>
                <p className="text-body" style={{ color: 'var(--ink-muted)' }}>
                  {service.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* 4. OUR MISSION */}
      <section className="section-container">
        <FadeUp className="mission-card-wrap">
          <div className="viral-icon-box viral-icon-box-lg mission-floating-badge">
            <img src={ASSETS.viralIcon} alt="Viral mark" />
          </div>
          <div className="mission-card">
            <Badge>Our mission</Badge>
            <h2 className="text-h2-mission">
              Turning content chaos into <span className="serif-italic">consistent growth</span>
            </h2>
            <div className="mission-paragraphs">
              {MISSION_PARAGRAPHS.map((paragraph, i) => (
                <p key={i} className="text-list">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="viral-wordmark" style={{ marginTop: 8 }}>
              <span className="viral-icon-box">
                <img src={ASSETS.viralIcon} alt="Viral icon" />
              </span>
              <span>viral</span>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 5. CLIENT RESULTS — GLOWHAUS */}
      <section className="section-container">
        <div className="case-study-row">
          <FadeUp className="case-study-copy">
            <Badge>Client results</Badge>
            <h2 className="text-h2-lg">
              Scaling a beauty brand with <span className="serif-italic">reels</span>
            </h2>
            <p className="text-list" style={{ color: 'var(--ink-muted)' }}>
              Beauty brand Glowhaus came to us with great products but low engagement. We developed a UGC-driven content strategy focused on short-form video, optimized for Reels.
            </p>
            <div className="case-study-stats">
              <div className="stat-block">
                <div className="stat-number">
                  <AnimatedCounter target={128} suffix="K" />
                </div>
                <h3 className="text-h3" style={{ fontSize: 20, lineHeight: '130%' }}>
                  Reel Views
                </h3>
                <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
                  In the first 30 days
                </p>
              </div>
              <div className="stat-block">
                <div className="stat-number">
                  <AnimatedCounter target={245} suffix="%" />
                </div>
                <h3 className="text-h3" style={{ fontSize: 20, lineHeight: '130%' }}>
                  Engagement
                </h3>
                <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
                  Compared to previous month
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="case-study-media">
            <Link to="/case-studies/glowhaus" className="case-study-media-link" aria-label="View Glowhaus case study">
              <video src={ASSETS.glowhausVideo} autoPlay muted loop playsInline />
              <div className="case-study-overlay" />
              <img src={ASSETS.glowhausLogo} alt="Glowhaus" className="case-study-logo" />
              <div className="progressive-blur-bottom" />
            </Link>
          </FadeUp>
        </div>

        {/* 6. CLIENT RESULTS — THEO */}
        <div className="case-study-row" style={{ marginTop: 48 }}>
          <FadeUp delay={0.1} className="case-study-media">
            <Link to="/case-studies/theo" className="case-study-media-link" aria-label="View Theo case study">
              <video src={ASSETS.theoVideo} autoPlay muted loop playsInline />
              <div className="case-study-overlay" />
              <img src={ASSETS.theoLogo} alt="Theo" className="case-study-logo" />
              <div className="progressive-blur-bottom" />
            </Link>
          </FadeUp>

          <FadeUp className="case-study-copy">
            <Badge>Client results</Badge>
            <h2 className="text-h2-lg">
              Growing a clothing brand with <span className="serif-italic">video</span>
            </h2>
            <p className="text-list" style={{ color: 'var(--ink-muted)' }}>
              Theo came to us ahead of a new collection launch, looking to grow their reach and build anticipation. We combined UGC with light influencer seeding and short-form video.
            </p>
            <div className="case-study-stats">
              <div className="stat-block">
                <div className="stat-number">
                  <AnimatedCounter target={18} suffix="K" />
                </div>
                <h3 className="text-h3" style={{ fontSize: 20, lineHeight: '130%' }}>
                  Followers
                </h3>
                <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
                  In six weeks
                </p>
              </div>
              <div className="stat-block">
                <div className="stat-number">
                  <AnimatedCounter target={156} suffix="%" />
                </div>
                <h3 className="text-h3" style={{ fontSize: 20, lineHeight: '130%' }}>
                  Engagement
                </h3>
                <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
                  Compared to previous month
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 7. HOW WE WORK */}
      <section className="section-container">
        <FadeUp className="section-header-center">
          <Badge>How we work</Badge>
          <h2 className="text-h2-xl">
            We like to keep things nice and <span className="serif-italic">simple</span>
          </h2>
        </FadeUp>

        <div className="steps-wrapper">
          <DashedCurve />
          {HOW_WE_WORK_STEPS.map((step, idx) => (
            <FadeUp key={step.title} delay={idx * 0.12} className="step-card">
              <div className="step-icon-tile">
                <StepIcon name={step.icon} />
              </div>
              <h3 className="text-h3">{step.title}</h3>
              <p className="text-body" style={{ color: 'var(--ink-muted)', maxWidth: 300 }}>
                {step.description}
              </p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIAL */}
      <section className="section-container">
        <div className="testimonial-row">
          <FadeUp className="testimonial-left">
            <div className="quote-icon-box" aria-hidden="true">
              <IconQuote color="#fff" />
            </div>
            <p className="text-quote">
              They took social media off our plate completely and our audience has never been more engaged.
            </p>
            <div className="testimonial-author">
              <img src={ASSETS.elenaAvatar} alt="Elena Chen" className="testimonial-avatar" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span className="text-body" style={{ color: 'var(--ink)' }}>
                  Elena Chen
                </span>
                <span className="text-small" style={{ color: 'var(--ink-muted)' }}>
                  Bloom Skincare
                </span>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="case-study-media">
            <div className="case-study-media-link">
              <video src={ASSETS.bloomVideo} autoPlay muted loop playsInline />
              <div className="case-study-overlay" />
              <span className="wordmark-bloom" style={{ position: 'relative', zIndex: 2 }}>
                Bloom
              </span>
              <div className="progressive-blur-bottom" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 9. THE DIFFERENCE (COMPARISON) */}
      <section className="section-container">
        <FadeUp className="section-header-center">
          <Badge>The difference</Badge>
          <h2 className="text-h2-xl">
            Why choose Viral over <span className="serif-italic">everyone else?</span>
          </h2>
        </FadeUp>

        <div className="comparison-grid">
          <FadeUp className="comparison-col">
            <h3 className="text-h3-lg" style={{ color: 'var(--ink-faint)' }}>
              Other Agencies
            </h3>
            <ul className="comparison-card">
              {COMPARISON_OTHER.map((item) => (
                <li key={item} className="comparison-item text-list" style={{ color: 'var(--ink-muted)' }}>
                  <span className="comparison-icon">
                    <IconXCircle color="rgba(0, 0, 0, 0.48)" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

          <FadeUp delay={0.1} className="comparison-col">
            <div className="viral-wordmark" style={{ fontSize: 32 }}>
              <span className="viral-icon-box">
                <img src={ASSETS.viralIcon} alt="Viral icon" />
              </span>
              <span>viral</span>
            </div>
            <ul className="comparison-card">
              {COMPARISON_VIRAL.map((item) => (
                <li key={item} className="comparison-item text-list" style={{ color: 'var(--ink)' }}>
                  <span className="comparison-icon">
                    <IconCheckCircle color="rgb(0, 0, 0)" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* 10. BRAND MARQUEE #2 */}
      <BrandMarquee />

      {/* 11. OUR TEAM */}
      <section className="section-container">
        <FadeUp className="section-header-center">
          <Badge>Our team</Badge>
          <h2 className="text-h2-xl">
            Meet the team behind your <span className="serif-italic">success.</span>
          </h2>
        </FadeUp>

        <div className="team-grid">
          {TEAM.map((member, idx) => (
            <FadeUp key={member.name} delay={idx * 0.08} className="team-card">
              <img src={member.image} alt={member.name} />
              <div className="team-blur-bottom" />
              <div className="team-card-info">
                <span className="text-lead-sm" style={{ color: '#fff', fontSize: 22 }}>
                  {member.name}
                </span>
                <span className="text-small" style={{ color: 'rgba(255, 255, 255, 0.78)' }}>
                  {member.role}
                </span>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="hiring-banner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 340 }}>
            <span className="text-body" style={{ color: 'var(--ink)' }}>
              Want to be part of the team?
            </span>
            <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
              We&apos;re always looking for talented strategists and growth experts to join our mission of helping brands go viral.
            </p>
          </div>
          <a href="mailto:hello@viral.co" className="btn-primary btn-nav">
            Apply now
          </a>
        </FadeUp>
      </section>

      {/* 12. FAQ ACCORDION */}
      <FaqAccordion />

      {/* 13. GET STARTED CTA */}
      <GetStartedCTA />
    </main>
  )
}
