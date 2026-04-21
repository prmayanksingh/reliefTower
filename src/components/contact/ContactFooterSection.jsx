const ContactFooterSection = () => {
  return (
    <footer className="bg-[#081f45]/88 px-4 py-14 sm:px-6 lg:px-10 xl:px-12">
      <div className="mx-auto grid w-full max-w-[1220px] gap-8 text-[#dbe5f5]/82 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.9fr] lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-sm border border-white/60 bg-white/95" />
            <div>
              <p className="nav-font text-[12px] font-semibold uppercase tracking-[0.2em] text-white">
                Relief Tower
              </p>
              <p className="nav-font text-[8px] uppercase tracking-[0.32em] text-[#a9b8d3]/80">
                Transmission Systems
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-[33ch] text-[15px] leading-[1.9] text-[#dbe5f5]/78">
            Specialists in nutboard manufacturing, transmission tower installation
            and power infrastructure maintenance across India since 2009.
          </p>
        </div>

        <div>
          <p className="nav-font mb-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-[#d7b153]">
            Navigate
          </p>
          <ul className="space-y-1.5 text-[16px]">
            <li>
              <a
                href="#home"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#why-us"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                Why Us
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#products"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="inline-block transition-all duration-300 hover:text-[#d7b153] hover:drop-shadow-[0_0_10px_rgba(215,177,83,0.55)]"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="nav-font mb-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-[#d7b153]">
            Services
          </p>
          <ul className="space-y-1.5 text-[16px]">
            <li className="transition-colors duration-300 hover:text-[#d7b153]">Tower Work</li>
            <li className="transition-colors duration-300 hover:text-[#d7b153]">Installation</li>
            <li className="transition-colors duration-300 hover:text-[#d7b153]">Maintenance</li>
            <li className="transition-colors duration-300 hover:text-[#d7b153]">AMC Contracts</li>
            <li className="transition-colors duration-300 hover:text-[#d7b153]">Custom Fabrication</li>
          </ul>
        </div>

        <div>
          <p className="nav-font mb-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-[#d7b153]">
            Contact
          </p>
          <ul className="space-y-1.5 text-[16px]">
            <li>+91 XXXXX XXXXX</li>
            <li>info@reliefTower.com</li>
            <li>India</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-9 flex w-full max-w-[1220px] flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-[13px] text-[#a9b8d3]/70">
        <p>© 2026 Relief Tower Private Limited. All rights reserved.</p>
        <p>Powering India&apos;s Grid Since 2009</p>
      </div>
    </footer>
  );
};

export default ContactFooterSection;
