import React, { useEffect } from 'react'
import { LEGAL_CONTENT } from '../data/siteData'
import { Badge, FadeUp } from '../components/MotionPrimitives'

export function LegalPage({ type }) {
  const doc = LEGAL_CONTENT[type]

  useEffect(() => {
    document.title = `${doc.title} - Viral`
  }, [doc.title])

  return (
    <main className="page-main">
      <section className="section-container" style={{ paddingTop: 150, gap: 36 }}>
        <FadeUp style={{ maxWidth: 720, width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Badge>Legal</Badge>
          <h1 className="text-h2-xl">{doc.title}</h1>
        </FadeUp>

        <FadeUp className="article-body">
          {doc.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </FadeUp>
      </section>
    </main>
  )
}
