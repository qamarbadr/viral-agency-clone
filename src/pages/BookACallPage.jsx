import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowUpRight, IconCheckCircle } from '../components/Icons'
import { Badge, CreatorAvatarStack, FadeUp, FaqAccordion } from '../components/MotionPrimitives'

const SERVICE_OPTIONS = ['Content Creation', 'Social Management', 'Paid Media', 'All']
const BUDGET_OPTIONS = ['Under $2K', '$2K-$5K', '$5K-$10K', '$10K+']

export function BookACallPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('All')
  const [budget, setBudget] = useState('$2K-$5K')
  const [details, setDetails] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Book a Call - Viral'
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !details.trim()) return
    setSubmitted(true)
  }

  return (
    <main className="page-main">
      <section className="section-container" style={{ paddingTop: 150, gap: 48 }}>
        <div className="book-grid">
          <FadeUp style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
            <Badge>Book a call</Badge>
            <h1 className="text-hero" style={{ fontSize: 76 }}>
              Let&apos;s get <span className="serif-italic">started</span>
            </h1>
            <p className="text-lead-sm" style={{ color: 'var(--ink-muted)', maxWidth: 420 }}>
              Book a free 30 min strategy call and we&apos;ll show you how to turn followers into customers.
            </p>
            <CreatorAvatarStack />
          </FadeUp>

          <FadeUp
            delay={0.1}
            style={{
              backgroundColor: 'var(--bg-card)',
              borderRadius: 24,
              padding: 40,
              width: '100%',
            }}
          >
            {submitted ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: '24px 0' }}>
                <span style={{ width: 40, height: 40, display: 'inline-flex' }}>
                  <IconCheckCircle color="#000" />
                </span>
                <h2 className="text-h3-lg">Thanks, {name}!</h2>
                <p className="text-list" style={{ color: 'var(--ink-muted)' }}>
                  We&apos;ve received your inquiry for <strong>{service}</strong> ({budget}). Our team will reach out to <strong>{email}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ marginTop: 8 }}
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                    setDetails('')
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="name" className="text-small" style={{ color: 'var(--ink)' }}>
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-underline-input"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="email" className="text-small" style={{ color: 'var(--ink)' }}>
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-underline-input"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="text-small" style={{ color: 'var(--ink)' }}>
                    Services
                  </span>
                  <div className="form-pill-group">
                    {SERVICE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setService(opt)}
                        className={`form-pill-option ${service === opt ? 'selected' : ''}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="text-small" style={{ color: 'var(--ink)' }}>
                    Budget
                  </span>
                  <div className="form-pill-group">
                    {BUDGET_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBudget(opt)}
                        className={`form-pill-option ${budget === opt ? 'selected' : ''}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="details" className="text-small" style={{ color: 'var(--ink)' }}>
                    Tell us about your business... *
                  </label>
                  <textarea
                    id="details"
                    required
                    rows={3}
                    placeholder="Share your goals, platforms, and timeline..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="form-underline-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', height: 56 }}>
                  <span>Book a call</span>
                  <IconArrowUpRight size={16} color="#fff" />
                </button>

                <p className="text-small" style={{ color: 'var(--ink-muted)', textAlign: 'center' }}>
                  By submitting this form, you agree to our{' '}
                  <Link to="/terms-of-service" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy-policy" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </FadeUp>
        </div>
      </section>

      <FaqAccordion />
    </main>
  )
}
