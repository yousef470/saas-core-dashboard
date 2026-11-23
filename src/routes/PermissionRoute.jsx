import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useContext } from "react";
import { PermissionContext } from "../context/permission-context";

function PermissionRoute({
  children,
  module,
  permission = "view",
}) {
  const { user, loading } = useAuth();
  const { hasPermission } = useContext(PermissionContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  const allowed = hasPermission(
    user.role,
    module,
    permission
  );

  if (!allowed) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-5">403</div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Access Denied
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400">
            You do not have permission to access this section.
          </p>

          <button
            onClick={() => window.history.back()}
            className="mt-6 px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return children;
}

export default PermissionRoute;