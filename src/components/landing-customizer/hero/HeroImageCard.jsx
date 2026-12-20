import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";
import { Image as ImageIcon, UploadCloud, Trash2, RefreshCw } from "lucide-react";

export default function HeroImageCard() {
  const { hero, updateHero } = useHero();
  const { t } = useTheme();

  const management = t?.heroManagement || {};
  const imageText = management.image || {};

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      updateHero({
        heroImage: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    e.preventDefault();
    updateHero({
      heroImage: "",
    });
  };

  return (
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:p-6 md:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-6 flex min-w-0 items-start gap-3 border-b border-slate-200 pb-5 dark:border-white/10">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 sm:h-11 sm:w-11">
          <ImageIcon className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-xl">
            {imageText.title || "Dashboard Preview"}
          </h2>
          <p className="mt-0.5 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {imageText.subtitle || "Upload screen mockup or main hero media"}
          </p>
        </div>
      </div>

      {/* Upload Zone */}
      <div className="relative z-10 group min-w-0">
        <label className="relative flex min-h-[220px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 transition-all duration-300 hover:border-amber-500/50 hover:bg-amber-500/[0.02] dark:border-white/10 dark:bg-[#0f172a] dark:hover:border-amber-500/50 sm:min-h-[260px]">
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleUpload}
          />

          {!hero?.heroImage ? (
            <div className="space-y-3 p-4 text-center sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400 transition-all duration-300 group-hover:scale-110 group-hover:border-amber-500/30 group-hover:text-amber-500 dark:border-white/10 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:text-amber-400">
                <UploadCloud size={24} />
              </div>

              <div className="min-w-0">
                <p className="break-words text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {imageText.upload || "Click to upload"}{" "}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    {imageText.dragDrop || "or drag & drop"}
                  </span>
                </p>
                <p className="mt-1 break-words text-xs text-slate-400 dark:text-slate-500">
                  {imageText.supportedFormats || "Supports PNG, JPG, WEBP (Max 5MB)"}
                </p>
              </div>
            </div>
          ) : (
            <div className="relative min-h-[220px] w-full sm:min-h-[260px]">
              <img
                src={hero.heroImage}
                alt={imageText.alt || "Dashboard Preview"}
                className="h-full min-h-[220px] w-full rounded-xl object-cover sm:min-h-[260px]"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/70 p-3 opacity-100 backdrop-blur-sm transition-all duration-200 sm:p-4 sm:opacity-0 sm:group-hover:opacity-100">
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-200">
                  <RefreshCw size={14} className="shrink-0 animate-spin-slow" />
                  <span>{imageText.replace || "Click to replace image"}</span>
                </div>

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/20 px-3.5 py-2 text-xs font-semibold text-rose-300 transition-all duration-200 hover:bg-rose-600 hover:text-white active:scale-95"
                >
                  <Trash2 size={14} />
                  <span>{imageText.remove || "Remove Image"}</span>
                </button>
              </div>
            </div>
          )}
        </label>
      </div>
    </div>
  );
}