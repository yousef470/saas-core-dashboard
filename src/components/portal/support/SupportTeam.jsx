import { Headphones, Users } from "lucide-react";

import SupportTeamCard from "./SupportTeamCard";

function SupportTeam({
  isArabic,
  supportTeam = [],
  selectedEmployeeId,
  onSelectEmployee,
  getUnreadCount,
}) {
  return (
    <section
      className="
        min-w-0
        rounded-3xl
        border
        border-slate-200/70
        p-4
        dark:border-slate-800
        sm:p-6
      "
      style={{
        background: "var(--bg-card)",
        boxShadow:
          "0 10px 35px rgba(15, 23, 42, 0.04)",
      }}
    >
      <div
        className="
          flex
          min-w-0
          flex-col
          gap-3
          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:gap-4
        "
      >
        <div
          className="
            flex
            min-w-0
            items-start
            gap-3
          "
        >
          <div
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-slate-100
              dark:bg-slate-800
              sm:h-11
              sm:w-11
            "
          >
            <Headphones
              size={20}
              style={{
                color: "var(--primary-color)",
              }}
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2
              className="
                text-base
                font-bold
                sm:text-lg
              "
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic ? "فريق الدعم" : "Support Team"}
            </h2>

            <p
              className="
                mt-1
                max-w-2xl
                text-xs
                leading-6
                text-slate-500
                dark:text-slate-400
                sm:text-sm
              "
            >
              {isArabic
                ? "تواصل مباشرة مع المالك أو أحد أعضاء فريق الدعم المعين لحسابك."
                : "Chat directly with the owner or a member of your assigned support team."}
            </p>
          </div>
        </div>

        <div
          className="
            inline-flex
            w-fit
            shrink-0
            items-center
            gap-2
            rounded-xl
            bg-slate-100
            px-3
            py-2
            text-xs
            font-semibold
            text-slate-600
            dark:bg-slate-800
            dark:text-slate-300
          "
        >
          <Users size={15} />

          <span>{supportTeam.length}</span>

          <span>
            {isArabic
              ? "أعضاء"
              : supportTeam.length === 1
                ? "member"
                : "members"}
          </span>
        </div>
      </div>

      {supportTeam.length === 0 ? (
        <div
          className="
            mt-5
            rounded-2xl
            border
            border-dashed
            border-slate-200
            px-4
            py-8
            text-center
            dark:border-slate-700
            sm:px-5
            sm:py-10
          "
        >
          <div
            className="
              mx-auto
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-slate-100
              dark:bg-slate-800
            "
          >
            <Headphones
              size={19}
              className="
                text-slate-400
                dark:text-slate-500
              "
            />
          </div>

          <p
            className="
              mt-3
              text-sm
              font-semibold
            "
            style={{
              color: "var(--text-main)",
            }}
          >
            {isArabic
              ? "لا يوجد فريق دعم معين حاليًا."
              : "No support team is assigned yet."}
          </p>

          <p
            className="
              mt-1
              text-xs
              leading-5
              text-slate-500
              dark:text-slate-400
            "
          >
            {isArabic
              ? "يمكنك العودة لاحقًا للتواصل مع فريق الدعم."
              : "Please check back later to contact your support team."}
          </p>
        </div>
      ) : (
        <div
          className="
            mt-4
            grid
            min-w-0
            grid-cols-1
            gap-3
            sm:mt-5
            sm:grid-cols-2
            sm:gap-4
            2xl:grid-cols-3
          "
        >
          {supportTeam.map((employee) => (
            <SupportTeamCard
              key={employee.id}
              employee={employee}
              isArabic={isArabic}
              unreadCount={getUnreadCount(employee.id)}
              isSelected={
                String(selectedEmployeeId) ===
                String(employee.id)
              }
              onClick={() =>
                onSelectEmployee(employee.id)
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default SupportTeam;