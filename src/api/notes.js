import { v, validateJson } from '@atssr/server'
import { notes } from '../server/db.js'

const NewNote = v.object({ text: v.string().trim().min(1).max(500) })

// GET /api/notes — latest notes
export async function GET() {
  return { notes: await notes.list() }
}

// POST /api/notes  { "text": "..." } — validated; unknown fields are rejected (422)
/** @param {import('@atssr/server').Context} ctx */
export async function POST(ctx) {
  const input = await validateJson(ctx, NewNote)
  return { id: await notes.add(input.text) }
}
