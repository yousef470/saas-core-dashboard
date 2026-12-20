import { useState } from "react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { updateCustomerAccountProfile } from "../../services/crmService";

import PersonalInformationSection from "../../components/portal/CustomerAccount/PersonalInformationSection";
import SecuritySection from "../../components/portal/CustomerAccount/SecuritySection";

export default function CustomerAccount() {
  const { user, isGuest, updateProfile, updatePassword } = useAuth();

  const { lang } = useTheme();

  const isArabic = lang === "ar";

  const isGuestCustomer = isGuest && user?.accountType === "customer";

  const guestCustomer = isGuestCustomer
    ? user?.portalData?.customer
    : null;

  // =========================================================
  // PROFILE STATE
  // =========================================================

  const [name, setName] = useState(
    guestCustomer?.fullName || guestCustomer?.name || user?.name || "",
  );

  const [phone, setPhone] = useState(
    guestCustomer?.phone || user?.phone || "",
  );

  const [profileMessage, setProfileMessage] = useState("");

  const [isProfileSuccess, setIsProfileSuccess] = useState(false);

  // =========================================================
  // PASSWORD STATE
  // =========================================================

  const [currentPassword, setCurrentPassword] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);

  const [showNewPassword, setShowNewPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordMessage, setPasswordMessage] = useState("");

  // =========================================================
  // SAVE PROFILE
  // =========================================================

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    setProfileMessage("");

    if (!name.trim()) {
      setIsProfileSuccess(false);

      setProfileMessage(
        isArabic ? "الاسم مطلوب" : "Name is required",
      );

      return;
    }

    const updatedName = name.trim();

    const updatedPhone = phone.trim();

    if (isGuestCustomer) {
      updateProfile({
        name: updatedName,
        phone: updatedPhone,

        portalData: {
          ...user.portalData,

          customer: {
            ...user.portalData.customer,
            fullName: updatedName,
            name: updatedName,
            phone: updatedPhone,
            updatedAt: new Date().toISOString(),
          },
        },
      });
    } else {
      updateProfile({
        name: updatedName,
        phone: updatedPhone,
      });

      updateCustomerAccountProfile(user?.id, {
        name: updatedName,
        phone: updatedPhone,
      });
    }

    setIsProfileSuccess(true);

    setProfileMessage(
      isArabic
        ? "تم تحديث بيانات الحساب بنجاح"
        : "Account information updated successfully",
    );
  };

  // =========================================================
  // CHANGE PASSWORD
  // =========================================================

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    setPasswordMessage("");

    if (!currentPassword) {
      setPasswordMessage(
        isArabic
          ? "أدخل كلمة المرور الحالية"
          : "Enter your current password",
      );

      return;
    }

    if (!newPassword) {
      setPasswordMessage(
        isArabic
          ? "أدخل كلمة المرور الجديدة"
          : "Enter your new password",
      );

      return;
    }

    if (newPassword.length < 6) {
      setPasswordMessage(
        isArabic
          ? "يجب أن تكون كلمة المرور الجديدة 6 أحرف على الأقل"
          : "New password must be at least 6 characters",
      );

      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage(
        isArabic
          ? "كلمتا المرور غير متطابقتين"
          : "Passwords do not match",
      );

      return;
    }

    const result = updatePassword(currentPassword, newPassword);

    if (!result?.success) {
      setPasswordMessage(
        isArabic
          ? "كلمة المرور الحالية غير صحيحة"
          : result?.message || "Unable to update password",
      );

      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setPasswordMessage(
      isArabic
        ? "تم تغيير كلمة المرور بنجاح"
        : "Password changed successfully",
    );
  };

  const isPasswordSuccess = passwordMessage.includes(
    isArabic ? "بنجاح" : "successfully",
  );

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div
      className="
        mx-auto
        w-full
        max-w-6xl
        min-w-0
        px-3
        py-5
        sm:px-6
        sm:py-7
        lg:px-8
      "
    >
      {/* PAGE HEADER */}

      <div className="mb-7 sm:mb-9">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <div
            className="
              mt-1
              h-11
              w-1
              shrink-0
              rounded-full
              bg-gradient-to-b
              from-indigo-600
              via-violet-600
              to-purple-600
              sm:h-12
            "
          />

          <div className="min-w-0">
            <h1
              className="
                text-xl
                font-bold
                tracking-tight
                sm:text-3xl
              "
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic ? "حسابي" : "My Account"}
            </h1>

            <p
              className="
                mt-2
                max-w-2xl
                text-xs
                leading-6
                sm:text-sm
              "
              style={{
                color: "var(--text-muted)",
              }}
            >
              {isArabic
                ? "إدارة معلومات حسابك وبياناتك الشخصية وإعدادات الأمان."
                : "Manage your personal information, account details and security settings."}
            </p>
          </div>
        </div>
      </div>

      {/* ACCOUNT SECTIONS */}

      <div className="space-y-5 sm:space-y-7">
        <PersonalInformationSection
          isArabic={isArabic}
          user={user}
          name={name}
          setName={setName}
          phone={phone}
          setPhone={setPhone}
          profileMessage={profileMessage}
          isProfileSuccess={isProfileSuccess}
          handleProfileSubmit={handleProfileSubmit}
        />

        <SecuritySection
          isArabic={isArabic}
          currentPassword={currentPassword}
          setCurrentPassword={setCurrentPassword}
          newPassword={newPassword}
          setNewPassword={setNewPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          showCurrentPassword={showCurrentPassword}
          setShowCurrentPassword={setShowCurrentPassword}
          showNewPassword={showNewPassword}
          setShowNewPassword={setShowNewPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
          passwordMessage={passwordMessage}
          isPasswordSuccess={isPasswordSuccess}
          handlePasswordSubmit={handlePasswordSubmit}
        />
      </div>
    </div>
  );
}