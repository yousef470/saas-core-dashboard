import { Navigate, useParams } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getCustomers } from "../services/crmService";

function CustomerWorkspaceRoute({ children }) {
  const { user, loading } = useAuth();
  const { customerId } = useParams();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const customers = getCustomers();

  const customer = customers.find(
    (item) => String(item.id) === String(customerId)
  );

  if (!customer) {
    return <Navigate to="/dashboard/crm" replace />;
  }

  const userRole = String(user?.role || "").toLowerCase();
  const accountType = String(
    user?.accountType || ""
  ).toLowerCase();

  const isOwner =
    accountType === "owner" ||
    userRole === "owner";

  const isAdmin = userRole === "admin";

  // Owner and Admin can inspect all customer workspaces.
  if (isOwner || isAdmin) {
    return children;
  }

  // Only employees should be restricted by assignment.
  if (accountType !== "employee") {
    return <Navigate to="/dashboard" replace />;
  }

  const assignedEmployeeIds = Array.isArray(
    customer.assignedEmployeeIds
  )
    ? customer.assignedEmployeeIds
    : [];

  const isAssigned =
    String(customer.primaryEmployeeId || "") ===
      String(user.id) ||
    assignedEmployeeIds.some(
      (employeeId) =>
        String(employeeId) === String(user.id)
    );

  if (!isAssigned) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-5">403</div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Access Denied
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400">
            You are not assigned to this customer workspace.
          </p>

          <button
            onClick={() =>
              window.history.back()
            }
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

export default CustomerWorkspaceRoute;