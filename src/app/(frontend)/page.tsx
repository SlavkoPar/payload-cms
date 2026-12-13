import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'

// Render on each request so edits made in the admin panel show up immediately.
export const dynamic = 'force-dynamic'

const pad = (n: number) => String(n).padStart(2, '0')

export default async function HomePage() {
  const payload = await getPayload({ config })

  const [settings, { docs: services }] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }),
    payload.find({ collection: 'services', sort: 'order', limit: 100 }),
  ])

  const partner = settings.partner
  const partnerNumber = services.length + 1

  return (
    <>
      <header className="masthead">
        <a className="brand" href="#top">
          {settings.brandName}
        </a>
        <nav aria-label="Sections">
          {services.map((service) => (
            <a href={`#${service.slug}`} key={service.id}>
              {service.title}
            </a>
          ))}
          {partner?.heading && <a href="#partner">{partner.heading}</a>}
          <Link href="/plants">Plants</Link>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          {settings.brandDescriptor && <p className="eyebrow">{settings.brandDescriptor}</p>}
          <h1>{settings.tagline}</h1>
        </section>

        {services.map((service, index) => (
          <section className="service" id={service.slug ?? undefined} key={service.id}>
            <div className="service-head">
              <span className="number">{pad(index + 1)}</span>
              <h2>{service.title}</h2>
              <p className="intro">{service.intro}</p>
              {service.details && <p>{service.details}</p>}
            </div>
            {service.items && service.items.length > 0 && (
              <div className="service-list">
                <h3>Our services include</h3>
                <ul>
                  {service.items.map((item) => (
                    <li key={item.id}>{item.label}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}

        {partner?.heading && (
          <section className="partner" id="partner">
            <span className="number">{pad(partnerNumber)}</span>
            <h2>{partner.heading}</h2>
            {partner.lead && <p className="lead">{partner.lead}</p>}
            <div className="partner-body">
              {partner.paragraphs?.map((paragraph) => <p key={paragraph.id}>{paragraph.text}</p>)}
            </div>
            {partner.closing && <p className="closing">{partner.closing}</p>}
          </section>
        )}
      </main>

      <footer className="footer">
        <span>
          {settings.brandName}
          {settings.brandDescriptor && ` – ${settings.brandDescriptor}`}
        </span>
        <a href="/admin">Admin</a>
      </footer>
    </>
  )
}
