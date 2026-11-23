import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Lock,
  Save,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";
import { updateCustomerAccountProfile } from "../../services/crmService";

function PasswordInput({
  value,
  onChange,
  placeholder,
  visible,
  setVisible,
  isArabic,
}) {
  return (
    <div className="relative">
      <input
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        dir={isArabic ? "rtl" : "ltr"}
        className={`
          h-12
          w-full
          rounded-2xl
          text-sm
          outline-none
          transition-all
          duration-200
          focus:ring-4
          focus:ring-indigo-500/10
          ${isArabic ? "pl-11 pr-4" : "pl-4 pr-11"}
        `}
        style={{
          backgroundColor: "var(--bg-main)",
          color: "var(--text-main)",
          border:
            "1px solid color-mix(in srgb, var(--border-color) 55%, transparent)",
        }}
      />

      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className={`
          absolute
          top-1/2
          -translate-y-1/2
          rounded-lg
          p-1.5
          transition-all
          hover:bg-slate-100
          dark:hover:bg-slate-800
          ${isArabic ? "left-3" : "right-3"}
        `}
        style={{
          color: "var(--text-muted)",
        }}
      >
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}

function SectionIcon({ icon: Icon }) {
  return (
    <div
      className="
        flex
        h-11
        w-11
        shrink-0
        items-center
        justify-center
        rounded-2xl
      "
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 14%, transparent), color-mix(in srgb, #8b5cf6 10%, transparent))",
        color: "var(--primary-color)",
      }}
    >
      <Icon size={19} strokeWidth={2} />
    </div>
  );
}

