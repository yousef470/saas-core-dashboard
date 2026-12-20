function getInitials(name) {
  if (!name) return "NA";

  const words = String(name).trim().split(/\s+/).filter(Boolean);

  if (words.length >= 2) {
    return Array.from(words[0])[0] + Array.from(words[1])[0];
  }

  return Array.from(words[0]).slice(0, 2).join("");
}

function TeamMembers({ t, teamMembers }) {
  return (
    <div
      className="
        w-full min-w-0
        h-[360px] sm:h-[380px]
        flex flex-col
        p-4 sm:p-6
        rounded-2xl sm:rounded-3xl
        border backdrop-blur-xl
        overflow-hidden
      "
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      {/* Header */}
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-5 shrink-0">
        {t.dashboardPage.teamMembers}
      </h2>

      {/* Members List */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden space-y-4 pe-1 sm:pe-2 hide-scrollbar">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="flex items-center gap-2.5 sm:gap-4 min-w-0"
          >
            {/* Avatar */}
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                className="
                  w-9 h-9 sm:w-11 sm:h-11
                  rounded-xl object-cover
                  border border-slate-100 dark:border-slate-800
                  shrink-0
                "
              />
            ) : (
              <div
                className="
                  w-9 h-9 sm:w-11 sm:h-11
                  rounded-xl shrink-0
                  flex items-center justify-center
                  bg-indigo-500/10
                  text-indigo-600 dark:text-indigo-400
                  border border-indigo-500/20
                  font-bold text-xs sm:text-sm uppercase
                "
              >
                {getInitials(member.name)}
              </div>
            )}

            {/* Member Info */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-xs sm:text-sm truncate">
                {member.name}
              </p>

              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                {member.role}
              </p>
            </div>

            {/* Status */}
            <div
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                String(member.status || "").toLowerCase() === "active"
                  ? "bg-emerald-500"
                  : "bg-slate-400"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamMembers;