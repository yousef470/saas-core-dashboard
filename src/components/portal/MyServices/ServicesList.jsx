import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CreditCard,
  Package,
} from "lucide-react";

import StatusBadge from "./StatusBadge";
import DetailItem from "./DetailItem";
import DateItem from "./DateItem";
import NotesBox from "./NotesBox";
import EmptyState from "./EmptyState";

export default function ServicesList({ services, isArabic }) {
  if (!services.length) {
    return (
      <EmptyState
        icon={<Package size={30} />}
        title={isArabic ? "لا توجد خدمات" : "No Services"}
        description={
          isArabic
            ? "لا توجد خدمات مرتبطة بحسابك حاليًا."
            : "There are currently no services assigned to your account."
        }
      />
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-2">
      {services.map((service, index) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="
            min-w-0 overflow-hidden
            rounded-3xl
            border border-slate-200
            bg-white
            p-4 sm:p-6
            shadow-sm
            dark:border-slate-800
            dark:bg-slate-900
          "
        >
          <div className="flex min-w-0 flex-col gap-4">
            {/* Header */}

            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div
                  className="
                    flex h-10 w-10 sm:h-11 sm:w-11 shrink-0
                    items-center justify-center
                    rounded-2xl
                    bg-indigo-100
                    text-indigo-600
                    dark:bg-indigo-500/10
                    dark:text-indigo-400
                  "
                >
                  <BriefcaseBusiness size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {service.name ||
                      (isArabic ? "خدمة بدون اسم" : "Unnamed Service")}
                  </h3>

                  {service.description && (
                    <p className="mt-1 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {service.description}
                    </p>
                  )}
                </div>
              </div>

              <StatusBadge
                status={service.status}
                isArabic={isArabic}
              />
            </div>

            {/* Details */}

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
              <DetailItem
                icon={<CreditCard size={17} />}
                label={isArabic ? "السعر" : "Price"}
                value={`$${Number(service.price || 0).toLocaleString()}`}
              />

              <DateItem
                date={service.startDate}
                label={isArabic ? "تاريخ البداية" : "Start Date"}
                isArabic={isArabic}
              />

              <DateItem
                date={service.endDate}
                label={isArabic ? "تاريخ النهاية" : "End Date"}
                isArabic={isArabic}
              />
            </div>

            {/* Notes */}

            {service.notes && (
              <NotesBox
                notes={service.notes}
                isArabic={isArabic}
              />
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}