import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const links = [
  { label: "Home", to: "hero" },
  { label: "About", to: "about" },
  { label: "Projects", to: "projects" },
  { label: "Contact", to: "contact" }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur bg-black/70 border-b border-white/10">
      <nav className="container-width px-4 sm:px-8 lg:px-16 h-16 flex items-center justify-between">
        <a href="#hero" className="text-lg font-semibold tracking-wider">
          <span className="text-accent">&lt;/&gt;</span> Aldrin Frades
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.to}>
              <a href={`#${link.to}`} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden text-2xl"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-black">
          <ul className="flex flex-col px-4 py-3">
            {links.map((link) => (
              <li key={link.to}>
                <a
                  href={`#${link.to}`}
                  className="block py-3 text-white/80 hover:text-accent transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
