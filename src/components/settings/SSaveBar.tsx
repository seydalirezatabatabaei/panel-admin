import { useAppearanceStore } from "../../stores/appearanceStore";

const SSaveBar = () => {
  const accent = useAppearanceStore((state) => state.getAccent());

  return (
    <div className="flex w-full min-w-0 items-center justify-end p-4 sm:p-5">
      <button
        type="button"
        style={{
          backgroundColor: accent,
        }}
        className="w-full rounded-xl px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-90 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 sm:w-auto sm:py-2"
      >
        Save Changes
      </button>
    </div>
  );
};

export default SSaveBar;