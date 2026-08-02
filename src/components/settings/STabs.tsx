import { useState } from "react";
import { useAppearanceStore } from "../../stores/appearanceStore";

const TABS = [
  "General",
  "Profile",
  "Notifications",
  "Security",
  "Billing",
  "Integrations",
] as const;

type Tab = (typeof TABS)[number];

const STabs = () => {
  const [activeTab, setActiveTab] = useState<Tab>("General");

  const { theme, systemDark, getAccent } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);
  const accent = getAccent();

  return (
    <div className="STabs w-full min-w-0 px-5 pt-4 sm:px-6">
      <div className="scrollbar-none flex w-full min-w-0 gap-5 overflow-x-auto sm:gap-7 [ms-overflow-style:none] [scrollbar-width:none]">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={isActive ? { borderColor: accent, color: accent } : undefined}
              className={`-mb-[1px] shrink-0 whitespace-nowrap border-b-2 pb-3 text-xs font-medium transition-all sm:text-sm ${
                isActive
                  ? "font-semibold"
                  : isDark
                    ? "border-transparent text-slate-400 hover:text-white"
                    : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default STabs;