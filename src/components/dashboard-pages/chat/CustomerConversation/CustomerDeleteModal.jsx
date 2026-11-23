import { Trash2 } from "lucide-react";

function CustomerDeleteModal({
  messageToDelete,
  lang,
  t,
  onCancel,
  onConfirm,
}) {
  if (!messageToDelete) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4"
      onMouseDown={onCancel}
    >
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        onMouseDown={(event) => event.stopPropagation()}
        className="
          w-full
          max-w-sm
          rounded-3xl
          border
          border-slate-200
          dark:border-slate-700
          bg-white
          dark:bg-slate-900
          shadow-2xl
          p-5
        "
      >
        <div className="flex items-start gap-3">
          <div
            className="
              w-11
              h-11
              shrink-0
              rounded-2xl
              flex
              items-center
              justify-center
              bg-red-50
              dark:bg-red-950/30
              text-red-600
              dark:text-red-400
            "
          >
            <Trash2 size={20} />
          </div>

          <div className="min-w-0">
            <h3
              className="
                text-sm
                font-bold
                text-slate-900
                dark:text-white
              "
            >
              {t?.chatPage?.deleteMessageTitle ||
                (lang === "ar"
                  ? "حذف الرسالة"
                  : "Delete Message")}
            </h3>

            <p
              className="
                mt-1.5
                text-xs
                leading-5
                text-slate-500
                dark:text-slate-400
              "
            >
              {t?.chatPage?.deleteMessageDescription ||
                t?.chatPage?.confirmDelete ||
                (lang === "ar"
                  ? "هل أنت متأكد أنك تريد حذف هذه الرسالة؟ لا يمكن التراجع عن هذا الإجراء."
                  : "Are you sure you want to delete this message? This action cannot be undone.")}
            </p>
          </div>
        </div>

        {messageToDelete.text?.trim() && (
          <div
            className="
              mt-4
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              bg-slate-50
              dark:bg-slate-950/60
              px-3
              py-2.5
            "
          >
            <p
              className="
                text-[11px]
                leading-5
                text-slate-600
                dark:text-slate-300
                whitespace-pre-wrap
                break-words
                line-clamp-3
              "
            >
              {messageToDelete.text}
            </p>
          </div>
        )}

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="
              px-4
              py-2.5
              rounded-xl
              text-xs
              font-semibold
              text-slate-600
              dark:text-slate-300
              bg-slate-100
              dark:bg-slate-800
              hover:bg-slate-200
              dark:hover:bg-slate-700
              transition-colors
            "
          >
            {t?.chatPage?.cancel ||
              (lang === "ar" ? "إلغاء" : "Cancel")}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="
              inline-flex
              items-center
              gap-2
              px-4
              py-2.5
              rounded-xl
              text-xs
              font-semibold
              text-white
              bg-red-600
              hover:bg-red-700
              shadow-sm
              transition-colors
            "
          >
            <Trash2 size={14} />

            {t?.chatPage?.delete ||
              (lang === "ar" ? "حذف" : "Delete")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerDeleteModal;