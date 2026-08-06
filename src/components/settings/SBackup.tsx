import { useAppearanceStore } from "../../stores/appearanceStore";

const SBackup = () => {
  const { theme, systemDark } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);

  return (
    <div className={`SBackup w-full min-w-0 max-w-full rounded-2xl border p-4 sm:p-5 shadow-sm transition-all ${isDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
      
      <h3 className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
        Backup
      </h3>

      <p className={`mt-0.5 mb-4 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        Your data is safe and secure.
      </p>

      <div className="mb-4 flex w-full min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs">
        <span className={`shrink-0 text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          Last Backup
        </span>

        <span className={`min-w-0 flex-1 truncate text-center text-[11px] font-semibold sm:text-xs ${isDark ? "text-slate-200" : "text-slate-800"}`}>
          May 20, 2025 - 02:30 AM
        </span>

        <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${isDark ? "border-emerald-900 bg-emerald-950 text-emerald-400" : "border-emerald-100 bg-emerald-50 text-emerald-600"}`}>
          Success
        </span>
      </div>

      <button
        type="button"
        className={`w-full rounded-xl border py-2.5 text-xs font-semibold transition-all active:scale-[0.98] ${isDark ? "border-indigo-900 bg-indigo-950/40 text-indigo-400 hover:bg-indigo-950" : "border-indigo-200 bg-indigo-50/40 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-300"}`}
      >
        Run Backup Now
      </button>

    </div>
  );
};

export default SBackup;