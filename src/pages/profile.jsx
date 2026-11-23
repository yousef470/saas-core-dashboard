import { useContext } from "react";
import useAuth from "../hooks/useAuth";
import {
  User,
  Shield,
  Clock,
  CreditCard,
  Settings,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  MapPin,
  CalendarDays,
  Hash,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import Avatar from "../components/ui/Avatar";
import { PermissionContext } from "../context/permission-context";

function Profile() {
  const { t, lang } = useTheme();
  const { user } = useAuth();
  const { roles } = useContext(PermissionContext);
  const navigate = useNavigate();

  const activities = user?.activityLog?.slice(0, 5) || [];

  /*
   * =========================================================
   * Profile Completion
   * Keep this aligned with the profile fields used in Settings.
   * =========================================================
   */
  const profileFields = [
    user?.avatar,
    user?.name,
    user?.email,
    user?.phone,
    user?.jobTitle,
    user?.company,
    user?.country,
    user?.bio,
  ];

  const completedFields = profileFields.filter(Boolean).length;

  const profileCompletion = Math.round(
    (completedFields / profileFields.length) * 100
  );

  /*
   * =========================================================
   * Display-only Employee ID
   * We do NOT modify the real user.id.
   * =========================================================
   */
  const employeeId =
    user?.id !== undefined && user?.id !== null
      ? String(user.id).slice(-8).toUpperCase()
      : null;

  /*
   * =========================================================
   * Joined Date
   * Supports old and new account structures.
   * =========================================================
   */
  const joinedDate =
    user?.createdAt ||
    user?.joinedAt ||
    user?.dateCreated ||
    user?.createdDate ||
    null;

  const formatDate = (date) => {
    if (!date) return null;

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formattedJoinedDate = formatDate(joinedDate);

  /*
   * =========================================================
   * Dynamic Role Label
   * Supports:
   * - Owner
   * - Admin
   * - Editor
   * - User
   * - Custom Roles
   * - Arabic / English role names
   * =========================================================
   */
  const getRoleLabel = (role) => {
    const normalizedRole = String(role || "").trim().toLowerCase();

    if (!normalizedRole) {
      return t.profilePage.info.fields.defaultRole;
    }

    if (normalizedRole === "owner") {
      return t.usersPage?.owner || "Owner";
    }

    if (normalizedRole === "admin") {
      return t.usersPage?.admin || "Admin";
    }

    if (normalizedRole === "editor") {
      return t.usersPage?.editor || "Editor";
    }

    if (normalizedRole === "user") {
      return t.usersPage?.user || "User";
    }

    const dynamicRole = roles?.find(
      (item) => item.id === normalizedRole
    );

    if (!dynamicRole) {
      return role;
    }

    if (typeof dynamicRole.name === "object") {
      return (
        dynamicRole.name?.[lang] ||
        dynamicRole.name?.en ||
        dynamicRole.name?.ar ||
        role
      );
    }

    return dynamicRole.name || role;
  };

  /*
   * =========================================================
   * Activity Date
   * =========================================================
   */
  const getActivityDate = (activity) => {
    const value =
      activity?.createdAt ||
      activity?.timestamp ||
      activity?.date ||
      activity?.time;

    if (!value) return null;

    const parsedDate = new Date(value);

    if (Number.isNaN(parsedDate.getTime())) {
      return value;
    }

    return parsedDate.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 md:p-8 space-y-8 animate-fade-in text-slate-800 dark:text-slate-100">

      {/* =========================================================
          1. HEADER
      ========================================================= */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.profilePage.header.title}
          </h1>

          <p className="text-sm mt-1 text-slate-500 dark:text-slate-400">
            {t.profilePage.header.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            navigate("/dashboard/settings?tab=profile")
          }
          className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium transition-all shadow-sm shadow-indigo-500/20"
        >
          <Settings className="w-4 h-4" />
          <span>{t.profilePage.header.btnSettings}</span>
        </button>
      </div>

      {/* =========================================================
          2. HERO CARD + PROFILE COMPLETION
      ========================================================= */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Employee Identity */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center gap-6">

          <div className="relative">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size={96}
            />

            <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-4">

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {user?.name || t.profilePage.hero.defaultName}
              </h2>

              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                {user?.email || t.profilePage.hero.defaultEmail}
              </p>
            </div>

            {/* Job Title + Status */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">

              <span className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/50 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                <BriefcaseBusiness className="w-3.5 h-3.5 text-indigo-500" />

                {user?.jobTitle ||
                  t.profilePage.hero.defaultJobTitle}
              </span>

              <span className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 rounded-lg text-xs font-semibold uppercase tracking-wider">
                {t.profilePage.hero.statusActive}
              </span>
            </div>

            {/* Employee Metadata */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">

              <div className="flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />

                <span>
                  {employeeId ||
                    t.profilePage.info.fields.notProvided}
                </span>
              </div>

              {formattedJoinedDate && (
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />

                  <span>
                    {t.profilePage.hero.joinedDate}:{" "}
                    {formattedJoinedDate}
                  </span>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Profile Completion */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-center">

          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
              {t.profilePage.progress.title}
            </span>

            <span className="text-indigo-600 dark:text-indigo-400 font-bold text-sm">
              {profileCompletion}%
            </span>
          </div>

          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
            {t.profilePage.progress.description}
          </p>

          <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
            <span>
              {completedFields}/{profileFields.length}{" "}
              {t.profilePage.progress.completed}
            </span>

            {profileCompletion === 100 && (
              <span className="text-emerald-500 font-semibold">
                {t.profilePage.progress.complete}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================
          3. MAIN ACCOUNT INFO
      ========================================================= */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Account Information */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">

          <h3 className="text-base sm:text-lg font-bold mb-6 flex items-center gap-2.5 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4">
            <User className="w-5 h-5 text-indigo-500" />

            <span>
              {t.profilePage.info.title}
            </span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">

            {/* Full Name */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                {t.profilePage.info.fields.fullName}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm break-all">
                {user?.name ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

            {/* Email */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                {t.profilePage.info.fields.email}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm break-all">
                {user?.email ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

            {/* Phone */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                {t.profilePage.info.fields.phone}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm break-all">
                {user?.phone ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

            {/* Role */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                {t.profilePage.info.fields.role}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm">
                {getRoleLabel(user?.role)}
              </p>
            </div>

            {/* Job Title */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <BriefcaseBusiness className="w-3.5 h-3.5" />

                {t.profilePage.info.fields.jobTitle}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm break-all">
                {user?.jobTitle ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

            {/* Company */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />

                {t.profilePage.info.fields.company}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm break-all">
                {user?.company ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

            {/* Country */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />

                {t.profilePage.info.fields.country}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm break-all">
                {user?.country ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

            {/* Employee ID */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60 transition-colors hover:border-indigo-200 dark:hover:border-indigo-900/50">
              <p className="text-slate-400 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />

                {t.profilePage.info.fields.employeeId}
              </p>

              <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1 text-sm font-mono">
                {employeeId ||
                  t.profilePage.info.fields.notProvided}
              </p>
            </div>

          </div>
        </div>

        {/* Security */}
        <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between h-full">

          <div className="space-y-4">

            <h3 className="font-bold text-base sm:text-lg flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-4">
              <Shield className="w-5 h-5 text-indigo-500" />

              <span>
                {t.profilePage.security.title}
              </span>
            </h3>

            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60">
              <p className="text-xs text-slate-400 dark:text-slate-400 font-medium">
                {t.profilePage.security.lastLogin}
              </p>

              <p className="text-sm font-semibold text-slate-800 dark:text-indigo-300 mt-1">
                {user?.lastLogin ||
                  t.profilePage.security.noHistory}
              </p>
            </div>

            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              {t.profilePage.security.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/dashboard/settings?tab=security")
            }
            className="block w-full text-center mt-6 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-indigo-500/20"
          >
            {t.profilePage.security.btnUpdatePassword}
          </button>
        </div>
      </div>

      {/* =========================================================
          4. QUICK LINKS
      ========================================================= */}
      <div className="grid sm:grid-cols-3 gap-4">

        {[
          {
            title: t.profilePage.quickLinks.settings,
            path: "/dashboard/settings?tab=profile",
            icon: <Settings />,
          },
          {
            title: t.profilePage.quickLinks.billing,
            path: "/dashboard/billing",
            icon: <CreditCard />,
          },
          {
            title: t.profilePage.quickLinks.privacy,
            path: "/dashboard/settings?tab=system",
            icon: <Shield />,
          },
        ].map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50">
                {link.icon}
              </div>

              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {link.title}
              </h4>

            </div>

            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </Link>
        ))}

      </div>

      {/* =========================================================
          5. RECENT ACTIVITY
      ========================================================= */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">

        <h3 className="text-base sm:text-lg font-bold mb-6 flex items-center gap-2.5 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4">
          <Clock className="w-5 h-5 text-indigo-500" />

          <span>
            {t.profilePage.activity.title}
          </span>
        </h3>

        {activities.length > 0 ? (
          <div className="space-y-3">

            {activities.map((activity, index) => {
              const activityDate = getActivityDate(activity);

              return (
                <div
                  key={activity.id || index}
                  className="flex items-start sm:items-center p-4 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/60 hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-all gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 sm:mt-0 flex-shrink-0" />

                  <div className="flex-1 min-w-0">

                    <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm truncate">
                      {activity.action}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {activity.description}
                    </p>

                  </div>

                  {activityDate && (
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 whitespace-nowrap">
                      {activityDate}
                    </span>
                  )}
                </div>
              );
            })}

          </div>
        ) : (
          <div className="text-center py-8 text-sm text-slate-400 dark:text-slate-500">
            {t.profilePage.activity.empty}
          </div>
        )}
      </div>

    </div>
  );
}

export default Profile;