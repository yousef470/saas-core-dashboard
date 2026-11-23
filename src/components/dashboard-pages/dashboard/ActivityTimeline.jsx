function ActivityTimeline({ t, activities, formatTime }) {
  const getActivityAction = (action) => {
    const activityLabels = {
      newOrder: t.dashboardPage.activityNewOrder,
      withdrawal: t.dashboardPage.activityWithdrawal,
      newCustomer: t.dashboardPage.activityNewCustomer,
      employeeAdded: t.dashboardPage.activityEmployeeAdded,
    };

    return activityLabels[action] || action;
  };

  return (
    <div
      className="
        h-[360px] sm:h-[380px]
        flex flex-col
        p-5 sm:p-6
        rounded-2xl sm:rounded-3xl
        border backdrop-blur-xl
        overflow-hidden
      "
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      {/* Header */}
      <h2 className="text-lg sm:text-xl font-bold mb-5 shrink-0">
        {t.dashboardPage.activityTimeline}
      </h2>

      {/* Activities List */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden hide-scrollbar pe-2">
        {activities.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-500 text-sm">
            {t.dashboardPage.noActivity}
          </div>
        ) : (
          <div className="space-y-6 relative">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-3 sm:gap-4 relative"
              >
                {/* Timeline Indicator */}
                <div className="flex flex-col items-center shrink-0 relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 z-10 mt-1" />

                  {index !== activities.length - 1 && (
                    <div
                      className="w-[1.5px] absolute top-3 bottom-[-28px] bg-slate-200 dark:bg-slate-800"
                      style={{
                        insetInlineStart: "4px",
                      }}
                    />
                  )}
                </div>

                {/* Activity Content */}
                <div className="flex-1 min-w-0 text-xs sm:text-sm">
                  <p className="font-semibold text-slate-900 dark:text-white break-words">
                    {getActivityAction(activity.action)}
                  </p>

                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 leading-relaxed break-words">
                    {activity.description}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-1 font-medium">
                    {formatTime(activity.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityTimeline;