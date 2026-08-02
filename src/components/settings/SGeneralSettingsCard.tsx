import { useAppearanceStore } from "../../stores/appearanceStore";

import STabs from "./STabs";
import SSiteInformation from "./SSiteInformation";
import SAppearance from "./SAppearance";
import SSystemPreferences from "./SSystemPreferences";
import SSaveBar from "./SSaveBar";


const SGeneralSettingsCard = () => {
  const { theme, systemDark } = useAppearanceStore();

  const isDark =
    theme === "dark" ||
    (theme === "system" && systemDark);

  const dividerClass = isDark
    ? "border-b border-slate-800"
    : "border-b border-[#f6f8fa]";

  return (
    <div
      className={`w-full min-w-0 max-w-full overflow-hidden rounded-2xl border shadow-sm transition-all ${
        isDark
          ? "border-slate-800 bg-slate-900"
          : "border-[#f6f8fa] bg-[#fcfcfc]"
      }`}
    >
      <div className={dividerClass}>
        <STabs />
      </div>

      <div className={dividerClass}>
        <SSiteInformation />
      </div>

      <div className={dividerClass}>
        <SAppearance />
      </div>

      <div className={dividerClass}>
        <SSystemPreferences />
      </div>

      <SSaveBar />
    </div>
  );
};

export default SGeneralSettingsCard;