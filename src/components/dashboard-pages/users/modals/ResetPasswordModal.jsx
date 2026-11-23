import { LockKeyhole } from "lucide-react";

function ResetPasswordModal({
  resetPasswordUser,
  newPassword,
  setNewPassword,
  onClose,
  onSave,
  t,
}) {
  if (!resetPasswordUser) return null;

  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <LockKeyhole
          className="text-indigo-600 dark:text-indigo-400"
          size={22}
        />

        <h2 className="text-xl font-bold">
          {t.usersPage.resetPassword}
        </h2>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        {t.usersPage.resetPasswordFor}{" "}
        <span className="font-bold text-slate-700 dark:text-slate-200">
          {resetPasswordUser.name}
        </span>
      </p>

      <input
        type="password"
        placeholder={t.usersPage.newPassword}
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        className="w-full h-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
      />

      <div className="flex gap-3 mt-5">
        <button
          onClick={onClose}
          className="flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
        >
          {t.usersPage.cancel}
        </button>

        <button
          onClick={onSave}
          className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors"
        >
          {t.usersPage.save}
        </button>
      </div>
    </>
  );
}

export default ResetPasswordModal;