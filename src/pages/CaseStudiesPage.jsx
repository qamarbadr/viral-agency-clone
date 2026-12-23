import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CASE_STUDIES } from '../data/siteData'
import { Badge, CreatorAvatarStack, FadeUp, GetStartedCTA } from '../components/MotionPrimitives'

export function CaseStudiesPage() {
  useEffect(() => {
    document.title = 'Case Studies - Viral'
  }, [])

  return (
    <main className="page-main">
      <section className="section-container" style={{ paddingTop: 150, gap: 48 }}>
        <FadeUp className="section-header-center" style={{ gap: 20 }}>
          <Badge>Case studies</Badge>
          <h1 className="text-hero">
            Our best <span className="serif-italic">work</span>
          </h1>
          <CreatorAvatarStack />
        </FadeUp>

        <div className="cards-2col-grid">
          {CASE_STUDIES.map((cs, idx) => (
            <FadeUp key={cs.slug} delay={idx * 0.08}>
              <Link to={`/case-studies/${cs.slug}`} className="cs-grid-card">
                <div className="cs-grid-media">
                  <video src={cs.video} autoPlay muted loop playsInline />
                  <div className="case-study-overlay" />
                  <img src={cs.logo} alt={cs.name} className="case-study-logo" />
                  <div className="progressive-blur-bottom" />
                </div>
                <div className="cs-grid-meta">
                  <span className="text-h3" style={{ fontSize: 24 }}>
                    {cs.name}
                  </span>
                  <Badge>{cs.category}</Badge>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>

      <GetStartedCTA />
    </main>
  )
}
