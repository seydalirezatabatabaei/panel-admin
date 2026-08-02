import { useAppearanceStore } from "../../stores/appearanceStore";

const SHeader = () => {
  const { theme, systemDark } = useAppearanceStore();

  const isDark =
    theme === "dark" ||
    (theme === "system" && systemDark);

  return (
    <div className="w-full min-w-0 max-w-full text-left">
      <h1
        className={`text-2xl sm:text-3xl font-bold tracking-tight ${
          isDark ? "text-white" : "text-slate-900"
        }`}
      >
        Settings
      </h1>

      <p
        className={`mt-1 text-xs sm:text-sm ${
          isDark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        Manage your account, preferences and system settings.
      </p>
    </div>
  );
};

export default SHeader;