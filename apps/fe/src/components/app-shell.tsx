import Link from 'next/link'
import type { ReactNode } from 'react'
import { LogoutButton } from '@/components/logout-button'
import type { AuthSession } from '@/lib/auth-session'

export function AppShell({ session, children }: { session: AuthSession; children: ReactNode }) {
  return (
    <div className="min-h-full">
      <header className="border-b border-gray-300 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3">
          <div className="flex gap-4 text-sm">
            <Link href="/reservations" className="hover:underline">Reservations</Link>
            <Link href="/slots" className="hover:underline">Slots</Link>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>{session.email}</span>
            <span className="text-xs">({session.roles.join(', ')})</span>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
    </div>
  )
}
