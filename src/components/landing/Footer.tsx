export default function Footer() {
  return (
    <footer className="bg-surface-dim w-full py-12 px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-7xl mx-auto">
        <div className="space-y-4">
          <div className="font-serif italic text-lg text-primary">
            Everything Album
          </div>
          <p className="font-sans text-xs leading-relaxed text-on-surface-variant">
            © 2025 Everything Album. Crafted for Forever.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
          {["Privacy", "Terms", "Contact", "Pricing"].map((link) => (
            <a
              key={link}
              href="#"
              className="font-sans text-xs leading-relaxed text-on-surface-variant hover:text-primary underline-offset-4 transition-all"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
