import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function PublicRoute({ children }) {
const { user, isAuthenticated, loading } = useAuth();

if (loading) {
return null;
}

if (isAuthenticated && user) {
const accountType = String(
user.accountType || ""
).toLowerCase();


const role = String(
  user.role || ""
).toLowerCase();

if (accountType === "customer") {
  return <Navigate to="/portal" replace />;
}

if (
  accountType === "owner" ||
  accountType === "employee" ||
  role === "owner" ||
  role === "admin"
) {
  return <Navigate to="/dashboard" replace />;
}

// Normal accounts can access the landing page only.
return <Navigate to="/" replace />;


}

return children;
}

export default PublicRoute;
