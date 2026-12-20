function UsersHeader({ t }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 min-w-0">
      <div className="min-w-0">
        <h1 className="text-xl sm:text-2xl font-semibold break-words">
          {t.usersPage.title}
        </h1>

        <p className="text-slate-500 text-xs sm:text-sm mt-1 break-words">
          {t.usersPage.subtitle}
        </p>
      </div>
    </div>
  );
}

export default UsersHeader;