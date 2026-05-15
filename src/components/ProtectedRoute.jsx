import { Navigate, Outlet } from 'react-router-dom'

export function ProtectedRoute({ user }) {
    if (!user) return <Navigate to='/login' />
    return <Outlet />
}