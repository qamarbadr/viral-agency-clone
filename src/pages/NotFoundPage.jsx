import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Badge, FadeUp } from '../components/MotionPrimitives'

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found - Viral'
  }, [])

  return (
    <main className="page-main">
      <section
        className="section-container"
        style={{ paddingTop: 180, paddingBottom: 140, textAlign: 'center', gap: 24 }}
      >
        <FadeUp className="section-header-center" style={{ gap: 20 }}>
          <Badge>404</Badge>
          <h1 className="text-hero">404</h1>
          <p className="text-lead" style={{ color: 'var(--ink-muted)' }}>
            Whoops, that page doesn&apos;t exist
          </p>
          <Link to="/" className="btn-primary" style={{ marginTop: 8 }}>
            Go home
          </Link>
        </FadeUp>
      </section>
    </main>
  )
}