function SectionHeader({ icon, title, description }) {
  return (
    <div className="flex items-start gap-3.5">
      <SectionIcon icon={icon} />

      <div className="min-w-0">
        <h2
          className="text-[15px] font-semibold tracking-tight sm:text-base"
          style={{
            color: "var(--text-main)",
          }}
        >
          {title}
        </h2>

        <p
          className="mt-1 max-w-2xl text-[13px] leading-5"
          style={{
            color: "var(--text-muted)",
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function FieldLabel({ children }) {
  return (
    <label
      className="mb-2.5 block text-[13px] font-semibold"
      style={{
        color: "var(--text-main)",
      }}
    >
      {children}
    </label>
  );
}

function InputWrapper({ icon: Icon, children, isArabic }) {
  return (
    <div className="relative">
      <div
        className={`
          pointer-events-none
          absolute
          top-1/2
          z-10
          -translate-y-1/2
          ${isArabic ? "right-3.5" : "left-3.5"}
        `}
        style={{
          color: "var(--text-muted)",
        }}
      >
        <Icon size={17} strokeWidth={1.8} />
      </div>

      {children}
    </div>
  );
}

export default function CustomerAccount() {
  const {
    user,
    isGuest,
    updateProfile,
    updatePassword,
  } = useAuth();

  const { lang } = useTheme();

  const isArabic = lang === "ar";

  const isGuestCustomer =
    isGuest && user?.accountType === "customer";

  const guestCustomer = isGuestCustomer
    ? user?.portalData?.customer
    : null;

  // =========================================================
  // PROFILE STATE
  // =========================================================

  const [name, setName] = useState(
    guestCustomer?.fullName ||
      guestCustomer?.name ||
      user?.name ||
      ""
  );

  const [phone, setPhone] = useState(
    guestCustomer?.phone || user?.phone || ""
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
        isArabic ? "الاسم مطلوب" : "Name is required"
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
        : "Account information updated successfully"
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
          : "Enter your current password"
      );

      return;
    }

    if (!newPassword) {
      setPasswordMessage(
        isArabic
          ? "أدخل كلمة المرور الجديدة"
          : "Enter your new password"
      );

      return;
    }

    if (newPassword.length < 6) {
      setPasswordMessage(
        isArabic
          ? "يجب أن تكون كلمة المرور الجديدة 6 أحرف على الأقل"
          : "New password must be at least 6 characters"
      );

      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage(
        isArabic
          ? "كلمتا المرور غير متطابقتين"
          : "Passwords do not match"
      );

      return;
    }

    const result = updatePassword(currentPassword, newPassword);

    if (!result?.success) {
      setPasswordMessage(
        isArabic
          ? "كلمة المرور الحالية غير صحيحة"
          : result?.message || "Unable to update password"
      );

      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setPasswordMessage(
      isArabic
        ? "تم تغيير كلمة المرور بنجاح"
        : "Password changed successfully"
    );
  };

  const isPasswordSuccess = passwordMessage.includes(
    isArabic ? "بنجاح" : "successfully"
  );

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="mb-9">
        <div className="flex items-start gap-4">
          <div
            className="
              mt-1
              h-12
              w-1
              shrink-0
              rounded-full
              bg-gradient-to-b
              from-indigo-600
              via-violet-600
              to-purple-600
            "
          />

          <div>
            <div className="flex items-center gap-2">
              <h1
                className="
                  text-2xl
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
            </div>

            <p
              className="
                mt-2
                max-w-2xl
                text-sm
                leading-6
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

      <div className="space-y-7">
        {/* ===================================================
            PERSONAL INFORMATION
        =================================================== */}

        <section
          className="
            overflow-hidden
            rounded-[28px]
            shadow-[0_8px_35px_rgba(15,23,42,0.035)]
          "
          style={{
            backgroundColor: "var(--bg-card)",
          }}
        >
          {/* HEADER */}

          <div className="px-5 py-6 sm:px-7 sm:py-7">
            <SectionHeader
              icon={User}
              title={isArabic ? "المعلومات الشخصية" : "Personal Information"}
              description={
                isArabic
                  ? "حدّث البيانات الشخصية المرتبطة بحسابك."
                  : "Update the personal information associated with your account."
              }
            />
          </div>

          <div
            className="mx-5 h-px sm:mx-7"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--border-color) 35%, transparent)",
            }}
          />

          <form onSubmit={handleProfileSubmit}>
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 p-5 sm:p-7 lg:grid-cols-2">
              {/* NAME */}

              <div>
                <FieldLabel>{isArabic ? "الاسم" : "Name"}</FieldLabel>

                <InputWrapper icon={User} isArabic={isArabic}>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    dir={isArabic ? "rtl" : "ltr"}
                    className={`
                      h-12
                      w-full
                      rounded-2xl
                      text-sm
                      outline-none
                      transition-all
                      focus:ring-4
                      focus:ring-indigo-500/10
                      ${isArabic ? "pr-10 pl-4" : "pl-10 pr-4"}
                    `}
                    style={{
                      backgroundColor: "var(--bg-main)",
                      color: "var(--text-main)",
                      border:
                        "1px solid color-mix(in srgb, var(--border-color) 55%, transparent)",
                    }}
                  />
                </InputWrapper>
              </div>

              {/* EMAIL */}

              <div>
                <FieldLabel>
                  {isArabic ? "البريد الإلكتروني" : "Email"}
                </FieldLabel>

                <InputWrapper icon={Mail} isArabic={isArabic}>
                  <input
                    type="email"
                    value={user?.email || ""}
                    disabled
                    dir="ltr"
                    className="
                      h-12
                      w-full
                      cursor-not-allowed
                      rounded-2xl
                      py-3
                      pl-10
                      pr-4
                      text-sm
                      opacity-50
                    "
                    style={{
                      backgroundColor: "var(--bg-main)",
                      color: "var(--text-main)",
                      border:
                        "1px solid color-mix(in srgb, var(--border-color) 45%, transparent)",
                    }}
                  />
                </InputWrapper>

                <p
                  className="mt-2 text-[11px]"
                  style={{
                    color: "var(--text-muted)",
                  }}
                >
                  {isArabic
                    ? "البريد الإلكتروني لا يمكن تغييره."
                    : "Your email address cannot be changed."}
                </p>
              </div>

              {/* PHONE */}

              <div>
                <FieldLabel>{isArabic ? "رقم الهاتف" : "Phone"}</FieldLabel>

                <InputWrapper icon={Phone} isArabic={isArabic}>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={
                      isArabic ? "أدخل رقم الهاتف" : "Enter phone number"
                    }
                    dir={isArabic ? "rtl" : "ltr"}
                    className={`
                      h-12
                      w-full
                      rounded-2xl
                      text-sm
                      outline-none
                      transition-all
                      focus:ring-4
                      focus:ring-indigo-500/10
                      ${isArabic ? "pr-10 pl-4" : "pl-10 pr-4"}
                    `}
                    style={{
                      backgroundColor: "var(--bg-main)",
                      color: "var(--text-main)",
                      border:
                        "1px solid color-mix(in srgb, var(--border-color) 55%, transparent)",
                    }}
                  />
                </InputWrapper>
              </div>

              {/* ACCOUNT TYPE */}

              <div>
                <FieldLabel>
                  {isArabic ? "نوع الحساب" : "Account Type"}
                </FieldLabel>

                <div
                  className="
                    flex
                    h-12
                    items-center
                    justify-between
                    rounded-2xl
                    px-4
                  "
                  style={{
                    backgroundColor: "var(--bg-main)",
                    border:
                      "1px solid color-mix(in srgb, var(--border-color) 55%, transparent)",
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="
                        flex
                        h-7
                        w-7
                        items-center
                        justify-center
                        rounded-lg
                      "
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--primary-color) 10%, transparent)",
                        color: "var(--primary-color)",
                      }}
                    >
                      <ShieldCheck size={15} />
                    </div>

                    <span
                      className="text-sm font-medium capitalize"
                      style={{
                        color: "var(--text-main)",
                      }}
                    >
                      {user?.accountType === "customer"
                        ? isArabic
                          ? "عميل"
                          : "Customer"
                        : user?.accountType || "customer"}
                    </span>
                  </div>

                  <span
                    className={`
                      rounded-full
                      px-3
                      py-1.5
                      text-[11px]
                      font-semibold
                      ${
                        user?.status === "suspended"
                          ? "bg-red-500/10 text-red-500"
                          : "bg-emerald-500/10 text-emerald-500"
                      }
                    `}
                  >
                    {user?.status === "suspended"
                      ? isArabic
                        ? "موقوف"
                        : "Suspended"
                      : isArabic
                        ? "نشط"
                        : "Active"}
                  </span>
                </div>
              </div>
            </div>

            {/* PROFILE MESSAGE */}

            {profileMessage && (
              <div className="px-5 pb-2 sm:px-7">
                <div
                  className={`
                    flex
                    items-center
                    gap-2.5
                    rounded-2xl
                    px-4
                    py-3
                    text-sm
                    ${
                      isProfileSuccess
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-red-500/10 text-red-500"
                    }
                  `}
                >
                  {isProfileSuccess ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <AlertCircle size={17} />
                  )}

                  <span>{profileMessage}</span>
                </div>
              </div>
            )}

            {/* ACTION */}

            <div className="flex justify-end px-5 py-6 sm:px-7">
              <button
                type="submit"
                className="
                  flex
                  h-11
                  items-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-indigo-600
                  to-violet-600
                  px-5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-indigo-600/15
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:shadow-xl
                  hover:shadow-indigo-600/20
                  active:translate-y-0
                "
              >
                <Save size={16} />

                {isArabic ? "حفظ التغييرات" : "Save Changes"}
              </button>
            </div>
          </form>
        </section>

        {/* ===================================================
            SECURITY
        =================================================== */}

        <section
          className="
            overflow-hidden
            rounded-[28px]
            shadow-[0_8px_35px_rgba(15,23,42,0.035)]
          "
          style={{
            backgroundColor: "var(--bg-card)",
          }}
        >
          {/* HEADER */}

          <div className="px-5 py-6 sm:px-7 sm:py-7">
            <SectionHeader
              icon={KeyRound}
              title={isArabic ? "أمان الحساب" : "Security"}
              description={
                isArabic
                  ? "حافظ على أمان حسابك باستخدام كلمة مرور قوية."
                  : "Keep your account secure with a strong password."
              }
            />
          </div>

          <div
            className="mx-5 h-px sm:mx-7"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--border-color) 35%, transparent)",
            }}
          />

          <form onSubmit={handlePasswordSubmit} className="p-5 sm:p-7">
            <div className="grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2">
              {/* CURRENT PASSWORD */}

              <div>
                <FieldLabel>
                  {isArabic ? "كلمة المرور الحالية" : "Current Password"}
                </FieldLabel>

                <PasswordInput
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder={
                    isArabic
                      ? "أدخل كلمة المرور الحالية"
                      : "Enter current password"
                  }
                  visible={showCurrentPassword}
                  setVisible={setShowCurrentPassword}
                  isArabic={isArabic}
                />
              </div>

              {/* NEW PASSWORD */}

              <div>
                <FieldLabel>
                  {isArabic ? "كلمة المرور الجديدة" : "New Password"}
                </FieldLabel>

                <PasswordInput
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={
                    isArabic
                      ? "أدخل كلمة المرور الجديدة"
                      : "Enter new password"
                  }
                  visible={showNewPassword}
                  setVisible={setShowNewPassword}
                  isArabic={isArabic}
                />
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <FieldLabel>
                  {isArabic ? "تأكيد كلمة المرور" : "Confirm Password"}
                </FieldLabel>

                <PasswordInput
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={
                    isArabic
                      ? "أعد إدخال كلمة المرور الجديدة"
                      : "Confirm new password"
                  }
                  visible={showConfirmPassword}
                  setVisible={setShowConfirmPassword}
                  isArabic={isArabic}
                />
              </div>
            </div>

            {/* PASSWORD MESSAGE */}

            {passwordMessage && (
              <div className="mt-6">
                <div
                  className={`
                    flex
                    items-center
                    gap-2.5
                    rounded-2xl
                    px-4
                    py-3
                    text-sm
                    ${
                      isPasswordSuccess
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-red-500/10 text-red-500"
                    }
                  `}
                >
                  {isPasswordSuccess ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <AlertCircle size={17} />
                  )}

                  <span>{passwordMessage}</span>
                </div>
              </div>
            )}

            {/* PASSWORD ACTION */}

            <div className="mt-7 flex justify-end">
              <button
                type="submit"
                className="
                  flex
                  h-11
                  items-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-indigo-600
                  to-violet-600
                  px-5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-indigo-600/15
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:shadow-xl
                  hover:shadow-indigo-600/20
                  active:translate-y-0
                "
              >
                <Lock size={16} />

                {isArabic ? "تحديث كلمة المرور" : "Change Password"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}