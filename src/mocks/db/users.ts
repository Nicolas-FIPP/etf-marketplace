import type { Credentials, Session, SignUp, User } from '@/contracts/auth'
import type { PasswordChange } from '@/contracts/profile'
import { db, type StoredUser } from './store'

const HASH_ROUNDS = 8

async function hash(password: string) {
  const bcrypt = await import('bcryptjs')
  return bcrypt.hash(password, HASH_ROUNDS)
}

async function compare(password: string, passwordHash: string) {
  const bcrypt = await import('bcryptjs')
  return bcrypt.compare(password, passwordHash)
}

function toPublicUser({ passwordHash, ...user }: StoredUser): User {
  return user
}

export function findConflicts(
  { username, email }: Pick<SignUp, 'username' | 'email'>,
  currentId?: string,
) {
  const users = db.getState().users.filter(({ id }) => id !== currentId)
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
  const passwordHash = await hash(password)
  const user = { id: crypto.randomUUID(), ...profile, passwordHash }

  db.setState(({ users }) => ({ users: [...users, user] }))
  return toPublicUser(user)
}

export async function authenticate({ email, password }: Credentials) {
  const user = db.getState().users.find((candidate) => candidate.email === email)
  const matches = user && (await compare(password, user.passwordHash))

  return matches ? toPublicUser(user) : undefined
}

export function updateUser(id: string, changes: Partial<StoredUser>) {
  db.setState(({ users }) => ({
    users: users.map((user) => (user.id === id ? { ...user, ...changes } : user)),
  }))
}

export async function changePassword(
  id: string,
  { currentPassword, newPassword }: PasswordChange,
) {
  const user = db.getState().users.find((candidate) => candidate.id === id)
  const matches = user && (await compare(currentPassword, user.passwordHash))
  if (matches) updateUser(id, { passwordHash: await hash(newPassword) })

  return matches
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
