import { useEffect, type ReactNode } from "react";
import { useAppearanceStore } from "@/stores/appearanceStore";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme, systemDark, setSystemDark, getAccent, color } =
    useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemDark(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [setSystemDark]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    document.documentElement.style.setProperty("--brand", getAccent());
  }, [color, getAccent]);

  return <>{children}</>;
}
