import { Suspense } from 'react'
import { LoginForm } from './login-form'

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex flex-1 items-center justify-center p-4 text-sm text-gray-600">Loading…</div>}>
      <LoginForm />
    </Suspense>
  )
}