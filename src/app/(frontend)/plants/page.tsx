import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import type { Plant } from '@/payload-types'

// Render on each request so edits made in the admin panel show up immediately.
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Plants – LolaCMS',
}

const categoryLabels: Record<Plant['category'], string> = {
  houseplant: 'Houseplant',
  succulent: 'Succulent',
  herb: 'Herb',
  flowering: 'Flowering',
  tree: 'Tree',
}

const lightLabels: Record<NonNullable<Plant['light']>, string> = {
  low: 'Low light',
  indirect: 'Bright, indirect',
  'full-sun': 'Full sun',
}

const wateringLabels: Record<NonNullable<Plant['watering']>, string> = {
  rarely: 'Rarely (every 2–3 weeks)',
  weekly: 'Weekly',
  moist: 'Keep moist',
}

export default async function PlantsPage() {
  const payload = await getPayload({ config })

  const [settings, { docs: plants }] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }),
    payload.find({ collection: 'plants', sort: 'name', limit: 200, depth: 1 }),
  ])

  return (
    <>
      <header className="masthead">
        <Link className="brand" href="/">
          {settings.brandName}
        </Link>
        <nav aria-label="Sections">
          <Link href="/">Services</Link>
          <Link aria-current="page" href="/plants">
            Plants
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero hero-compact">
          <p className="eyebrow">
            {plants.length} {plants.length === 1 ? 'plant' : 'plants'}
          </p>
          <h1>Plants</h1>
        </section>

        {plants.length === 0 ? (
          <p className="empty">No plants yet. Add the first one in the admin panel.</p>
        ) : (
          <ul className="plant-grid">
            {plants.map((plant) => {
              const image = typeof plant.image === 'object' ? plant.image : null

              return (
                <li className="plant" id={plant.slug ?? undefined} key={plant.id}>
                  {image?.url && image.width && image.height && (
                    <Image
                      alt={image.alt}
                      className="plant-image"
                      height={image.height}
                      sizes="(max-width: 820px) 100vw, 33vw"
                      src={image.url}
                      width={image.width}
                    />
                  )}
                  <p className="plant-category">{categoryLabels[plant.category]}</p>
                  <h2>{plant.name}</h2>
                  {plant.latinName && <p className="plant-latin">{plant.latinName}</p>}
                  {plant.description && <p className="plant-description">{plant.description}</p>}
                  <dl className="plant-care">
                    {plant.light && (
                      <div>
                        <dt>Light</dt>
                        <dd>{lightLabels[plant.light]}</dd>
                      </div>
                    )}
                    {plant.watering && (
                      <div>
                        <dt>Water</dt>
                        <dd>{wateringLabels[plant.watering]}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Pets</dt>
                      <dd>{plant.petSafe ? 'Pet safe' : 'Keep away from pets'}</dd>
                    </div>
                  </dl>
                </li>
              )
            })}
          </ul>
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
