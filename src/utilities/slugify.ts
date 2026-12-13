import type { FieldHook } from 'payload'

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Field hook: normalises a typed slug, or derives one from `sourceField` when empty. */
export const slugFrom =
  (sourceField: string): FieldHook =>
  ({ value, data }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = data?.[sourceField]
    if (typeof source === 'string') return slugify(source)
    return value
  }
