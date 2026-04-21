import { useEffect, useMemo, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Projects", href: "#projects" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const items = useMemo(() => navItems, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollPoint = window.scrollY + 140;
      let current = "home";

      items.forEach((item) => {
        const sectionId = item.href.replace("#", "");
        const sectionEl = document.getElementById(sectionId);

        if (sectionEl && sectionEl.offsetTop <= scrollPoint) {
          current = sectionId;
        }
      });

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <header className="fixed top-0 left-0 z-30 w-full border-b border-white/20 bg-[#04142d]/55 backdrop-blur-md">
      <div className="relative flex h-[72px] w-full items-center justify-between px-3 sm:h-[76px] sm:px-5 lg:h-[84px] lg:px-8">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="h-8 w-8 rounded-sm border border-white/60 bg-white/95 sm:h-9 sm:w-9 lg:h-10 lg:w-10" />
          <div className="text-white">
            <p className="nav-font text-[11px] font-semibold tracking-[0.2em] sm:text-[12px] lg:text-[15px]">
              RELIEF TOWER
            </p>
            <p className="nav-font text-[7px] tracking-[0.28em] text-slate-200 sm:text-[8px] sm:tracking-[0.32em] lg:text-[9px] lg:tracking-[0.36em]">
              TRANSMISSION SYSTEMS
            </p>
          </div>
        </div>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center justify-center gap-6 2xl:gap-8 xl:flex">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`nav-font border-t-2 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 2xl:text-[12px] 2xl:tracking-[0.22em] ${
                activeSection === item.href.replace("#", "")
                  ? "border-[#d7b153] text-[#d7b153]"
                  : "border-transparent text-white hover:text-[#d7b153]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <button
            type="button"
            className="nav-font hidden border border-[#d7b153] bg-[#d7b153] px-4 py-[7px] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0a2348] transition-all duration-300 hover:shadow-[0_0_16px_rgba(215,177,83,0.42)] sm:inline-flex sm:px-5 sm:text-[11px] lg:px-6 lg:py-2 lg:text-[12px] lg:tracking-[0.23em]"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:h-10 sm:w-10"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Toggle menu</span>
            <div className="flex flex-col gap-[5px]">
              <span className="h-[2px] w-5 bg-current" />
              <span className="h-[2px] w-5 bg-current" />
              <span className="h-[2px] w-5 bg-current" />
            </div>
          </button>
        </div>
      </div>

      <div
        className={`xl:hidden overflow-hidden border-t border-white/15 bg-[#04142d]/85 backdrop-blur-md transition-[max-height] duration-300 ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="w-full px-3 py-4 sm:px-6 sm:py-5 lg:px-8">
          <nav className="flex flex-col gap-3 sm:gap-4">
            <button
              type="button"
              className="nav-font mb-2 inline-flex w-fit border border-[#d7b153] bg-[#d7b153] px-4 py-[7px] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0a2348] sm:hidden"
            >
              Get a Quote
            </button>
            {items.map((item) => (
              <a
                key={`mobile-${item.label}`}
                href={item.href}
                className={`nav-font text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors sm:text-[12px] sm:tracking-[0.22em] ${
                  activeSection === item.href.replace("#", "")
                    ? "text-[#d7b153]"
                    : "text-white hover:text-[#d7b153]"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
