import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Save,
} from "lucide-react";

import {
  SectionHeader,
  FieldLabel,
  InputWrapper,
  FeedbackMessage,
  PrimaryButton,
} from "./AccountUI";

export default function PersonalInformationSection({
  isArabic,
  user,
  name,
  setName,
  phone,
  setPhone,
  profileMessage,
  isProfileSuccess,
  handleProfileSubmit,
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
        className="mx-4 h-px sm:mx-7"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--border-color) 35%, transparent)",
        }}
      />

      <form onSubmit={handleProfileSubmit}>
        <div className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-5 p-4 sm:gap-y-6 sm:p-7 lg:grid-cols-2">

          {/* NAME */}

          <div className="min-w-0">
            <FieldLabel>
              {isArabic ? "الاسم" : "Name"}
            </FieldLabel>

            <InputWrapper icon={User} isArabic={isArabic}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                dir={isArabic ? "rtl" : "ltr"}
                className={`
                  h-12
                  w-full
                  min-w-0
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

          <div className="min-w-0">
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
                  min-w-0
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
              className="mt-2 text-[11px] leading-5"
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

          <div className="min-w-0">
            <FieldLabel>
              {isArabic ? "رقم الهاتف" : "Phone"}
            </FieldLabel>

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
                  min-w-0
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

          <div className="min-w-0">
            <FieldLabel>
              {isArabic ? "نوع الحساب" : "Account Type"}
            </FieldLabel>

            <div
              className="
                flex
                min-h-12
                min-w-0
                flex-wrap
                items-center
                justify-between
                gap-2
                rounded-2xl
                px-3
                py-2
                sm:px-4
              "
              style={{
                backgroundColor: "var(--bg-main)",
                border:
                  "1px solid color-mix(in srgb, var(--border-color) 55%, transparent)",
              }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className="
                    flex
                    h-7
                    w-7
                    shrink-0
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
                  className="truncate text-sm font-medium capitalize"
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
                  shrink-0
                  rounded-full
                  px-3
                  py-1.5
                  text-[10px]
                  font-semibold
                  sm:text-[11px]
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
          <div className="px-4 pb-2 sm:px-7">
            <FeedbackMessage
              message={profileMessage}
              success={isProfileSuccess}
            />
          </div>
        )}

        {/* ACTION */}

        <div className="flex justify-stretch px-4 py-5 sm:justify-end sm:px-7 sm:py-6">
          <PrimaryButton icon={Save}>
            {isArabic ? "حفظ التغييرات" : "Save Changes"}
          </PrimaryButton>
        </div>
      </form>
    </section>
  );
}