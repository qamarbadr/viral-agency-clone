import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BLOG_POSTS } from '../data/siteData'
import { IconArrowLeft, IconInstagram, IconTwitterX } from '../components/Icons'
import { Badge, FadeUp, GetStartedCTA } from '../components/MotionPrimitives'
import { NotFoundPage } from './NotFoundPage'

export function BlogDetailPage() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  useEffect(() => {
    if (post) document.title = `${post.title} - Viral`
  }, [post])

  if (!post) return <NotFoundPage />

  return (
    <main className="page-main">
      <section className="section-container" style={{ paddingTop: 140, gap: 36 }}>
        <FadeUp style={{ maxWidth: 820, width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Link
            to="/blog"
            className="nav-link"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, width: 'fit-content' }}
          >
            <IconArrowLeft size={16} />
            <span>Back to blog</span>
          </Link>

          <Badge>{post.date}</Badge>

          <h1 className="text-h2-lg">{post.title}</h1>

          <p className="text-lead-sm" style={{ color: 'var(--ink-muted)', maxWidth: 640 }}>
            {post.subtitle}
          </p>
        </FadeUp>

        <FadeUp
          style={{
            width: '100%',
            maxWidth: 960,
            borderRadius: 24,
            overflow: 'hidden',
            border: '8px solid var(--white)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.06)',
          }}
        >
          <img src={post.image} alt={post.title} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        </FadeUp>

        <FadeUp className="article-body">
          {post.sections.map((block, idx) => {
            if (block.type === 'h2') return <h2 key={idx}>{block.text}</h2>
            if (block.type === 'h3') return <h3 key={idx}>{block.text}</h3>
            return <p key={idx}>{block.text}</p>
          })}

          <div
            style={{
              marginTop: 32,
              padding: 28,
              borderRadius: 20,
              backgroundColor: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 440 }}>
              <span className="text-body" style={{ color: 'var(--ink)', fontSize: 18 }}>
                Keep up with what matters.
              </span>
              <p className="text-small" style={{ color: 'var(--ink-muted)' }}>
                Simple, useful ideas on content, clarity, and growth shared weekly on X and Instagram.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href="https://x.com/hxmzaehsan"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-circle"
                aria-label="Follow on X"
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
                aria-label="Follow on Instagram"
              >
                <span style={{ width: 15, height: 15, display: 'inline-flex' }}>
                  <IconInstagram color="#fff" />
                </span>
              </a>
            </div>
          </div>
        </FadeUp>
      </section>

      <GetStartedCTA />
    </main>
  )
}
