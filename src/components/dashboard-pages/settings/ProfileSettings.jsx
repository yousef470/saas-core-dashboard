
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
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Profile Card */}
      <div
        className="lg:col-span-1 rounded-3xl border p-6 h-fit"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size={144}
              className="w-36 h-36 rounded-3xl object-cover border shadow-xl ring-4 ring-indigo-500/20"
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

          <div className="mt-6 space-y-2 text-center">
            <h2 className="text-2xl font-bold tracking-tight">
              {name || user?.name}
            </h2>

            <p className="text-sm text-slate-500">
              {email || user?.email}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {jobTitle && (
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
                  {jobTitle}
                </span>
              )}

              {company && (
                <span className="px-3 py-1 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-300 text-xs font-medium">
                  {company}
                </span>
              )}

              {country && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                  🌍 {country}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-7 w-full">
            <div
              className="rounded-2xl p-4 border text-center"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-secondary)",
              }}
            >
              <p className="text-xs text-slate-500">
                {t.settingsPage.plan}
              </p>

              <p className="font-semibold mt-1 text-sm">
                {user?.plan || t.settingsPage.starter}
              </p>
            </div>

            <div
              className="rounded-2xl p-4 border text-center"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-secondary)",
              }}
            >
              <p className="text-xs text-slate-500">
                {t.settingsPage.status}
              </p>

              <p className="font-semibold text-emerald-500 mt-1 text-sm">
                {user?.status || t.settingsPage.active}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="lg:col-span-2">
        <h3 className="text-lg font-bold mb-6">
          {t.settingsPage.accountInformation}
        </h3>

        <div className="space-y-5">
          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.fullName}
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none text-slate-900 dark:text-white"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.emailAddress}
            </label>

            <input
              type="email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none text-slate-900 dark:text-white"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.phoneNumber}
            </label>

            <input
              type="tel"
              autoComplete="off"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none text-slate-900 dark:text-white"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.company}
            </label>

            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none"
              style={{ borderColor: "var(--border)" }}
            />
          </div>

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.jobTitle}
            </label>

            <select
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none bg-white dark:bg-slate-900"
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

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.country}
            </label>

            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setTimezone(timezones[e.target.value]?.[0] || "");
              }}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none bg-white dark:bg-slate-900"
              style={{ borderColor: "var(--border)" }}
            >
              {Object.keys(countries).map((countryName) => (
                <option key={countryName} value={countryName}>
                  {countryName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.timezone}
            </label>

            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border bg-transparent outline-none bg-white dark:bg-slate-900"
              style={{ borderColor: "var(--border)" }}
            >
              {(timezones[country] || []).map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.bio}
            </label>

            <textarea
              rows={4}
              maxLength={200}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full mt-2 p-4 rounded-xl border bg-transparent resize-none outline-none"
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