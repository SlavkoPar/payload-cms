import type { Payload } from 'payload'

const services = [
  {
    title: 'Social Media Care & Growth',
    intro:
      'We help businesses stay active, relevant, and visible on social media. From everyday content management to creative campaigns and paid advertising, we take care of your social media presence so you can focus on running your business.',
    items: [
      'Social Media Management (Facebook, Instagram & LinkedIn)',
      'Content Creation & Scheduling',
      'Creative Graphics, Reels & Short Videos',
      'Social Media Strategy & Content Planning',
      'Community Management & Engagement',
      'Meta Advertising (Facebook & Instagram Ads)',
      'Campaign Management & Optimization',
      'Audience Growth & Brand Awareness',
      'Performance Monitoring & Reporting',
      'Ongoing Social Media Support & Development',
    ],
  },
  {
    title: 'Website Care & Growth',
    intro:
      'Your website should never stand still. We keep it updated, relevant, secure, and optimized to support your business goals.',
    details:
      'From regular content updates to SEO improvements and ongoing website development, we make sure your digital presence continues to evolve.',
    items: [
      'Website Management & Maintenance',
      'Website Content Updates & Optimization',
      'CMS Management',
      'SEO & Search Visibility Optimization',
      'GEO & AEO (AI Search Optimization)',
      'Website Performance Monitoring',
      'Google Analytics 4 & Google Search Console',
      'Landing Page Creation & Updates',
      'User Experience (UX) Improvements',
      'Technical Maintenance & Developer Coordination',
      'Website Enhancements & Ongoing Development',
      'Continuous Website Support & Optimization',
    ],
  },
]

/**
 * Fills an empty database with the LolaCMS starting content.
 * Runs on init and does nothing once content exists, so edits made in the
 * admin panel are never overwritten.
 */
export const seed = async (payload: Payload): Promise<void> => {
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  if (!settings.brandName) {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        brandName: 'LolaCMS',
        brandDescriptor: 'Digital Care & Growth',
        tagline: "We don't just create. We keep your digital presence growing.",
        partner: {
          heading: 'Your Digital Care Partner',
          lead: 'One partner. Ongoing care. Continuous growth.',
          paragraphs: [
            {
              text: 'We bring website management, social media, creative content, and digital advertising together in one seamless service.',
            },
            {
              text: 'Whether you need regular updates, fresh ideas, better online visibility, or ongoing digital support, LolaCMS helps your business stay current, consistent, and competitive.',
            },
          ],
          closing: 'You focus on your business. We take care of your digital presence.',
        },
      },
    })
    payload.logger.info('Seeded site settings')
  }

  const { totalDocs } = await payload.count({ collection: 'services' })

  if (totalDocs === 0) {
    for (const [index, service] of services.entries()) {
      await payload.create({
        collection: 'services',
        data: {
          ...service,
          order: index + 1,
          items: service.items.map((label) => ({ label })),
        },
      })
    }
    payload.logger.info(`Seeded ${services.length} services`)
  }
}
