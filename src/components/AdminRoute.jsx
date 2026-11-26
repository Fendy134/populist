import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminRoute({ children }) {
  const { user, profile, loading, isAdmin } = useAuth();

  if (loading) return <div className="loading-spinner" />;
  if (!user || !isAdmin) return <Navigate to="/" replace />;
  return children;
}
