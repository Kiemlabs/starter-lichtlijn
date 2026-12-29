import { shows } from '../../shows'

export function GET() {
  return Response.json(shows)
}
