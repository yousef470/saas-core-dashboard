import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import useAuth from "../hooks/useAuth";
import { PermissionContext } from "../context/permission-context";

function ProtectedRoute({ children, module }) {
  const { isAuthenticated, loading, user, isGuest } = useAuth();

  const { hasPermission } = useContext(PermissionContext);

  const location = useLocation();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  // إذا كان المستخدم في وضع الديمو (Guest)، نسمح له بالمرور مباشرة بدون قيود الصلاحيات الصارمة
  if (!isGuest && module && user && !hasPermission(user.role, module, "view")) {
    return (
      <Navigate
        to="/dashboard"
        replace
        state={{
          accessDenied: true,
        }}
      />
    );
  }

  return children;
}

export default ProtectedRoute;