import { useState, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import { AuthContext } from "../context/auth-context";
import { PermissionContext } from "../context/permission-context";

import SettingsHeader from "../components/dashboard-pages/settings/SettingsHeader";
import SettingsOverview from "../components/dashboard-pages/settings/SettingsOverview";
import SettingsTabs from "../components/dashboard-pages/settings/SettingsTabs";
import ProfileSettings from "../components/dashboard-pages/settings/ProfileSettings";
import PlatformSettings from "../components/dashboard-pages/settings/PlatformSettings";
import SecuritySettings from "../components/dashboard-pages/settings/SecuritySettings";
import PermissionsSettings from "../components/dashboard-pages/settings/PermissionsSettings";

import ProfileCompletionModal from "../components/dashboard-pages/settings/ProfileCompletionModal";
import SecurityChecklistModal from "../components/dashboard-pages/settings/SecurityChecklistModal";
import JobTitlesSettings from "../components/dashboard-pages/settings/JobTitlesSettings";
import RolesSettings from "../components/dashboard-pages/settings/RolesSettings";

function Settings() {
  const {  t, darkMode, toggleDarkMode, toggleLanguage } = useTheme();
  const { user, updateProfile, updatePassword, addNotification } =
    useContext(AuthContext);
    const { hasPermission } = useContext(PermissionContext);
    const canManageSettings = hasPermission(
  user?.role,
  "settings",
  "manage"
);

const [searchParams] = useSearchParams();

const initialTab = searchParams.get("tab") || "profile";

const [activeTab, setActiveTab] = useState(initialTab);




  const getInitialData = () => {
    const savedUsers = localStorage.getItem("saas_users");
    if (savedUsers && user) {
      try {
        const parsed = JSON.parse(savedUsers);
        const current = parsed.find((u) => u.id === user.id);
        if (current) return current;
      } catch (e) {
        console.error(e);
      }
    }
    return (
      user || {
        name: "",
        email: "",
        phone: "",
        twoFactor: false,
        emailNotifications: false,
      }
    );
  };

  const initialUser = getInitialData();

  const [name, setName] = useState(initialUser.name || "");
  const [email, setEmail] = useState(initialUser.email || "");
  const [phone, setPhone] = useState(initialUser.phone || "");

  const [twoFA, setTwoFA] = useState(!!initialUser.twoFactor);
  const [emailNotifications, setEmailNotifications] = useState(
    !!initialUser.emailNotifications,
  );
  const [browserNotifications, setBrowserNotifications] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [productUpdates, setProductUpdates] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const [jobTitle, setJobTitle] = useState(initialUser.jobTitle || "");
  const [company, setCompany] = useState(initialUser.company || "");
  const [country, setCountry] = useState(initialUser.country || "");

  const [bio, setBio] = useState(initialUser.bio || "");

  const [maintenanceMode, setMaintenanceMode] = useState(
    JSON.parse(localStorage.getItem("maintenanceMode")) || false,
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const [profileModal, setProfileModal] = useState(false);
  const [securityModal, setSecurityModal] = useState(false);

  const handleAvatarUpload = (e) => {
  const file = e.target.files?.[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
updateProfile({
  avatar: reader.result,
});
  };

  reader.readAsDataURL(file);
};



  const securityScore = () => {
    let score = 0;
    if (user?.avatar) score += 20;
    if (phone) score += 20;
    if (twoFA) score += 20;
    if (email) score += 20;
    if (currentPassword || user?.password) score += 20;
    return Math.min(score, 100);
  };

  const profileCompletion = () => {
    let score = 0;
    if (user?.avatar) score += 12.5;
    if (name) score += 12.5;
    if (email) score += 12.5;
    if (phone) score += 12.5;
    if (jobTitle) score += 12.5;
    if (company) score += 12.5;
    if (country) score += 12.5;
    if (bio) score += 12.5;
    return Math.round(score);
  };

  const profileTasks = [
    { label: "Profile Photo", done: !!user?.avatar },
    { label: "Full Name", done: !!name },
    { label: "Email", done: !!email },
    { label: "Phone", done: !!phone },
    { label: "Company", done: !!company },
    { label: "Job Title", done: !!jobTitle },
    { label: "Country", done: !!country },

    { label: "Bio", done: !!bio },
  ];

  const securityTasks = [
    { label: "Profile Photo", done: !!user?.avatar },
    { label: "Verified Email", done: !!email },
    { label: "Phone Number", done: !!phone },
    { label: "Strong Password", done: !!user?.password },
    { label: "Two-Factor Authentication", done: twoFA },
  ];

  const completedProfileTasks = profileTasks.filter((t) => t.done).length;
  const missingProfileTasks = profileTasks.filter((t) => !t.done).length;
  const completedSecurityTasks = securityTasks.filter((t) => t.done).length;
  const missingSecurityTasks = securityTasks.length - completedSecurityTasks;

  const getPasswordStrength = () => {
    let score = 0;
    if (newPassword.length >= 8) score += 25;
    if (/[A-Z]/.test(newPassword)) score += 25;
    if (/[0-9]/.test(newPassword)) score += 25;
    if (/[^A-Za-z0-9]/.test(newPassword)) score += 25;
    return Math.min(score, 100);
  };


  const handleSave = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
     
      return;
    }

    if (newPassword && getPasswordStrength() < 100) {
      
      return;
    }

    const profileData = {
      name,
      email,
      phone,
      company,
      jobTitle,
      country,
    
      bio,
      twoFactor: twoFA,
      emailNotifications,
    };

    updateProfile(profileData);

    const savedSession = localStorage.getItem("saas_session");
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession);
        localStorage.setItem(
          "saas_session",
          JSON.stringify({ ...session, userId: user?.id }),
        );
      } catch (error) {
        console.error("Session update error:", error);
      }
    }


