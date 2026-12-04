// PostgreSQL via "pg". Set DATABASE_URL in .env. Tables are created on first use.
import pg from 'pg'

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10, idleTimeoutMillis: 30_000, connectionTimeoutMillis: 5_000 })
let ready = null
const init = () => (ready ??= pool.query(`
  CREATE TABLE IF NOT EXISTS notes (id SERIAL PRIMARY KEY, text TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
  CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
`))

// every query is parameterized ($1, $2) → no SQL injection
export const notes = {
  async list() {
    await init()
    return (await pool.query('SELECT id, text, created_at AS "createdAt" FROM notes ORDER BY id DESC LIMIT 100')).rows
  },
  async add(text) {
    await init()
    return (await pool.query('INSERT INTO notes (text) VALUES ($1) RETURNING id', [text])).rows[0].id
  },
}

export const users = {
  async findByEmail(email) {
    await init()
    return (await pool.query('SELECT id, email, password_hash AS "passwordHash" FROM users WHERE lower(email) = lower($1)', [email])).rows[0]
  },
  async findById(id) {
    await init()
    return (await pool.query('SELECT id, email, password_hash AS "passwordHash" FROM users WHERE id = $1', [id])).rows[0]
  },
  async create(email, passwordHash) {
    await init()
    return (await pool.query('INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id', [email, passwordHash])).rows[0].id
  },
}
