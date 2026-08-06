import { Pencil, Sun, Moon, Monitor, Check } from "lucide-react";
import { useAppearanceStore, COLORS, type Theme } from "../../stores/appearanceStore";

const THEMES: { id: Theme; label: string; icon: typeof Sun }[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

export function SAppearance() {
  const { theme, setTheme, color, setColor, systemDark, getAccent } =
    useAppearanceStore();

  const isDark = theme === "dark" || (theme === "system" && systemDark);
  const accent = getAccent();

  return (
    <div
      className={`SAppearance w-full min-w-0 max-w-full transition-colors ${isDark ? "bg-slate-900" : "bg-white"}`}
    >
      <div
        className={`flex w-full min-w-0 max-w-full flex-col gap-6 border-b p-6 md:flex-row md:gap-10 ${isDark ? "border-slate-800" : "border-slate-100"}`}
      >
        <div className="flex w-full min-w-0 gap-4 md:w-[240px] md:flex-shrink-0">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            style={{
              backgroundColor: isDark ? `${accent}26` : `${accent}14`,
              color: accent,
            }}
          >
            <Pencil size={22} />
          </div>

          <div className="min-w-0">
            <h3
              className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Appearance
            </h3>
            <p
              className={`mt-1 text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}
            >
              Customize the look and feel of the dashboard.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-1 flex-col gap-6">
          <div>
            <label
              className={`mb-2 block text-xs font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Theme
            </label>

            <div className="flex w-full flex-wrap gap-3">
              {THEMES.map(({ id, label, icon: Icon }) => {
                const active = theme === id;

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    style={
                      active
                        ? {
                            borderColor: accent,
                            backgroundColor: `${accent}14`,
                            color: accent,
                          }
                        : undefined
                    }
                    className={`flex min-w-[130px] flex-1 items-center justify-between rounded-xl border px-4 py-3 text-xs ${
                      active
                        ? "shadow-inner"
                        : isDark
                          ? "border-slate-700 bg-slate-800 text-slate-300"
                          : "border-slate-100 bg-white text-slate-600"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={18} />
                      <span className="font-medium">{label}</span>
                    </div>

                    <span
                      className="h-4 w-4 rounded-full"
                      style={
                        active
                          ? {
                              border: `5px solid ${accent}`,
                              backgroundColor: "#fff",
                            }
                          : {
                              border: `1px solid ${isDark ? "#475569" : "#cbd5e1"}`,
                              backgroundColor: isDark ? "#1e293b" : "#fff",
                            }
                      }
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              className={`mb-2 block text-xs font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Primary Color
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {COLORS.map(({ id, hex }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setColor(id)}
                  style={{
                    backgroundColor: hex,
                    boxShadow:
                      color === id
                        ? `0 0 0 2px ${isDark ? "#0f172a" : "#fff"}, 0 0 0 4px ${hex}`
                        : "none",
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full active:scale-95"
                >
                  {color === id && (
                    <Check size={16} color="#fff" strokeWidth={3} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SAppearance;
