import type { LoadContext } from 'kiem/types'
import { shows } from '../../shows'

export function paths() {
  return shows.map(({ slug }) => ({ slug }))
}

export function load({ params }: LoadContext) {
  const event = shows.find(show => show.slug === params.slug)
  if (!event) throw new Error('Onbekende installatie ' + params.slug)
  return { event }
}
