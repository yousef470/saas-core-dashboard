function UsersHeader({ t }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-2xl font-semibold">
          {t.usersPage.title}
        </h1>

        <p className="text-slate-500 text-sm">
          {t.usersPage.subtitle}
        </p>
      </div>
    </div>
  );
}

export default UsersHeader;