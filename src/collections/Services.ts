import type { CollectionConfig } from 'payload'

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * A service pillar shown on the site (e.g. "Social Media Care & Growth"),
 * with its intro copy and the list of individual services it includes.
 */
export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'updatedAt'],
  },
  defaultSort: 'order',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Used for the on-page anchor link. Generated from the title when left empty.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (typeof value === 'string' && value.trim()) return slugify(value)
            if (typeof data?.title === 'string') return slugify(data.title)
            return value
          },
        ],
      },
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers are shown first.',
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Lead paragraph for this service.',
      },
    },
    {
      name: 'details',
      type: 'textarea',
      admin: {
        description: 'Optional second paragraph.',
      },
    },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Service', plural: 'Services' },
      admin: {
        description: 'The "Our services include" list.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
