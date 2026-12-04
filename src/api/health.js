// GET /api/health
/** @param {import('@atssr/server').Context} ctx */
export function GET(_ctx) {
  return { status: 'ok', time: new Date().toISOString() }
}
