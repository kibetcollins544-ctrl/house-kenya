import { Navigate, useLocation } from 'react-router-dom';
import { getAuthUser } from '../../services/auth';

function ProtectedRoute({ children, requiredRole }) {
  const user = getAuthUser();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
