const stats = [
  { label: "Projects Completed", value: "500+" },
  { label: "Years Experience", value: "15+" },
  { label: "States Served", value: "20+" },
  { label: "Client Satisfaction", value: "99%" },
];

const marqueeItems = [
  "Tower Installation",
  "Maintenance & AMC",
  "11kV - 220kV",
  "Pan-India Projects",
  "ISO Certified Quality",
  "Transmission Systems",
];

const HomePage = () => {
  return (
    <section id="home" className="hero-background relative min-h-screen text-white">
      <div className="absolute inset-0 bg-[#031129]/68" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1500px] flex-col justify-center px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-30 lg:px-10 lg:pb-20 lg:pt-32 xl:px-12">
        <div className="grid items-center gap-10 lg:gap-14 xl:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="nav-font mb-4 text-[9px] uppercase tracking-[0.3em] text-[#d7b153] sm:mb-5 sm:text-[10px] sm:tracking-[0.36em] lg:text-[11px] lg:tracking-[0.42em]">
              Transmission Tower Specialists | India
            </p>

            <h1 className="display-font max-w-4xl text-[3.2rem] leading-[0.9] font-semibold uppercase sm:text-[4.3rem] lg:text-[5.5rem] xl:text-[6.6rem] 2xl:text-[7.4rem]">
              <span className="block text-white">Leading</span>
              <span className="block text-[#d7b153]">Manu-</span>
              <span className="hero-outline-text block">Facturers</span>
            </h1>

            <p className="mt-4 max-w-[620px] text-[14px] leading-[1.65] text-slate-100 sm:mt-5 sm:text-[15px] lg:text-[17px]">
              Precision-engineered nut bolt manufacturing, tower installation and
              maintenance powering India&apos;s national grid since 2009.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <button
                type="button"
                className="hero-btn nav-font border border-[#d7b153] bg-[#d7b153] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#0a2348] hover:bg-[#e4c46b] hover:shadow-[0_0_18px_rgba(215,177,83,0.45)] sm:px-7 sm:py-3 sm:text-[11px] sm:tracking-[0.19em] lg:px-9 lg:py-[14px] lg:text-[12px] lg:tracking-[0.21em]"
              >
                Request a Quote
              </button>
              <button
                type="button"
                className="hero-btn nav-font border border-[#d7b153] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#d7b153] hover:bg-[#d7b153]/14 hover:shadow-[0_0_18px_rgba(215,177,83,0.35)] sm:px-7 sm:py-3 sm:text-[11px] sm:tracking-[0.19em] lg:px-9 lg:py-[14px] lg:text-[12px] lg:tracking-[0.21em]"
              >
                Explore Services
              </button>
            </div>
          </div>

          <div className="flex justify-center xl:justify-end">
            <div className="h-[230px] w-[230px] border border-white/40 bg-white/95 shadow-[0_18px_70px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-[#d7b153] hover:shadow-[0_0_24px_rgba(215,177,83,0.35)] sm:h-[270px] sm:w-[270px] lg:h-[310px] lg:w-[310px] xl:h-[330px] xl:w-[330px]" />
          </div>
        </div>
      </div>

      <div className="relative z-10 border-y border-white/15 bg-[#05214a]/55">
        <div className="grid w-full grid-cols-2 px-0 sm:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="group border-r border-white/15 py-4 text-center transition-colors duration-300 hover:bg-[#d7b153]/10 sm:py-5 sm:[&:nth-child(2n)]:border-r-0 lg:py-6 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0"
            >
              <p className="display-font text-[2.2rem] font-semibold text-[#d7b153] transition-colors duration-300 group-hover:text-[#e4c46b] sm:text-[2.8rem] lg:text-[3.35rem]">
                {item.value}
              </p>
              <p className="nav-font mt-1 text-[8px] uppercase tracking-[0.24em] text-slate-200/85 transition-colors duration-300 group-hover:text-[#f1dcaa] sm:text-[9px] sm:tracking-[0.28em] lg:text-[10px] lg:tracking-[0.33em]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 overflow-hidden border-y border-[#b7913a] bg-[#d7b153] py-[6px] sm:py-[7px] lg:py-[8px]">
        <div className="marquee-track nav-font flex min-w-max items-center gap-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0a2348] sm:gap-5 sm:text-[11px] sm:tracking-[0.2em] lg:gap-6 lg:text-[12px] lg:tracking-[0.24em]">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-4 sm:gap-5 lg:gap-6">
              <span className="text-[#0a2348]/75">•</span>
              <span className="whitespace-nowrap">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePage;
