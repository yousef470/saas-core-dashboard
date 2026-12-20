import { AlertTriangle } from "lucide-react";

function DeleteUserModal({
  userToDelete,
  onClose,
  onConfirm,
  t,
}) {
  if (!userToDelete) return null;

  return (
    <>
      <div className="flex items-center gap-2 mb-2 min-w-0">
        <AlertTriangle
          className="text-red-500 dark:text-red-400 flex-shrink-0"
          size={22}
        />

        <h2 className="text-lg sm:text-xl font-bold break-words">
          {t.usersPage.deleteUser}
        </h2>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 mb-5 sm:mb-6 break-words">
        {t.usersPage.deleteUserConfirmation}{" "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {userToDelete.name}
        </span>
        ?
      </p>

      <div className="p-3 sm:p-4 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 mb-5 sm:mb-6">
        <p className="text-sm text-red-700 dark:text-red-300 break-words">
          {t.usersPage.deleteUserWarning}
        </p>
      </div>

      <div className="flex flex-col min-[420px]:flex-row gap-2 sm:gap-3">
        <button
          onClick={onClose}
          className="w-full min-[420px]:flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          {t.usersPage.cancel}
        </button>

        <button
          onClick={onConfirm}
          className="w-full min-[420px]:flex-1 h-12 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition"
        >
          {t.usersPage.delete}
        </button>
      </div>
    </>
  );
}

export default DeleteUserModal;