import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

type Props = { children: ReactNode }

// Placeholder guard; swap with real auth logic later
export default function AuthGuard({ children }: Props) {
  const isAuthenticated = true
  if (!isAuthenticated) return <Navigate to="/" replace />
  return <>{children}</>
}

