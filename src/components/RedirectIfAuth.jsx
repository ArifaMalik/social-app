import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RedirectIfAuth({ children }) {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard/posts" replace />
  }

  return children
}
