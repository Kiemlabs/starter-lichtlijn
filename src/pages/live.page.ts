import type { RequestContext } from 'kiem/types'

export const render = 'request'

export function load({ request, headers }: RequestContext) {
  headers.set('Cache-Control', 'private, no-store')
  const name = new URL(request.url).searchParams.get('naam')?.trim()
  return { name: name?.slice(0, 60) || 'bezoeker' }
}
