import type { LoadContext } from 'kiem/types'
import copy from '../content/bezoek.md?raw'

export function load({ markdown }: LoadContext) {
  if (!markdown) throw new Error('Enable Markdown in kiem.config.json')
  return { body: markdown(copy) }
}
