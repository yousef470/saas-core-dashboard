import { useEffect, useState } from "react";
import useTheme from "../../../hooks/useTheme";
import Avatar from "../../ui/Avatar";
import countries from "../../../data/countries";
import timezones from "../../../data/timezones";
import { getJobTitles } from "../../../services/jobTitleService";

function ProfileSettings({
  user,
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  company,
  setCompany,
  jobTitle,
  setJobTitle,
  country,
  setCountry,
  timezone,
  setTimezone,
  bio,
  setBio,
  onAvatarUpload,
}) {
  const { t } = useTheme();

  const [jobTitles, setJobTitles] = useState(() =>
    getJobTitles()
  );

  useEffect(() => {
    const handleJobTitlesUpdate = () => {
      setJobTitles(getJobTitles());
    };

    window.addEventListener(
      "jobTitlesUpdated",
      handleJobTitlesUpdate
    );

    return () => {
      window.removeEventListener(
        "jobTitlesUpdated",
        handleJobTitlesUpdate
      );
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 min-w-0">
      {/* Profile Card */}
      <div
        className="lg:col-span-1 rounded-2xl sm:rounded-3xl border p-4 sm:p-6 h-fit min-w-0"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <div className="flex flex-col items-center text-center min-w-0">
          <div className="relative shrink-0">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size={144}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border shadow-xl ring-4 ring-indigo-500/20"
            />

            <label
              htmlFor="avatarUpload"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center cursor-pointer shadow-md hover:bg-indigo-700 transition"
            >
              ✎
            </label>

            <input
              id="avatarUpload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onAvatarUpload}
            />
          </div>

          <div className="mt-5 sm:mt-6 space-y-2 text-center w-full min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight break-words">
              {name || user?.name}
            </h2>

            <p className="text-sm text-slate-500 break-all">
              {email || user?.email}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2 min-w-0">
              {jobTitle && (
                <span className="max-w-full px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-medium break-words">
                  {jobTitle}
                </span>
              )}

              {company && (
                <span className="max-w-full px-3 py-1 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-300 text-xs font-medium break-words">
                  {company}
                </span>
              )}

              {country && (
                <span className="max-w-full px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium break-words">
                  🌍 {country}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-6 sm:mt-7 w-full">
            <div
              className="rounded-xl sm:rounded-2xl p-3 sm:p-4 border text-center min-w-0"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-secondary)",
              }}
            >
              <p className="text-xs text-slate-500">
                {t.settingsPage.plan}
              </p>

              <p className="font-semibold mt-1 text-xs sm:text-sm break-words">
                {user?.plan || t.settingsPage.starter}
              </p>
            </div>

            <div
              className="rounded-xl sm:rounded-2xl p-3 sm:p-4 border text-center min-w-0"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-secondary)",
              }}
            >
              <p className="text-xs text-slate-500">
                {t.settingsPage.status}
              </p>

              <p className="font-semibold text-emerald-500 mt-1 text-xs sm:text-sm break-words">
                {user?.status || t.settingsPage.active}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="lg:col-span-2 min-w-0">
        <h3 className="text-lg font-bold mb-5 sm:mb-6">
          {t.settingsPage.accountInformation}
        </h3>

        <div className="space-y-4 sm:space-y-5 min-w-0">
          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.fullName}
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none text-slate-900 dark:text-white text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.emailAddress}
            </label>

            <input
              type="email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none text-slate-900 dark:text-white text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.phoneNumber}
            </label>

            <input
              type="tel"
              autoComplete="off"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none text-slate-900 dark:text-white text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.company}
            </label>

            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.jobTitle}
            </label>

            <select
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none bg-white dark:bg-slate-900 text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            >
              <option value="">
                {t.settingsPage.selectJobTitle}
              </option>

              {jobTitles.map((job) => (
                <option key={job} value={job}>
                  {job}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.country}
            </label>

            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setTimezone(timezones[e.target.value]?.[0] || "");
              }}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none bg-white dark:bg-slate-900 text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            >
              {Object.keys(countries).map((countryName) => (
                <option key={countryName} value={countryName}>
                  {countryName}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.timezone}
            </label>

            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full min-w-0 mt-2 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-transparent outline-none bg-white dark:bg-slate-900 text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            >
              {(timezones[country] || []).map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label className="text-xs text-slate-500">
              {t.settingsPage.bio}
            </label>

            <textarea
              rows={4}
              maxLength={200}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full min-w-0 mt-2 p-3 sm:p-4 rounded-xl border bg-transparent resize-none outline-none text-sm sm:text-base"
              style={{ borderColor: "var(--border)" }}
            />

            <div className="flex justify-end mt-2">
              <span className="text-xs text-slate-500">
                {bio.length}/200
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileSettings;