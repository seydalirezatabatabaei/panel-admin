import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useAppearanceStore } from "@/stores/appearanceStore";

export function SwitchDemo() {
  const { theme, systemDark, setTheme } = useAppearanceStore();
  const isDark = theme === "dark" || (theme === "system" && systemDark);

  return (
    <div className="flex items-center gap-2">
      {isDark ? (
        <Moon className="size-4 text-muted-foreground" />
      ) : (
        <Sun className="size-4 text-muted-foreground" />
      )}
      <Switch
        id="theme-mode"
        checked={isDark}
        onCheckedChange={(checked) => {
          setTheme(checked ? "dark" : "light");
        }}
      />
    </div>
  );
}
