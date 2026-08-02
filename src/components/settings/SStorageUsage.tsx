import { useAppearanceStore } from "../../stores/appearanceStore";

const SStorageUsage = () => {
  const { theme, systemDark, getAccent } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);
  const accent = getAccent();

  const usedGb: number = 128.45;
  const totalGb: number = 500;
  const percent: number = Number(((usedGb / totalGb) * 100).toFixed(1));

  return (
    <div className={`SStorageUsage w-full min-w-0 max-w-full rounded-2xl border p-4 sm:p-5 shadow-sm transition-all ${isDark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
      
      <div className="mb-4 flex w-full min-w-0 items-center justify-between gap-2">
        <h3 className={`text-sm font-semibold truncate ${isDark ? "text-white" : "text-slate-900"}`}>
          Storage Usage
        </h3>

        <button
          type="button"
          style={{ color: accent }}
          className="shrink-0 text-xs font-semibold transition-colors hover:underline active:scale-95"
        >
          View Details
        </button>
      </div>

      <div className="mb-2 flex w-full min-w-0 items-start justify-between gap-2 text-xs">
        <div className="min-w-0">
          <p className={`mb-0.5 text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Used Space
          </p>

          <p className={`font-semibold text-xs sm:text-sm ${isDark ? "text-white" : "text-slate-800"}`}>
            {usedGb} GB
          </p>
        </div>

        <div className="min-w-0 text-right">
          <p className={`mb-0.5 text-[11px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Total Space
          </p>

          <p className={`font-semibold text-xs sm:text-sm ${isDark ? "text-white" : "text-slate-800"}`}>
            {totalGb} GB
          </p>
        </div>
      </div>

      <div className="mt-3 flex w-full min-w-0 items-center gap-2.5">
        <div className={`relative h-2.5 min-w-0 flex-1 overflow-hidden rounded-full ${isDark ? "bg-slate-800" : "bg-slate-100"}`}>
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percent}%`, backgroundColor: accent }}
          />
        </div>

        <span className={`shrink-0 text-[11px] font-semibold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          {percent}%
        </span>
      </div>

    </div>
  );
};

export default SStorageUsage;