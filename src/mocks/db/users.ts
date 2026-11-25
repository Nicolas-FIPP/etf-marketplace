import { compare, hash } from 'bcryptjs'
import type { Credentials, Session, SignUp, User } from '@/contracts/auth'
import { db, type StoredUser } from './store'

const HASH_ROUNDS = 8

function toPublicUser({ passwordHash, ...user }: StoredUser): User {
  return user
}

export function findConflicts({ username, email }: SignUp) {
  const { users } = db.getState()
  const fields: Record<string, string> = {}

  if (users.some((user) => user.username === username)) {
    fields.username = 'Este nome já está em uso.'
  }
  if (users.some((user) => user.email === email)) {
    fields.email = 'Este e-mail já está cadastrado.'
  }
  return fields
}

export async function createUser({ password, ...profile }: SignUp) {
  const passwordHash = await hash(password, HASH_ROUNDS)
  const user = { id: crypto.randomUUID(), ...profile, passwordHash }

  db.setState(({ users }) => ({ users: [...users, user] }))
  return toPublicUser(user)
}

export async function authenticate({ email, password }: Credentials) {
  const user = db.getState().users.find((candidate) => candidate.email === email)
  const matches = user && (await compare(password, user.passwordHash))

  return matches ? toPublicUser(user) : undefined
}

export function openSession(user: User): Session {
  const token = crypto.randomUUID()

  db.setState(({ sessions }) => ({ sessions: [...sessions, { token, userId: user.id }] }))
  return { token, user }
}

export function closeSession(token: string) {
  db.setState(({ sessions }) => ({
    sessions: sessions.filter((session) => session.token !== token),
  }))
}

export function expireSessions() {
  db.setState({ sessions: [] })
}

export function findSessionUser(token: string) {
  const { sessions, users } = db.getState()
  const session = sessions.find((candidate) => candidate.token === token)
  const user = users.find(({ id }) => id === session?.userId)

  return user && toPublicUser(user)
}
