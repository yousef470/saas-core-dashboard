import {
  KeyRound,
  Lock,
} from "lucide-react";

import {
  SectionHeader,
  FieldLabel,
  PasswordInput,
  FeedbackMessage,
  PrimaryButton,
} from "./AccountUI";

export default function SecuritySection({
  isArabic,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  confirmPassword,
  setConfirmPassword,
  showCurrentPassword,
  setShowCurrentPassword,
  showNewPassword,
  setShowNewPassword,
  showConfirmPassword,
  setShowConfirmPassword,
  passwordMessage,
  isPasswordSuccess,
  handlePasswordSubmit,
}) {
  return (
    <section
      className="
        min-w-0
        overflow-hidden
        rounded-2xl
        shadow-[0_8px_35px_rgba(15,23,42,0.035)]
        sm:rounded-[28px]
      "
      style={{
        backgroundColor: "var(--bg-card)",
      }}
    >
      {/* HEADER */}

      <div className="px-4 py-5 sm:px-7 sm:py-7">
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
        className="mx-4 h-px sm:mx-7"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--border-color) 35%, transparent)",
        }}
      />

      <form onSubmit={handlePasswordSubmit} className="p-4 sm:p-7">
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">

          {/* CURRENT PASSWORD */}

          <div className="min-w-0">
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

          <div className="min-w-0">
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

          <div className="min-w-0 lg:col-span-2">
            <FieldLabel>
              {isArabic ? "تأكيد كلمة المرور" : "Confirm Password"}
            </FieldLabel>

            <div className="w-full lg:max-w-[calc(50%-12px)]">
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
        </div>

        {/* PASSWORD MESSAGE */}

        {passwordMessage && (
          <div className="mt-6">
            <FeedbackMessage
              message={passwordMessage}
              success={isPasswordSuccess}
            />
          </div>
        )}

        {/* PASSWORD ACTION */}

        <div className="mt-7 flex justify-stretch sm:justify-end">
          <PrimaryButton icon={Lock}>
            {isArabic ? "تحديث كلمة المرور" : "Change Password"}
          </PrimaryButton>
        </div>
      </form>
    </section>
  );
}