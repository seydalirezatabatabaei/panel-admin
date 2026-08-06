import { useAppearanceStore } from "../../stores/appearanceStore";

type SystemRow = {
  label: string;
  value: string;
};

const ROWS: SystemRow[] = [
  { label: "Version", value: "v1.0.0" },
  { label: "Last Updated", value: "May 20, 2025" },
  { label: "Database", value: "PostgreSQL 14.2" },
];

const SSystemInformation = () => {
  const { theme, systemDark } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);

  return (
    <div className={`SSystemInformation w-full min-w-0 max-w-full rounded-2xl border p-4 sm:p-5 shadow-sm transition-all ${isDark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
      
      <h3 className={`mb-3.5 text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
        System Information
      </h3>

      <div className="flex w-full min-w-0 flex-col gap-3 text-xs">
        {ROWS.map(({ label, value }) => (
          <div key={label} className="flex w-full min-w-0 items-center justify-between gap-3">
            <span className={`shrink-0 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {label}
            </span>

            <span className={`truncate text-right font-semibold ${isDark ? "text-white" : "text-slate-800"}`}>
              {value}
            </span>
          </div>
        ))}

        <div className="flex w-full min-w-0 items-center justify-between gap-3">
          <span className={`shrink-0 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Environment
          </span>

          <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600">
            Production
          </span>
        </div>

        <div className="flex w-full min-w-0 items-center justify-between gap-3">
          <span className={`shrink-0 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Server Status
          </span>

          <span className={`flex shrink-0 items-center gap-1.5 font-semibold ${isDark ? "text-white" : "text-slate-800"}`}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(76.5%_0.177_163.223)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(76.5%_0.177_163.223)]" />
            </span>
            Online
          </span>
        </div>
      </div>

    </div>
  );
};

export default SSystemInformation;