import type { ReactNode } from 'react'
import { AppShell } from '@/components/app-shell'
import { requireServerSession } from '@/lib/auth-server'

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await requireServerSession()
  return <AppShell session={session}>{children}</AppShell>
}
