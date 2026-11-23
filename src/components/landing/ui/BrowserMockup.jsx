export default function BrowserMockup({ children }) {
  return (
    <div className="relative">

      {/* Glow */}
      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-pink-600/20 blur-3xl" />

      {/* Browser Window */}
      <div className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#0b1224] shadow-2xl shadow-indigo-900/40">

        {/* Browser Top Bar */}
        <div className="h-12 bg-[#111827] border-b border-white/5 flex items-center px-5">

          {/* Browser Buttons */}
          <div className="flex gap-2">

            <span className="w-3 h-3 rounded-full bg-red-500" />

            <span className="w-3 h-3 rounded-full bg-yellow-500" />

            <span className="w-3 h-3 rounded-full bg-green-500" />

          </div>

          {/* Address Bar */}
          <div className="flex-1 flex justify-center">

            <div className="h-7 w-[260px] rounded-lg bg-[#1e293b] flex items-center justify-center text-xs text-slate-400 font-medium">

              app.saascore.pro

            </div>

          </div>

        </div>

        {/* Dashboard Content */}
        <div className="bg-[#0f172a]">
          {children}
        </div>

      </div>

    </div>
  );
}