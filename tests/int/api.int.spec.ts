import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
    })
    expect(users).toBeDefined()
  })

  it('seeds the service pillars in order', async () => {
    const services = await payload.find({ collection: 'services', sort: 'order' })
    expect(services.docs.map((s) => s.slug)).toEqual([
      'social-media-care-and-growth',
      'website-care-and-growth',
    ])
    expect(services.docs[0].items).toHaveLength(10)
    expect(services.docs[1].items).toHaveLength(12)
  })

  it('seeds the site settings', async () => {
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    expect(settings.brandName).toBe('LolaCMS')
    expect(settings.partner.heading).toBe('Your Digital Care Partner')
  })

  it('seeds plants with generated slugs', async () => {
    const plants = await payload.find({ collection: 'plants', limit: 100 })
    expect(plants.totalDocs).toBeGreaterThanOrEqual(7)
    expect(plants.docs.map((p) => p.slug)).toContain('snake-plant')
  })
})
