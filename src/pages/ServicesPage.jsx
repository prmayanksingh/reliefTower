const services = [
  {
    icon: "⚕",
    index: "01",
    title: "Nutboard Manufacturing",
    description:
      "High-strength precision nutboard assemblies for all voltage class transmission towers. IS-certified, galvanised for extreme outdoor durability.",
  },
  {
    icon: "△",
    index: "02",
    title: "Tower Installation",
    description:
      "End to end erection of 11kV to 220kV lattice steel towers. Foundation, assembly and conductor stringing by IS-certified teams across India.",
  },
  {
    icon: "⎈",
    index: "03",
    title: "Maintenance & AMC",
    description:
      "Scheduled preventive maintenance, annual contracts, tower inspections, anti corrosion treatments and emergency repair nationwide.",
  },
];

const ServicesPage = () => {
  return (
    <section id="services" className="services-background relative min-h-screen text-white">
      <div className="absolute inset-0 bg-[#031129]/68" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 pb-24 pt-32 sm:px-6 sm:pb-28 lg:px-10 lg:pb-32 lg:pt-36 xl:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="nav-font mb-2 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
              Core Services
            </p>
            <h2 className="display-font text-[2.7rem] leading-[0.94] font-medium uppercase sm:text-[3.8rem] lg:text-[4.6rem]">
              <span className="block text-white">What We Do</span>
              <span className="block text-[#5a6f95]">Best For You</span>
            </h2>
          </div>

          <a
            href="#services"
            className="nav-font text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d7b153] hover:text-[#e4c46b]"
          >
            All Services →
          </a>
        </div>

        <div className="mt-14 grid border border-[#9f8441]/55 md:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative min-h-[335px] border-b border-r border-[#9f8441]/45 bg-[#0a2550]/52 p-6 transition-all duration-300 hover:bg-[#203860]/56 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] sm:min-h-[360px] md:border-b-0 last:border-r-0 lg:min-h-[390px]"
            >
              <span className="display-font pointer-events-none absolute right-6 top-4 text-[5.5rem] leading-none font-extrabold text-[#b59a56]/24 transition-colors duration-300 group-hover:text-[#c6ac66]/35">
                {service.index}
              </span>

              <div className="mb-6 flex h-16 w-16 items-center justify-center border border-[#d7b153]/35 bg-[#17345e]/80 text-[1.7rem] text-[#d7b153] transition-colors duration-300 group-hover:border-[#e7cb82]/55 group-hover:text-[#e7cb82]">
                {service.icon}
              </div>

              <h3 className="display-font max-w-[13ch] text-[2rem] leading-[1.02] uppercase text-white">
                {service.title}
              </h3>

              <p className="mt-3 max-w-[38ch] text-[14px] leading-[1.75] text-[#e9edf5]/84">
                {service.description}
              </p>

              <p className="nav-font mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d7b153] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Learn More →
              </p>

              <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-[#d7b153] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
