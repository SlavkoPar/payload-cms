import type { GlobalConfig } from 'payload'

/** Brand copy and the closing "Digital Care Partner" section. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'brandName', type: 'text', required: true },
        { name: 'brandDescriptor', type: 'text' },
      ],
    },
    {
      name: 'tagline',
      type: 'textarea',
      required: true,
    },
    {
      name: 'partner',
      type: 'group',
      label: 'Digital Care Partner section',
      fields: [
        { name: 'heading', type: 'text', required: true },
        {
          name: 'lead',
          type: 'text',
          admin: { description: 'Short statement shown under the heading.' },
        },
        {
          name: 'paragraphs',
          type: 'array',
          fields: [{ name: 'text', type: 'textarea', required: true }],
        },
        {
          name: 'closing',
          type: 'text',
          admin: { description: 'Final line of the section.' },
        },
      ],
    },
  ],
}
