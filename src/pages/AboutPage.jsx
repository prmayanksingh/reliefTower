const highlights = [
  "ISO-aligned manufacturing quality assurance",
  "IS-certified & safety-trained installation workforce",
  "Pan-India project execution capability",
  "Approved vendor for major power utilities",
  "On-time delivery, every single project",
];

const AboutPage = () => {
  return (
    <section id="about" className="about-background relative min-h-screen text-white">
      <div className="absolute inset-0 bg-[#031129]/66" />

      <div className="relative z-10 grid w-full items-start gap-10 px-4 pb-16 pt-0 sm:px-6 lg:min-h-[calc(100vh-84px)] lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-0 lg:px-0 lg:pb-0 lg:pt-0 xl:min-h-[820px]">
        <div className="about-image-panel relative min-h-[520px] overflow-hidden lg:min-h-full">
          <div className="about-image-inner h-full w-full bg-[#2a4878]" />
          <div className="pointer-events-none absolute inset-0 bg-[#051a3c]/28" />

          <div className="absolute bottom-0 left-0 border-r border-t border-[#b7923f] bg-[#d7b153] px-6 py-5 text-[#0a2348]">
            <p className="display-font text-5xl leading-none font-semibold">15+</p>
            <p className="nav-font mt-1 text-[10px] font-semibold uppercase tracking-[0.22em]">
              Years in Industry
            </p>
          </div>
        </div>

        <div className="px-0 lg:px-10 lg:pt-16 lg:pb-10 xl:px-14 xl:pt-20 2xl:px-20">
          <p className="nav-font mb-2 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
            About Relief Tower
          </p>
          <h2 className="display-font text-[2.7rem] leading-[0.94] uppercase sm:text-[3.8rem] lg:text-[4.8rem]">
            <span className="block text-white">Serving India</span>
            <span className="block text-[#d7b153]">Since 2009</span>
          </h2>

          <span className="mt-4 block h-[2px] w-14 bg-[#d7b153]" />

          <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.8] text-[#e9edf5]/86">
            Relief Tower Private Limited has grown from a specialised component
            supplier to a full-service transmission infrastructure company, serving
            utilities, EPC contractors and government agencies across 20+ Indian
            states. Our in-house facility produces IS-certified nutboards, hardware
            and fastener systems engineered for extreme field conditions.
          </p>

          <div className="mt-8 space-y-1.5">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 border-b border-white/10 py-2"
              >
                <span className="text-[11px] text-[#d7b153]">◆</span>
                <p className="text-[14px] text-[#dde5f3]/90">{item}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="hero-btn nav-font mt-8 border border-[#d7b153] bg-[#d7b153] px-10 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0a2348] hover:bg-[#e4c46b]"
          >
            Work With Us →
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
