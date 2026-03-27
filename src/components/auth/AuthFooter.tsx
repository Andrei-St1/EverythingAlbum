const links = ["Privacy Policy", "Terms of Service", "Support"];

export default function AuthFooter() {
  return (
    <footer className="bg-surface-container-low w-full py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-8 flex flex-col items-center gap-4">
        <div className="text-lg font-semibold text-on-surface-variant tracking-tight">
          Everything Album
        </div>
        <div className="flex gap-6">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-on-surface-variant text-sm tracking-tight hover:text-primary transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>
        <p className="text-on-surface-variant text-sm tracking-tight opacity-60">
          © 2025 Everything album. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
