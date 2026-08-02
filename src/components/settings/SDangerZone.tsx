import { useAppearanceStore } from "../../stores/appearanceStore";

const SDangerZone = () => {
  const { theme, systemDark } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);

  return (
    <div className={`SDangerZone w-full min-w-0 max-w-full rounded-2xl border p-5 sm:p-6 text-left shadow-sm transition-all ${isDark ? "border-slate-800 bg-slate-900" : "border-slate-200/80 bg-white"}`}>
      
      <h3 className={`mb-4 text-sm font-semibold ${isDark ? "text-red-400" : "text-red-500"}`}>
        Danger Zone
      </h3>

      <p className={`mb-1 text-sm font-bold ${isDark ? "text-slate-100" : "text-slate-800"}`}>
        Reset All Settings
      </p>

      <p className={`mb-5 text-xs sm:text-[13px] leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        This action cannot be undone. This will reset all settings to default values.
      </p>

      <button
        type="button"
        className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-[13px] font-semibold transition-all active:scale-[0.98] ${
          isDark
            ? "border-red-900 bg-red-950/30 text-red-400 hover:bg-red-950/60 hover:border-red-700"
            : "border-red-400/80 bg-white text-red-500 hover:bg-red-50 hover:border-red-500"
        }`}
      >
        Reset Settings
      </button>

    </div>
  );
};

export default SDangerZone;