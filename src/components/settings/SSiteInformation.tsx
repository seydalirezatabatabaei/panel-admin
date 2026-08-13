import { Globe, ChevronDown } from "lucide-react";
import { useAppearanceStore } from "../../stores/appearanceStore";

const SSiteInformation = () => {
  const theme = useAppearanceStore((state) => state.theme);
  const systemDark = useAppearanceStore((state) => state.systemDark);
  const accent = useAppearanceStore((state) => state.getAccent());

  const isDark = theme === "dark" || (theme === "system" && systemDark);

  const fieldClasses = `w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm outline-none transition-all placeholder:text-slate-400 ${
    isDark
      ? "border-slate-700 bg-slate-800 text-slate-200"
      : "border-slate-200 bg-white text-slate-800"
  }`;

  const labelClasses = `mb-1.5 block text-xs font-medium ${
    isDark ? "text-slate-300" : "text-slate-700"
  }`;

  return (
    <div
      className="flex w-full min-w-0 flex-col gap-4 p-5 sm:p-6 md:flex-row md:gap-7"
      style={{ "--accent": accent } as React.CSSProperties}
    >
      
      <div className="flex w-full min-w-0 gap-3 md:w-[220px] md:shrink-0 lg:w-[240px]">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: isDark ? `${accent}26` : `${accent}14`,
            color: accent,
          }}
        >
          <Globe size={20} />
        </div>

        <div className="min-w-0">
          <h3 className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
            Site Information
          </h3>

          <p className={`mt-0.5 text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Update your site details and preferences.
          </p>
        </div>
      </div>

      <div className="mt-1 flex w-full min-w-0 flex-1 flex-col gap-4 md:mt-0">
        <div className="min-w-0">
          <label htmlFor="site-name" className={labelClasses}>
            Site Name
          </label>

          <input
            id="site-name"
            type="text"
            defaultValue="EduBoard"
            className={`${fieldClasses} focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20`}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor="site-description" className={labelClasses}>
            Site Description
          </label>

          <textarea
            id="site-description"
            rows={3}
            defaultValue="A modern learning management system for students and instructors."
            className={`${fieldClasses} resize-none leading-relaxed focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20`}
          />
        </div>

        <div className="flex w-full min-w-0 flex-wrap gap-4">
          <div className="min-w-[160px] flex-1 basis-[220px]">
            <label htmlFor="timezone" className={labelClasses}>
              Timezone
            </label>

            <div className="relative">
              <select
                id="timezone"
                defaultValue="tehran"
                className={`${fieldClasses} cursor-pointer appearance-none truncate pr-9 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20`}
              >
                <option value="tehran">(GMT+03:30) Tehran</option>
                <option value="utc">(GMT+00:00) UTC</option>
              </select>

              <ChevronDown
                className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 shrink-0 -translate-y-1/2 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              />
            </div>
          </div>

          <div className="min-w-[160px] flex-1 basis-[220px]">
            <label htmlFor="language" className={labelClasses}>
              Language
            </label>

            <div className="relative">
              <select
                id="language"
                defaultValue="en"
                className={`${fieldClasses} cursor-pointer appearance-none truncate pr-9 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20`}
              >
                <option value="en">English</option>
                <option value="fa">Persian</option>
              </select>

              <ChevronDown
                className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 shrink-0 -translate-y-1/2 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default SSiteInformation;