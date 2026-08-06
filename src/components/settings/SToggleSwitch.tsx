import { useState } from "react";
import { useAppearanceStore } from "../../stores/appearanceStore";

type SToggleSwitchProps = {
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
};

const SToggleSwitch = ({ defaultChecked = false, onChange }: SToggleSwitchProps) => {
  const [checked, setChecked] = useState<boolean>(defaultChecked);

  const { theme, systemDark, getAccent } = useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);
  const accent = getAccent();

  const toggle = () => {
    const next = !checked;
    setChecked(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={toggle}
      style={checked ? { backgroundColor: accent } : undefined}
      className={`SToggleSwitch relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        checked
          ? ""
          : isDark
            ? "bg-slate-700 focus-visible:ring-slate-500"
            : "bg-slate-200 focus-visible:ring-slate-400"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out translate-y-0.5 ${
          checked ? "translate-x-5.5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
};

export default SToggleSwitch;