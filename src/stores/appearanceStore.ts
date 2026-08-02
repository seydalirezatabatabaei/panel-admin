import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "system";

export const COLORS = [
  { id: "purple", hex: "#6366F1" },
  { id: "blue", hex: "#3B82F6" },
  { id: "teal", hex: "#14B8A6" },
  { id: "yellow", hex: "#EAB308" },
  { id: "orange", hex: "#F97316" },
  { id: "pink", hex: "#EC4899" },
];

type AppearanceStore = {
  theme: Theme;
  color: string;
  systemDark: boolean;

  setTheme: (theme: Theme) => void;
  setColor: (color: string) => void;
  setSystemDark: (value: boolean) => void;
  getAccent: () => string;
};

export const useAppearanceStore = create<AppearanceStore>()(
  persist(
    (set, get) => ({
      theme: "system",
      color: "purple",
      systemDark:
        typeof window !== "undefined"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
          : false,

      setTheme: (theme) => set({ theme }),
      setColor: (color) => set({ color }),
      setSystemDark: (systemDark) => set({ systemDark }),
      getAccent: () =>
        COLORS.find((c) => c.id === get().color)?.hex ?? COLORS[0].hex,
    }),
    {
      name: "appearance-settings",
    }
  )
);