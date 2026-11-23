import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function CustomerRoute({ children }) {
  const { user, loading, isGuest } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  // إذا لم يكن هناك مستخدم مسجل ولم يتم تفعيل وضع الـ Guest
  if (!user && !isGuest) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // إذا كنا في وضع الـ Guest ودخل لدور الـ customer، أو كان حساب مستخدم عادي نوعه customer
  if (!isGuest && user && user.accountType !== "customer") {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return children;
}

export default CustomerRoute;