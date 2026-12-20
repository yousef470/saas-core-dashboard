
import DashboardImage from "../../../assets/landing/dashboard-preview.png";

export default function DashboardPreview({ image }) {
  return (
    <div className="relative min-w-0 w-full">
      {/* Glow */}
      <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-pink-600/20 blur-2xl sm:-inset-6 sm:rounded-[40px] sm:blur-3xl" />

      {/* Browser Window */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-2xl shadow-indigo-900/40 transition-all duration-500 hover:shadow-indigo-500/30 sm:rounded-[28px] sm:hover:-translate-y-2">

        {/* Browser Top Bar */}
        <div className="flex h-10 items-center gap-1.5 border-b border-white/5 bg-[#111827] px-3 sm:h-12 sm:gap-2 sm:px-5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-red-500 sm:h-3 sm:w-3" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-yellow-500 sm:h-3 sm:w-3" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-green-500 sm:h-3 sm:w-3" />

          <div className="ml-2 flex h-6 min-w-0 max-w-[180px] flex-1 items-center justify-center overflow-hidden rounded-lg bg-[#1e293b] px-3 text-[10px] text-slate-400 sm:ml-6 sm:h-7 sm:max-w-none sm:flex-initial sm:px-4 sm:text-xs">
            <span className="truncate">app.saascore.pro</span>
          </div>
        </div>

        {/* Dashboard Image */}
        <div className="w-full overflow-hidden bg-[#0b1224]">
          <img
            src={image || DashboardImage}
            alt="SaaS Core Pro Dashboard Preview"
            loading="eager"
            className="block h-auto w-full object-contain"
          />
        </div>

        {/* Bottom Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
    </div>
  );
}
