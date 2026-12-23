import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CASE_STUDIES } from '../data/siteData'
import { IconArrowLeft, IconChevronRight, IconFacebook, IconInstagram, IconTikTok, IconTwitterX } from '../components/Icons'
import { AnimatedCounter, FadeUp, GetStartedCTA } from '../components/MotionPrimitives'
import { NotFoundPage } from './NotFoundPage'

function PlatformIcon({ name }) {
  if (name === 'instagram') return <IconInstagram color="#000" />
  if (name === 'facebook') return <IconFacebook color="#000" />
  if (name === 'tiktok') return <IconTikTok color="#000" />
  return <IconTwitterX color="#000" />
}

export function CaseStudyDetailPage() {
  const { slug } = useParams()
  const idx = CASE_STUDIES.findIndex((item) => item.slug === slug)
  const cs = CASE_STUDIES[idx]

  useEffect(() => {
    if (cs) document.title = `${cs.name} - Viral`
  }, [cs])

  if (!cs) return <NotFoundPage />

  const nextCs = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length]

  return (
    <main className="page-main">
      <section className="section-container" style={{ paddingTop: 120, gap: 40 }}>
        {/* Full-width Hero Media */}
        <FadeUp className="cs-detail-hero">
          <video src={cs.video} autoPlay muted loop playsInline />
          <div className="cs-detail-hero-overlay" />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <Link
              to="/case-studies"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(10px)',
                color: '#fff',
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              <IconArrowLeft size={16} color="#fff" />
              <span>Back</span>
            </Link>

            <Link
              to={`/case-studies/${nextCs.slug}`}
              aria-label={`Next case study: ${nextCs.name}`}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(10px)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <IconChevronRight size={24} color="#fff" />
            </Link>
          </div>

          <div style={{ position: 'relative', zIndex: 2, maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h1 className="text-h2-xl" style={{ color: '#fff' }}>
              {cs.name}
            </h1>
            <p className="text-lead-sm" style={{ color: 'rgba(247, 242, 234, 0.92)' }}>
              {cs.subtitle}
            </p>
          </div>
        </FadeUp>

        {/* Meta Bar */}
        <FadeUp className="cs-meta-bar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="text-small" style={{ color: 'var(--ink-muted)' }}>Category</span>
            <span className="text-list" style={{ color: 'var(--ink)' }}>{cs.category}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="text-small" style={{ color: 'var(--ink-muted)' }}>Platforms</span>
            <div style={{ display: 'flex', gap: 10 }}>
              {cs.platforms.map((p) => (
                <span key={p} style={{ width: 18, height: 18, display: 'inline-flex' }}>
                  <PlatformIcon name={p} />
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="text-small" style={{ color: 'var(--ink-muted)' }}>Year</span>
            <span className="text-list" style={{ color: 'var(--ink)' }}>{cs.year}</span>
          </div>
        </FadeUp>

        {/* The Challenge */}
        <FadeUp className="cs-story-row">
          <p className="text-body" style={{ color: 'var(--ink-muted)' }}>The Challenge</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 className="text-h3-lg">{cs.challengeLead}</h3>
            <p className="text-list" style={{ color: 'var(--ink-muted)' }}>{cs.challengeBody}</p>
          </div>
        </FadeUp>

        {/* Our Strategy */}
        <FadeUp className="cs-story-row">
          <p className="text-body" style={{ color: 'var(--ink-muted)' }}>Our Strategy</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 className="text-h3-lg">{cs.strategyLead}</h3>
            <p className="text-list" style={{ color: 'var(--ink-muted)' }}>{cs.strategyBody}</p>
          </div>
        </FadeUp>

        {/* The Results */}
        <FadeUp className="cs-story-row" style={{ borderBottom: 'none' }}>
          <p className="text-body" style={{ color: 'var(--ink-muted)' }}>The Results</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 32,
            }}
          >
            {cs.results.map((r) => (
              <div key={r.label} className="stat-block">
                <div className="stat-number" style={{ fontSize: 56 }}>
                  <AnimatedCounter target={r.value} suffix={r.suffix} />
                </div>
                <h3 className="text-h3" style={{ fontSize: 24 }}>{r.label}</h3>
                <p className="text-small" style={{ color: 'var(--ink-muted)' }}>{r.sublabel}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      <GetStartedCTA />
    </main>
  )
}
