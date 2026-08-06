import { SlidersHorizontal } from "lucide-react";
import SToggleSwitch from "./SToggleSwitch";
import { useAppearanceStore } from "../../stores/appearanceStore";

type Preference = {
  id: string;
  title: string;
  description: string;
  defaultChecked: boolean;
};

const PREFERENCES: Preference[] = [
  {
    id: "registrations",
    title: "Allow new user registrations",
    description: "Enable or disable new user sign-ups.",
    defaultChecked: true,
  },
  {
    id: "email-verification",
    title: "Require email verification",
    description: "Users must verify their email before accessing.",
    defaultChecked: true,
  },
  {
    id: "maintenance-mode",
    title: "Enable maintenance mode",
    description: "Put the system in maintenance mode.",
    defaultChecked: false,
  },
];

const SSystemPreferences = () => {
  const { theme, systemDark, getAccent } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);
  const accent = getAccent();

  return (
    <div className="SSystemPreferences flex w-full min-w-0 flex-col gap-4 p-5 sm:p-6 md:flex-row md:gap-7">
      
      <div className="flex w-full min-w-0 gap-3 md:w-[220px] md:shrink-0 lg:w-[240px]">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: isDark ? `${accent}26` : `${accent}14`,
            color: accent,
          }}
        >
          <SlidersHorizontal size={20} />
        </div>

        <div className="min-w-0">
          <h3 className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
            System Preferences
          </h3>

          <p className={`mt-0.5 text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Manage system behavior and default settings.
          </p>
        </div>
      </div>

      <div className="mt-1 w-full min-w-0 flex-1 md:mt-0">
        {PREFERENCES.map(({ id, title, description, defaultChecked }, index) => (
          <div
            key={id}
            className={`flex w-full min-w-0 flex-wrap items-center justify-between gap-3 py-3 sm:py-3.5 ${
              index !== PREFERENCES.length - 1
                ? isDark
                  ? "border-b border-slate-700"
                  : "border-b border-slate-100"
                : ""
            } ${index === 0 ? "pt-0" : ""} ${
              index === PREFERENCES.length - 1 ? "pb-0" : ""
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-medium ${isDark ? "text-white" : "text-slate-800"}`}>
                {title}
              </p>

              <p className={`mt-0.5 text-[11px] leading-normal sm:text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                {description}
              </p>
            </div>

            <div className="shrink-0">
              <SToggleSwitch defaultChecked={defaultChecked} />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SSystemPreferences;