import type { CollectionConfig } from 'payload'

import { slugFrom } from '../utilities/slugify'

export const Plants: CollectionConfig = {
  slug: 'plants',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'latinName', 'category', 'light', 'watering'],
  },
  defaultSort: 'name',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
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
        description: 'Generated from the name when left empty.',
      },
      hooks: {
        beforeValidate: [slugFrom('name')],
      },
    },
    {
      name: 'latinName',
      type: 'text',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Houseplant', value: 'houseplant' },
        { label: 'Succulent', value: 'succulent' },
        { label: 'Herb', value: 'herb' },
        { label: 'Flowering', value: 'flowering' },
        { label: 'Tree', value: 'tree' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'light',
          type: 'select',
          options: [
            { label: 'Low light', value: 'low' },
            { label: 'Bright, indirect', value: 'indirect' },
            { label: 'Full sun', value: 'full-sun' },
          ],
        },
        {
          name: 'watering',
          type: 'select',
          options: [
            { label: 'Rarely (every 2–3 weeks)', value: 'rarely' },
            { label: 'Weekly', value: 'weekly' },
            { label: 'Keep moist', value: 'moist' },
          ],
        },
      ],
    },
    {
      name: 'petSafe',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Non-toxic to cats and dogs.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
