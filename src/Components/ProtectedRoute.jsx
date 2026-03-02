import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const { user, token } = useSelector((state) => state.auth);

  console.log("ProtectedRoute - Auth state:", { user, token, requiredRole: role });

  if (!token) {
    console.log("No token, redirecting to login");
    return <Navigate to="/login" replace />;
  }
  
  if (role && user?.role !== role) {
    console.log("Role mismatch, redirecting to home");
    return <Navigate to="/" replace />;
  }

  console.log("Access granted, rendering children");
  return children;
}

export default ProtectedRoute;