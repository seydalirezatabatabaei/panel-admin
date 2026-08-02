import { useAppearanceStore } from "../../stores/appearanceStore";
import SHeader from "../settings/SHeader";
import SGeneralSettingsCard from "../settings/SGeneralSettingsCard";
import SSystemInformation from "../settings/SSystemInformation";
import SStorageUsage from "../settings/SStorageUsage";
import SBackup from "../settings/SBackup";
import SDangerZone from "../settings/SDangerZone";

const Settings = () => {
  const { theme, systemDark } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);

  return (
    <div className={`min-h-screen w-full max-w-full ltr overflow-x-hidden ${isDark ? "bg-slate-950" : "bg-eduBg"}`}>
      <div className="mx-auto w-full max-w-[1600px] min-w-0 px-4 sm:px-6 py-4 sm:py-8">

        <div className="mb-4 sm:mb-6 min-w-0">
          <SHeader />
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <main className="flex w-full min-w-0 flex-col gap-6 lg:col-span-8">
            <SGeneralSettingsCard />
          </main>

          <aside className="flex w-full min-w-0 flex-col gap-6 lg:col-span-4 lg:sticky lg:top-6">
            <SSystemInformation />
            <SStorageUsage />
            <SBackup />
            <SDangerZone />
          </aside>
        </div>

      </div>
    </div>
  );
};

export default Settings;