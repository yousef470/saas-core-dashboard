import { useState, useEffect, useMemo, useRef } from "react";

import { motion } from "framer-motion";

import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  Edit,
  Trash2,
} from "lucide-react";

import useTheme from "../hooks/useTheme";

const defaultEvents = [
  {
    id: 1,
    title: "اجتماع الفريق",
    time: "10:00",
    type: "work",
    date: "2026-06-15",
  },
];

function Calendar() {
  const { lang, t } = useTheme();

  const [currentDate, setCurrentDate] = useState(new Date());

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("calendarEvents");
    return saved ? JSON.parse(saved) : defaultEvents;
  });

  const [editingEvent, setEditingEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [deleteEvent, setDeleteEvent] = useState(null);

  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    type: "work",
  });

  const [view, setView] = useState("month");

  const touchStartRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("calendarEvents", JSON.stringify(events));
  }, [events]);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const today = new Date();

  const todayString = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const [selectedDate, setSelectedDate] = useState(todayString);

  const getDefaultSelectedDate = (date) => {
    const now = new Date();

    const isCurrentMonth =
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    const day = isCurrentMonth ? now.getDate() : 1;

    return `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const changeMonth = (direction) => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + direction,
      1
    );

    setCurrentDate(newDate);
    setSelectedDate(getDefaultSelectedDate(newDate));
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;

    const touch = e.changedTouches[0];

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    touchStartRef.current = null;

    if (
      Math.abs(deltaX) < 60 ||
      Math.abs(deltaX) < Math.abs(deltaY) * 1.3
    ) {
      return;
    }

    changeMonth(deltaX > 0 ? -1 : 1);
  };

  const stats = useMemo(() => {
    return {
      total: events.length,
      today: events.filter((e) => e.date === todayString).length,
      work: events.filter((e) => e.type === "work").length,
      meeting: events.filter((e) => e.type === "meeting").length,
      personal: events.filter((e) => e.type === "personal").length,
    };
  }, [events, todayString]);

  const selectedEvents = useMemo(() => {
    return events.filter((event) => event.date === selectedDate);
  }, [events, selectedDate]);

  const weekDates = useMemo(() => {
    const selected = new Date(selectedDate);
    const day = selected.getDay();

    const start = new Date(selected);
    start.setDate(selected.getDate() - day);

    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [selectedDate]);

  const handleSaveEdit = () => {
    setEvents(
      events.map((event) =>
        event.id === editingEvent.id ? editingEvent : event
      )
    );

    setEditingEvent(null);
  };

  const getEventColor = (type) => {
    switch (type) {
      case "work":
        return "bg-indigo-500";

      case "meeting":
        return "bg-emerald-500";

      case "personal":
        return "bg-orange-500";

      case "holiday":
        return "bg-pink-500";

      default:
        return "bg-slate-500";
    }
  };

  function getEventLabel(type) {
    switch (type) {
      case "work":
        return t.calendarPage.types.work;

      case "meeting":
        return t.calendarPage.types.meeting;

      case "personal":
        return t.calendarPage.types.personal;

      case "holiday":
        return t.calendarPage.types.holiday;

      default:
        return type;
    }
  }

  const eventInputClass =
    "w-full min-w-0 h-11 px-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500";

  const modalOverlayClass =
    "fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-3 sm:p-5";

  const modalClass =
    "w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl shadow-black/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6";

  const cancelButtonClass =
    "flex-1 min-w-0 min-h-11 px-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all";

  const primaryButtonClass =
    "flex-1 min-w-0 min-h-11 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-lg shadow-indigo-500/30";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-6 sm:pb-10 min-w-0 w-full"
    >
      <div className="space-y-5 sm:space-y-8 min-w-0">

        {/* Header */}
        <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-4 sm:gap-5 bg-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 backdrop-blur-xl min-w-0">

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 min-w-0 w-full xl:w-auto">
            <div className="p-3 bg-indigo-500 rounded-2xl text-white w-fit shrink-0">
              <CalendarIcon size={24} />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-black break-words">
                {t.calendarPage.title}
              </h1>

              <p className="text-sm text-slate-400 mt-1">
                {currentDate.toLocaleDateString(
                  lang === "ar" ? "ar-EG" : "en-US",
                  {
                    month: "long",
                    year: "numeric",
                  }
                )}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs sm:text-sm">
                <span className="slate font-semibold">
                  {stats.total} Events
                </span>

                <span className="text-emerald-500 font-semibold">
                  {stats.today} Today
                </span>
              </div>
            </div>
          </div>

          {/* Month Navigation */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 bg-white/5 p-2 rounded-2xl border border-white/5 w-full sm:w-fit">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all shrink-0"
            >
              <ChevronLeft size={20} />
            </button>

            <span className="font-bold px-2 sm:px-4 text-sm sm:text-base whitespace-nowrap">
              {lang === "ar" ? "الشهر" : "Month"}
            </span>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all shrink-0"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowEventModal(true)}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white w-full xl:w-auto px-5 sm:px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95 text-sm sm:text-base shrink-0"
          >
            <Plus size={20} />
            {t.calendarPage.newEvent}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3 sm:p-5 rounded-2xl bg-white/5 border border-white/10 min-w-0">
            <h3 className="text-xs sm:text-sm text-slate-400">
              {t.calendarPage.stats.total}
            </h3>

            <p className="text-2xl sm:text-3xl font-black mt-2">
              {stats.total}
            </p>
          </div>

          <div className="p-3 sm:p-5 rounded-2xl bg-white/5 border border-white/10 min-w-0">
            <h3 className="text-xs sm:text-sm text-slate-400">
              {t.calendarPage.stats.work}
            </h3>

            <p className="text-2xl sm:text-3xl font-black mt-2">
              {stats.work}
            </p>
          </div>

          <div className="p-3 sm:p-5 rounded-2xl bg-white/5 border border-white/10 min-w-0">
            <h3 className="text-xs sm:text-sm text-slate-400">
              {t.calendarPage.stats.meetings}
            </h3>

            <p className="text-2xl sm:text-3xl font-black mt-2">
              {stats.meeting}
            </p>
          </div>

          <div className="p-3 sm:p-5 rounded-2xl bg-white/5 border border-white/10 min-w-0">
            <h3 className="text-xs sm:text-sm text-slate-400">
              {t.calendarPage.stats.personal}
            </h3>

            <p className="text-2xl sm:text-3xl font-black mt-2">
              {stats.personal}
            </p>
          </div>
        </div>

        {/* View Tabs */}
        <div className="w-full min-w-0 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/5 border border-white/10 rounded-2xl p-1.5 sm:p-2 w-max min-w-full sm:min-w-0 sm:w-fit">
            {[
              {
                id: "month",
                label: t.calendarPage.views.month,
              },
              {
                id: "week",
                label: t.calendarPage.views.week,
              },
              {
                id: "day",
                label: t.calendarPage.views.day,
              },
              {
                id: "agenda",
                label: t.calendarPage.views.agenda,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`px-3 sm:px-4 py-2.5 rounded-xl font-semibold transition-all text-xs sm:text-sm whitespace-nowrap ${
                  view === tab.id
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Month View */}
        {view === "month" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 sm:gap-8 min-w-0">

            {/* Calendar Grid */}
            <div
              className="lg:col-span-3 bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-[2.5rem] p-2.5 sm:p-5 lg:p-6 backdrop-blur-xl min-w-0"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-3 sm:mb-4">
                {["ح", "ن", "ث", "ر", "خ", "ج", "س"].map((day) => (
                  <div
                    key={day}
                    className="text-center text-[10px] sm:text-xs font-black text-slate-500 py-2 uppercase tracking-widest min-w-0"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {[...Array(daysInMonth)].map((_, i) => {
                  const dayNumber = i + 1;

                  const dateString = `${currentDate.getFullYear()}-${String(
                    currentDate.getMonth() + 1
                  ).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;

                  const isSelected = selectedDate === dateString;

                  const dayEvents = events.filter(
                    (event) => event.date === dateString
                  );

                  const isToday = dateString === todayString;

                  return (
                    <div
                      key={i}
                      onClick={() => setSelectedDate(dateString)}
                      className={`h-28 sm:h-36 lg:h-40 border border-white/5 rounded-lg sm:rounded-2xl p-1 sm:p-2 lg:p-3 transition-all hover:bg-indigo-500/5 cursor-pointer group min-w-0 overflow-hidden ${
                        isSelected
                          ? "bg-indigo-600 ring-1 sm:ring-2 ring-indigo-500/20 text-white"
                          : ""
                      } ${
                        isToday
                          ? "ring-2 ring-emerald-500"
                          : ""
                      }`}
                    >
                      <span className="font-bold text-[11px] sm:text-sm">
                        {dayNumber}
                      </span>

                      <div className="mt-1 sm:mt-2 space-y-1 overflow-hidden">
                        {dayEvents.slice(0, 2).map((event) => (
                          <div
                            key={event.id}
                            className={`text-[7px] sm:text-[10px] px-0.5 sm:px-1 py-1 rounded-md text-white truncate ${getEventColor(
                              event.type
                            )}`}
                          >
                            {event.title}
                          </div>
                        ))}

                        {dayEvents.length > 2 && (
                          <div className="text-[8px] sm:text-[10px] slate font-semibold truncate">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar Events */}
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold px-1 sm:px-2 break-words">
                {t.calendarPage.eventsFor} {selectedDate}
              </h3>

              {selectedEvents.length === 0 && (
                <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-center text-slate-400 text-sm">
                  {t.calendarPage.noEvents}
                </div>
              )}

              {selectedEvents.map((event) => (
                <div
                  key={event.id}
                  className="group p-4 sm:p-5 bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-3xl hover:border-indigo-500/50 transition-all backdrop-blur-md min-w-0"
                >
                  <div className="flex justify-between items-start gap-3 mb-3">
                    <div
                      className={`w-2 h-10 rounded-full shrink-0 ${getEventColor(
                        event.type
                      )}`}
                    />

                    <div className="flex gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingEvent(event)}
                        className="p-1 hover:bg-indigo-500/10 rounded-lg transition"
                      >
                        <Edit size={16} className="text-indigo-500" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteEvent(event)}
                        className="p-1 hover:bg-red-500/10 rounded-lg transition"
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </button>
                    </div>
                  </div>

                  <h4 className="font-bold mb-2 break-words">
                    {event.title}
                  </h4>

                  <div className="flex flex-col gap-2 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <Clock size={12} className="shrink-0" />
                      {event.time}
                    </div>

                    <div
                      className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] text-white w-fit ${getEventColor(
                        event.type
                      )}`}
                    >
                      {getEventLabel(event.type)}
                    </div>

                    <div>{event.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Week View */}
        {view === "week" && (
          <div className="bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-[2.5rem] p-3 sm:p-5 lg:p-6 backdrop-blur-xl space-y-4 sm:space-y-6 min-w-0">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
              <h2 className="text-lg sm:text-xl font-black tracking-normal">
                {t.calendarPage.weeklySchedule}
              </h2>

              <span className="text-xs font-semibold px-3 py-1.5 bg-slate-200/40 dark:bg-slate-700/30 text-indigo-400 rounded-full border border-indigo-500/20 w-fit">
                {t.calendarPage.sevenDaysView}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-3 sm:gap-4">
              {weekDates.map((date) => {
                const dateString = `${date.getFullYear()}-${String(
                  date.getMonth() + 1
                ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

                const dayEvents = events.filter(
                  (event) => event.date === dateString
                );

                const isSelectedDay = selectedDate === dateString;
                const isCurrentDay = dateString === todayString;

                const dayName = date.toLocaleDateString(
                  lang === "ar" ? "ar-EG" : "en-US",
                  {
                    weekday: "short",
                  }
                );

                return (
                  <div
                    key={dateString}
                    onClick={() => setSelectedDate(dateString)}
                    className={`group relative flex flex-col rounded-2xl sm:rounded-3xl p-3 sm:p-4 min-h-[220px] sm:min-h-[280px] transition-all duration-300 cursor-pointer border backdrop-blur-md min-w-0 ${
                      isSelectedDay
                        ? "bg-indigo-600/10 border-indigo-500 shadow-lg shadow-indigo-500/5 ring-1 ring-indigo-500"
                        : "bg-white/5 border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/20 hover:bg-white/10"
                    } ${
                      isCurrentDay
                        ? "ring-2 ring-emerald-500/50 border-emerald-500"
                        : ""
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2 mb-4 pb-2 border-b border-slate-200 dark:border-white/5">
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`text-xs font-bold tracking-wider uppercase ${
                            isSelectedDay
                              ? "text-indigo-400"
                              : "text-slate-400"
                          }`}
                        >
                          {dayName}
                        </span>

                        <span className="text-lg font-black mt-0.5">
                          {date.getDate()}
                        </span>
                      </div>

                      {dayEvents.length > 0 && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                            isSelectedDay
                              ? "bg-indigo-500 text-white"
                              : "bg-white/10 text-slate-300"
                          }`}
                        >
                          {dayEvents.length}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[180px] scrollbar-none">
                      {dayEvents.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-8 opacity-40 group-hover:opacity-60 transition-opacity">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mb-1" />

                          <span className="text-[10px] font-medium tracking-wide">
                            {t.calendarPage.noEvents}
                          </span>
                        </div>
                      ) : (
                        dayEvents.map((event) => (
                          <div
                            key={event.id}
                            className={`p-2.5 rounded-xl sm:rounded-2xl text-xs text-white border transition-all duration-200 hover:scale-[1.02] flex flex-col gap-1 shadow-sm ${getEventColor(
                              event.type
                            )} bg-opacity-20 backdrop-blur-sm border-white/10 hover:bg-opacity-30`}
                          >
                            <div className="font-black truncate tracking-normal">
                              {event.title}
                            </div>

                            <div className="flex items-center gap-1 text-[10px] opacity-80 font-medium">
                              <Clock size={10} />
                              {event.time}
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {isCurrentDay && (
                      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-emerald-500 rounded-full shadow-md shadow-emerald-500" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Day View */}
        {view === "day" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 min-w-0">
            <h2 className="text-lg sm:text-2xl font-semibold mb-5 sm:mb-6 break-words">
              {selectedDate}
            </h2>

            <div className="space-y-3">
              {selectedEvents.length === 0 && (
                <div className="text-slate-400 text-sm sm:text-base">
                  {t.calendarPage.noEvents}
                </div>
              )}

              {selectedEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 min-w-0"
                >
                  <div className="font-bold break-words">
                    {event.title}
                  </div>

                  <div className="text-sm text-slate-400 mt-1">
                    {event.time}
                  </div>

                  <div
                    className={`mt-2 inline-flex px-2 py-1 rounded-full text-xs text-white ${getEventColor(
                      event.type
                    )}`}
                  >
                    {getEventLabel(event.type)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Agenda View */}
        {view === "agenda" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 min-w-0">
            <h2 className="text-xl sm:text-2xl font-semibold mb-5 sm:mb-6">
              {t.calendarPage.agenda}
            </h2>

            {[...events]
              .sort(
                (a, b) =>
                  new Date(`${a.date}T${a.time}`) -
                  new Date(`${b.date}T${b.time}`)
              )
              .map((event) => (
                <div
                  key={event.id}
                  className="mb-3 sm:mb-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 min-w-0"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2">
                    <h3 className="font-bold break-words min-w-0">
                      {event.title}
                    </h3>

                    <span
                      className={`px-2 py-1 rounded-full text-xs text-white w-fit shrink-0 ${getEventColor(
                        event.type
                      )}`}
                    >
                      {getEventLabel(event.type)}
                    </span>
                  </div>

                  <div className="text-sm text-slate-400 break-words">
                    📅 {event.date}
                  </div>

                  <div className="text-sm text-slate-400 mt-1">
                    ⏰ {event.time}
                  </div>
                </div>
              ))}

            {events.length === 0 && (
              <div className="text-center py-10 sm:py-16">
                <CalendarIcon
                  size={40}
                  className="mx-auto mb-4 text-slate-400 sm:w-12 sm:h-12"
                />

                <h3 className="font-bold text-base sm:text-lg">
                  {t.calendarPage.noEventsYet}
                </h3>

                <p className="text-slate-500 mt-2 text-sm">
                  {t.calendarPage.createFirstEvent}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Event Modal */}
      {editingEvent && (
        <div className={modalOverlayClass}>
          <div className={modalClass}>
            <h2 className="text-lg sm:text-xl font-bold mb-5">
              {t.calendarPage.editEvent}
            </h2>

            <div className="space-y-3 sm:space-y-4">
              <input
                value={editingEvent.title}
                onChange={(e) =>
                  setEditingEvent({
                    ...editingEvent,
                    title: e.target.value,
                  })
                }
                className={eventInputClass}
              />

              <input
                type="date"
                value={editingEvent.date}
                onChange={(e) =>
                  setEditingEvent({
                    ...editingEvent,
                    date: e.target.value,
                  })
                }
                className={eventInputClass}
              />

              <input
                type="time"
                value={editingEvent.time}
                onChange={(e) =>
                  setEditingEvent({
                    ...editingEvent,
                    time: e.target.value,
                  })
                }
                className={eventInputClass}
              />

              <select
                value={editingEvent.type}
                onChange={(e) =>
                  setEditingEvent({
                    ...editingEvent,
                    type: e.target.value,
                  })
                }
                className={eventInputClass}
              >
                <option value="work">
                  💼 {t.calendarPage.stats.work}
                </option>

                <option value="meeting">
                  📅 {t.calendarPage.types.meeting}
                </option>

                <option value="personal">
                  🏠 {t.calendarPage.types.personal}
                </option>

                <option value="holiday">
                  🎉 {t.calendarPage.types.holiday}
                </option>
              </select>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 mt-5 sm:mt-6">
              <button
                type="button"
                onClick={() => setEditingEvent(null)}
                className={cancelButtonClass}
              >
                {t.common.cancel}
              </button>

              <button
                type="button"
                onClick={handleSaveEdit}
                className={primaryButtonClass}
              >
                {t.common.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Event Modal */}
      {showEventModal && (
        <div className={modalOverlayClass}>
          <div className={modalClass}>
            <h2 className="text-lg sm:text-xl font-bold mb-5">
              {t.calendarPage.newEvent}
            </h2>

            <div className="space-y-3 sm:space-y-4">
              <input
                placeholder={t.calendarPage.eventTitle}
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({
                    ...newEvent,
                    title: e.target.value,
                  })
                }
                className={eventInputClass}
              />

              <input
                type="date"
                value={newEvent.date}
                onChange={(e) =>
                  setNewEvent({
                    ...newEvent,
                    date: e.target.value,
                  })
                }
                className={eventInputClass}
              />

              <input
                type="time"
                value={newEvent.time}
                onChange={(e) =>
                  setNewEvent({
                    ...newEvent,
                    time: e.target.value,
                  })
                }
                className={eventInputClass}
              />

              <select
                value={newEvent.type}
                onChange={(e) =>
                  setNewEvent({
                    ...newEvent,
                    type: e.target.value,
                  })
                }
                className={eventInputClass}
              >
                <option value="work">
                  💼 {t.calendarPage.stats.work}
                </option>

                <option value="meeting">
                  📅 {t.calendarPage.types.meeting}
                </option>

                <option value="personal">
                  🏠 {t.calendarPage.types.personal}
                </option>

                <option value="holiday">
                  🎉 {t.calendarPage.types.holiday}
                </option>
              </select>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 mt-5 sm:mt-6">
              <button
                type="button"
                onClick={() => setShowEventModal(false)}
                className={cancelButtonClass}
              >
                {t.common.cancel}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (
                    !newEvent.title.trim() ||
                    !newEvent.date ||
                    !newEvent.time
                  ) {
                    alert(t.calendarPage.alerts.fillFields);
                    return;
                  }

                  const eventDateTime = new Date(
                    `${newEvent.date}T${newEvent.time}`
                  );

                  if (eventDateTime < new Date()) {
                    alert(t.calendarPage.alerts.pastEvent);
                    return;
                  }

                  const event = {
                    id: Date.now(),
                    title: newEvent.title,
                    date: newEvent.date,
                    time: newEvent.time,
                    type: newEvent.type,
                  };

                  setEvents([...events, event]);
                  setShowEventModal(false);

                  setNewEvent({
                    title: "",
                    date: "",
                    time: "",
                    type: "work",
                  });
                }}
                className={primaryButtonClass}
              >
                {t.common.create}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteEvent && (
        <div className={modalOverlayClass}>
          <div className="w-full max-w-sm max-h-[90dvh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl">
            <h2 className="text-lg sm:text-xl font-bold mb-3">
              {t.calendarPage.deleteEvent}
            </h2>

            <p className="text-slate-500 mb-6 text-sm sm:text-base break-words">
              {t.calendarPage.confirmDelete}{" "}
              <strong>{deleteEvent.title}</strong>?
            </p>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setDeleteEvent(null)}
                className={cancelButtonClass}
              >
                {t.common.cancel}
              </button>

              <button
                type="button"
                onClick={() => {
                  setEvents(
                    events.filter((e) => e.id !== deleteEvent.id)
                  );

                  setDeleteEvent(null);
                }}
                className="flex-1 min-w-0 min-h-11 px-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all"
              >
                {t.common.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Calendar;