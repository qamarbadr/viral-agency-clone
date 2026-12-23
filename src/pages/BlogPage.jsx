import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../data/siteData'
import { Badge, FadeUp, GetStartedCTA } from '../components/MotionPrimitives'

export function BlogPage() {
  useEffect(() => {
    document.title = 'Blog - Viral'
  }, [])

  return (
    <main className="page-main">
      <section className="section-container" style={{ paddingTop: 150, gap: 48 }}>
        <FadeUp className="section-header-center" style={{ gap: 20 }}>
          <Badge>Blog</Badge>
          <h1 className="text-hero">
            Latest <span className="serif-italic">insights</span>
          </h1>
        </FadeUp>

        <div className="cards-2col-grid">
          {BLOG_POSTS.map((post, idx) => (
            <FadeUp key={post.slug} delay={idx * 0.08}>
              <Link to={`/blog/${post.slug}`} className="blog-card">
                <div className="blog-card-img-wrap">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-card-body">
                  <Badge>{post.date}</Badge>
                  <h2 className="text-h3" style={{ fontSize: 24, lineHeight: '125%', marginTop: 4 }}>
                    {post.title}
                  </h2>
                  <p className="text-body" style={{ color: 'var(--ink-muted)' }}>
                    {post.subtitle}
                  </p>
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
