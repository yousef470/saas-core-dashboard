
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";
import useTheme from "../../../hooks/useTheme";
import {
  getJobTitles,
  addJobTitle,
  updateJobTitle,
  deleteJobTitle,
} from "../../../services/jobTitleService";

function JobTitlesSettings() {
  const { t } = useTheme();

  const [jobTitles, setJobTitles] = useState(() =>
  getJobTitles()
);
  const [newTitle, setNewTitle] = useState("");
  const [editingTitle, setEditingTitle] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [error, setError] = useState("");

useEffect(() => {
  const handleUpdate = () => {
    setJobTitles(getJobTitles());
  };

  window.addEventListener("jobTitlesUpdated", handleUpdate);

  return () => {
    window.removeEventListener(
      "jobTitlesUpdated",
      handleUpdate
    );
  };
}, []);

  const handleAdd = () => {
    setError("");

    const result = addJobTitle(newTitle);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setJobTitles(result.titles);
    setNewTitle("");
  };

  const startEdit = (title) => {
    setError("");
    setEditingTitle(title);
    setEditingValue(title);
  };

  const cancelEdit = () => {
    setEditingTitle(null);
    setEditingValue("");
    setError("");
  };

  const handleEdit = () => {
    setError("");

    const result = updateJobTitle(
      editingTitle,
      editingValue
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    setJobTitles(result.titles);
    cancelEdit();
  };

  const handleDelete = (title) => {
    setError("");

    const confirmed = window.confirm(
      `${t.settingsPage.jobTitles?.deleteConfirm || "Delete this job title?"}\n\n${title}`
    );

    if (!confirmed) return;

    const result = deleteJobTitle(title);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setJobTitles(result.titles);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <BriefcaseBusiness size={22} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              {t.settingsPage.jobTitles?.title || "Job Titles"}
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {t.settingsPage.jobTitles?.description ||
                "Manage the job titles available throughout your dashboard."}
            </p>
          </div>
        </div>
      </div>

      {/* Add Job Title */}
      <div
        className="p-5 rounded-3xl border"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => {
              setNewTitle(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAdd();
              }
            }}
            placeholder={
              t.settingsPage.jobTitles?.placeholder ||
              "Enter a job title..."
            }
            className="flex-1 h-12 px-4 rounded-xl border bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/20"
            style={{
              borderColor: "var(--border)",
            }}
          />

          <button
            type="button"
            onClick={handleAdd}
            className="h-12 px-5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
          >
            <Plus size={18} />

            {t.settingsPage.jobTitles?.add ||
              "Add Job Title"}
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-500 mt-3">
            {error}
          </p>
        )}
      </div>

      {/* Job Titles List */}
      <div
        className="rounded-3xl border overflow-hidden"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="px-6 py-4 border-b text-xs font-bold uppercase tracking-wider text-slate-500"
          style={{
            borderColor: "var(--border)",
          }}
        >
          {t.settingsPage.jobTitles?.listTitle ||
            "Available Job Titles"}
        </div>

        {jobTitles.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <BriefcaseBusiness
              size={36}
              className="mx-auto text-slate-300 dark:text-slate-700"
            />

            <p className="mt-3 font-semibold text-slate-600 dark:text-slate-300">
              {t.settingsPage.jobTitles?.empty ||
                "No job titles available."}
            </p>
          </div>
        ) : (
          <div>
            {jobTitles.map((title) => {
              const isEditing = editingTitle === title;

              return (
                <div
                  key={title}
                  className="px-6 py-4 border-b last:border-b-0 flex items-center justify-between gap-4"
                  style={{
                    borderColor: "var(--border)",
                  }}
                >
                  {isEditing ? (
                    <div className="flex-1 flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={editingValue}
                        onChange={(e) => {
                          setEditingValue(e.target.value);
                          setError("");
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleEdit();
                          }

                          if (e.key === "Escape") {
                            cancelEdit();
                          }
                        }}
                        autoFocus
                        className="flex-1 h-11 px-4 rounded-xl border bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-indigo-500/20"
                        style={{
                          borderColor: "var(--border)",
                        }}
                      />

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleEdit}
                          className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition"
                          title={
                            t.settingsPage.jobTitles?.save ||
                            "Save"
                          }
                        >
                          <Check size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center"
                          title={
                            t.settingsPage.jobTitles?.cancel ||
                            "Cancel"
                          }
                        >
                          <X size={17} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 shrink-0">
                          <BriefcaseBusiness size={18} />
                        </div>

                        <p className="font-semibold truncate">
                          {title}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(title)}
                          className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600 hover:bg-indigo-500/10 transition flex items-center justify-center"
                          title={
                            t.settingsPage.jobTitles?.edit ||
                            "Edit"
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(title)}
                          className="w-10 h-10 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/10 transition flex items-center justify-center"
                          title={
                            t.settingsPage.jobTitles?.delete ||
                            "Delete"
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      {/* Info */}
      <div className="p-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/5">
        <p className="text-sm font-semibold text-indigo-500">
          {t.settingsPage.jobTitles?.infoTitle ||
            "About Job Titles"}
        </p>

        <p className="text-xs text-slate-500 mt-1">
          {t.settingsPage.jobTitles?.infoDescription ||
            "Changing or deleting a job title does not change the saved job title of existing employees."}
        </p>
      </div>
    </div>
  );
}

export default JobTitlesSettings;

