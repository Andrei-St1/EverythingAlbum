import { Grid2x2, PlusCircle, Sparkles, User } from "lucide-react";

const navItems = [
  { icon: Grid2x2, label: "Feed", active: false },
  { icon: PlusCircle, label: "Upload", active: true },
  { icon: Sparkles, label: "Memories", active: false },
  { icon: User, label: "Profile", active: false },
];

export default function MobileNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-surface-container-lowest/80 backdrop-blur-2xl border-t border-outline-variant/15 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] z-50 rounded-t-2xl">
      {navItems.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          className={`flex flex-col items-center justify-center transition-all active:scale-90 ${
            active
              ? "text-primary scale-110"
              : "text-on-surface-variant opacity-60 scale-95"
          }`}
          aria-label={label}
        >
          <Icon
            size={24}
            strokeWidth={active ? 1 : 1.5}
            className={active ? "fill-primary/10" : ""}
          />
          <span className="font-sans text-[10px] font-medium tracking-widest uppercase mt-1">
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