if (currentPassword && newPassword) {
  const result = updatePassword(currentPassword, newPassword);

  if (!result?.success) {
    addNotification(
      "Error",
      result?.message || "Wrong password"
    );
    return;
  }

  addNotification(
    "Password Updated",
    "Your password was changed successfully."
  );

  setCurrentPassword("");
  setNewPassword("");
  setConfirmPassword("");
}

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);

    localStorage.setItem("maintenanceMode", JSON.stringify(maintenanceMode));
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete your account?",
    );
    if (!confirmDelete) return;

    localStorage.removeItem("saas_session");
    const users = JSON.parse(localStorage.getItem("saas_users") || "[]");
    const filteredUsers = users.filter((u) => u.id !== user?.id);
    localStorage.setItem("saas_users", JSON.stringify(filteredUsers));
    window.location.href = "/login";
  };

  const handleLogoutAllSessions = () => {
    localStorage.removeItem("saas_session");
    window.location.href = "/login";
  };

  return (
  
  <div className="space-y-7 animate-fade-in pb-10">

    <SettingsHeader />

<SettingsOverview
  user={user}

  phone={phone}
  company={company}
  twoFA={twoFA}

  profileCompletion={profileCompletion()}
  securityScore={securityScore()}

  profileTasks={profileTasks}
  securityTasks={securityTasks}

  completedProfileTasks={completedProfileTasks}
  missingProfileTasks={missingProfileTasks}

  completedSecurityTasks={completedSecurityTasks}
  missingSecurityTasks={missingSecurityTasks}

  setActiveTab={setActiveTab}
  setProfileModal={setProfileModal}
  setSecurityModal={setSecurityModal}
  
/>

<SettingsTabs
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  canManageSettings={canManageSettings}
/>

    <div
      className="p-8 rounded-3xl border shadow-sm"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >

      {activeTab === "profile" && (
        <ProfileSettings
          user={user}

          name={name}
          setName={setName}

          email={email}
          setEmail={setEmail}

          phone={phone}
          setPhone={setPhone}

          company={company}
          setCompany={setCompany}

          jobTitle={jobTitle}
          setJobTitle={setJobTitle}

          country={country}
          setCountry={setCountry}



          bio={bio}
          setBio={setBio}
           onAvatarUpload={handleAvatarUpload}
        />
      )}

      {activeTab === "system" && (
        <PlatformSettings
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}

          toggleLanguage={toggleLanguage}

          emailNotifications={emailNotifications}
          setEmailNotifications={setEmailNotifications}

          browserNotifications={browserNotifications}
          setBrowserNotifications={setBrowserNotifications}

          securityAlerts={securityAlerts}
          setSecurityAlerts={setSecurityAlerts}

          productUpdates={productUpdates}
          setProductUpdates={setProductUpdates}

          marketingEmails={marketingEmails}
          setMarketingEmails={setMarketingEmails}

          maintenanceMode={maintenanceMode}
          setMaintenanceMode={setMaintenanceMode}
        />
      )}

      {activeTab === "security" && (
<SecuritySettings
  user={user}

  phone={phone}
  email={email}

  twoFA={twoFA}
  setTwoFA={setTwoFA}

  currentPassword={currentPassword}
  setCurrentPassword={setCurrentPassword}

  newPassword={newPassword}
  setNewPassword={setNewPassword}

  confirmPassword={confirmPassword}
  setConfirmPassword={setConfirmPassword}



  securityScore={securityScore()}

  handleLogoutAllSessions={handleLogoutAllSessions}
  handleDeleteAccount={handleDeleteAccount}
/>
      )}
{activeTab === "permissions" && canManageSettings && (
  <PermissionsSettings />
)}

{activeTab === "jobTitles" && canManageSettings && (
  <JobTitlesSettings />
)}

{activeTab === "roles" && canManageSettings && (
  <RolesSettings />
)}
      <div
        className="mt-8 pt-4 border-t flex justify-end"
        style={{
          borderColor: "var(--border)",
        }}
      >
        <button
          type="button"
          onClick={handleSave}
          className="h-12 px-10 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          {saved
            ? `✓ ${t.settingsPage.savedSuccessfully}`
            : t.settingsPage.saveChanges}
        </button>
      </div>
    </div>

<ProfileCompletionModal
  profileModal={profileModal}
  setProfileModal={setProfileModal}
  profileTasks={profileTasks}
/>

<SecurityChecklistModal
  securityModal={securityModal}
  setSecurityModal={setSecurityModal}
  securityTasks={securityTasks}
/>

  </div>
);
}
export default Settings;
