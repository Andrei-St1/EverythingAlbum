import Link from "next/link";
import { Bell, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl shadow-[0_12px_40px_rgba(78,68,74,0.06)]">
      <nav className="flex justify-between items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
        <div className="font-serif text-xl font-light tracking-tighter text-primary">
          Everything Album
        </div>
        <div className="hidden md:flex items-center space-x-8 font-serif tracking-wide text-sm uppercase">
          <Link
            href="#"
            className="text-primary font-semibold border-b-2 border-primary"
          >
            Dashboard
          </Link>
          <Link
            href="#"
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Albums
          </Link>
          <Link
            href="#"
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Settings
          </Link>
        </div>
        <div className="flex items-center space-x-6">
          <button
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
            aria-label="Notifications"
          >
            <Bell size={20} strokeWidth={1.5} />
          </button>
          <button
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
            aria-label="Account"
          >
            <UserCircle size={20} strokeWidth={1.5} />
          </button>
        </div>
      </nav>
    </header>
  );
}
