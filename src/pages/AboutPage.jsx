import React, { useEffect } from 'react'
import { ASSETS, AWARDS, MISSION_PARAGRAPHS, TEAM } from '../data/siteData'
import { IconQuote } from '../components/Icons'
import { Badge, BrandMarquee, CreatorAvatarStack, FadeUp, GetStartedCTA } from '../components/MotionPrimitives'

export function AboutPage() {
  useEffect(() => {
    document.title = 'About - Viral'
  }, [])

  return (
    <main className="page-main">
      {/* Hero */}
      <section className="section-container" style={{ paddingTop: 150, gap: 28 }}>
        <FadeUp className="section-header-center" style={{ gap: 24 }}>
          <Badge>About us</Badge>
          <h1 className="text-hero">
            We build brands people <span className="serif-italic">actually</span> follow
          </h1>
          <p className="text-lead-sm" style={{ color: 'var(--ink-muted)', maxWidth: 560 }}>
            A focused team of strategists, creators, and paid media specialists turning attention into sustainable growth.
          </p>
          <CreatorAvatarStack />
        </FadeUp>
      </section>

      {/* Team Grid */}
      <section className="section-container" style={{ paddingTop: 24 }}>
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
      </section>

      {/* Our Mission */}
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

      {/* Testimonial */}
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

      {/* Recognition / Awards Table */}
      <section className="section-container">
        <FadeUp className="section-header-center">
          <Badge>Recognition</Badge>
          <h2 className="text-h2-xl">
            Awards that reflect our <span className="serif-italic">commitment</span>
          </h2>
        </FadeUp>

        <FadeUp className="awards-table">
          <div className="awards-row awards-row-head">
            <span>Award</span>
            <span>Description</span>
            <span style={{ textAlign: 'right' }}>Year</span>
          </div>
          {AWARDS.map((item) => (
            <div key={item.award} className="awards-row">
              <h3 className="text-body" style={{ fontSize: 18, color: 'var(--ink)' }}>
                {item.award}
              </h3>
              <p className="text-body" style={{ color: 'var(--ink-muted)' }}>
                {item.description}
              </p>
              <span className="text-body" style={{ color: 'var(--ink-muted)', textAlign: 'right' }}>
                {item.year}
              </span>
            </div>
          ))}
        </FadeUp>
      </section>

      <BrandMarquee />
      <GetStartedCTA />
    </main>
  )
}
