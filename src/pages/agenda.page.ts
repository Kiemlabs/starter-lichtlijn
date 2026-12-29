import { shows } from '../shows'

export function load() {
  return { shows: shows.map(event => ({ ...event, url: '/agenda/' + event.slug + '/' })) }
}
