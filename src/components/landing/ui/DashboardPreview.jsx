import DashboardImage from "../../../assets/landing/dashboard-preview.png";

export default function DashboardPreview({
  image,
}) {

  return (
    <div className="relative">

      {/* Glow */}
      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-pink-600/20 blur-3xl" />

      {/* Browser Window */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b1224] shadow-2xl shadow-indigo-900/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-indigo-500/30">

        {/* Browser Top Bar */}
        <div className="flex h-12 items-center gap-2 border-b border-white/5 bg-[#111827] px-5">

          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />

          <div className="ml-6 flex h-7 items-center rounded-lg bg-[#1e293b] px-4 text-xs text-slate-400">
            app.saascore.pro
          </div>

        </div>

        <img
          src={image || DashboardImage}
          alt="Dashboard"
          className="w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

      </div>

    </div>
  );

}