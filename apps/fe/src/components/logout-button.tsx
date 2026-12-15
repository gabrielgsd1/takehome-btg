'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/auth-provider'

export function LogoutButton() {
  const router = useRouter()
  const { logout } = useAuth()

  return (
    <button
      type="button"
      className="text-sm underline"
      onClick={async () => {
        await logout()
        router.replace('/login')
        router.refresh()
      }}
    >
      Sign out
    </button>
  )
}
