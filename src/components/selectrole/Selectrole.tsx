import { Moon, Monitor, Sun } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppearanceStore, type Theme } from "@/stores/appearanceStore";

const items: { label: string; value: Theme; icon: typeof Sun }[] = [
  { label: "Light", value: "light", icon: Sun },
  { label: "Dark", value: "dark", icon: Moon },
  { label: "System", value: "system", icon: Monitor },
];

function SelectRole() {
  const { theme, setTheme } = useAppearanceStore();
  const ActiveIcon =
    items.find((item) => item.value === theme)?.icon ?? Monitor;

  return (
    <Select
      value={theme}
      onValueChange={(value) => {
        if (value === "light" || value === "dark" || value === "system") {
          setTheme(value);
        }
      }}
      items={items.map(({ label, value }) => ({ label, value }))}
    >
      <SelectTrigger className="w-[140px]">
        <div className="flex items-center gap-2">
          <ActiveIcon className="size-4 shrink-0" />
          <SelectValue placeholder="Theme" />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <SelectItem key={item.value} value={item.value}>
                <span className="flex items-center gap-2">
                  <Icon className="size-4" />
                  {item.label}
                </span>
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default SelectRole;
