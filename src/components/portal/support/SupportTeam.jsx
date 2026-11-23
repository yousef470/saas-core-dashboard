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
        rounded-3xl
        border
        border-slate-200/70
        p-5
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
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
          sm:justify-between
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
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-slate-100
              dark:bg-slate-800
            "
          >
            <Headphones
              size={20}
              style={{
                color:
                  "var(--primary-color)",
              }}
            />
          </div>

          <div className="min-w-0">
            <h2
              className="
                text-lg
                font-bold
              "
              style={{
                color:
                  "var(--text-main)",
              }}
            >
              {isArabic
                ? "فريق الدعم"
                : "Support Team"}
            </h2>

            <p
              className="
                mt-1
                text-sm
                leading-6
                text-slate-500
                dark:text-slate-400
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

          <span>
            {supportTeam.length}
          </span>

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
            px-5
            py-10
            text-center
            dark:border-slate-700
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
              color:
                "var(--text-main)",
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
            mt-5
            grid
            grid-cols-1
            gap-4
            md:grid-cols-2
            xl:grid-cols-3
            2xl:grid-cols-4
          "
        >
          {supportTeam.map(
            (employee) => (
              <SupportTeamCard
                key={employee.id}
                employee={employee}
                isArabic={isArabic}
                unreadCount={getUnreadCount(
                  employee.id,
                )}
                isSelected={
                  String(
                    selectedEmployeeId,
                  ) ===
                  String(
                    employee.id,
                  )
                }
                onClick={() =>
                  onSelectEmployee(
                    employee.id,
                  )
                }
              />
            ),
          )}
        </div>
      )}
    </section>
  );
}

export default SupportTeam;