import type { User } from '@/contracts/auth'
import type { Profile } from '@/contracts/profile'
import { db, type StoredProfile } from './store'
import { updateUser } from './users'
import { listWallets } from './wallets'

function createProfile(user: User): StoredProfile {
  const [wallet] = listWallets(user.id)

  return {
    displayName: wallet?.displayName ?? user.username,
    ensSuffix: wallet?.ensSuffix ?? '.eth',
    ensName: wallet?.ensName ?? '',
    walletNickname: wallet?.nickname ?? '',
    avatar: null,
  }
}

export function findProfile(user: User): Profile {
  const { username, email } = user
  const profile = db.getState().profiles[user.id] ?? createProfile(user)

  return { ...profile, username, email }
}

export function saveProfile(userId: string, { username, email, ...profile }: Profile) {
  updateUser(userId, { username, email })
  db.setState(({ profiles }) => ({ profiles: { ...profiles, [userId]: profile } }))
}
