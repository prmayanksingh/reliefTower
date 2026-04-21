const strengths = [
  {
    icon: "✓",
    title: "IS Certified Quality",
    description:
      "All components manufactured to Indian Standards with rigorous quality control at every stage of production.",
  },
  {
    icon: "◷",
    title: "On-Time Delivery",
    description:
      "Committed to project timelines with dedicated project management teams ensuring every deadline is met.",
  },
  {
    icon: "◌",
    title: "Expert Teams",
    description:
      "Trained and certified engineers, surveyors and installation crews with deep domain expertise in power sector.",
  },
  {
    icon: "⌂",
    title: "Pan-India Presence",
    description:
      "Active projects across 20+ states with local teams and supply chains ensuring responsive delivery nationwide.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Site Survey",
    description:
      "Ground assessment, soil testing and tower design finalisation for every project location.",
  },
  {
    number: "02",
    title: "Manufacturing",
    description:
      "Nutboards, hardware and components fabricated in-house to exact IS specifications.",
  },
  {
    number: "03",
    title: "Installation",
    description:
      "Foundation work, tower erection and conductor stringing by our certified field teams.",
  },
  {
    number: "04",
    title: "Handover & AMC",
    description:
      "Testing, commissioning, full documentation and ongoing maintenance support.",
  },
];

const WhyUsPage = () => {
  return (
    <section id="why-us" className="services-background relative min-h-screen text-white">
      <div className="absolute inset-0 bg-[#031129]/68" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 pb-20 pt-28 sm:px-6 lg:px-10 lg:pt-32 xl:px-12">
        <div className="text-center">
          <p className="nav-font mb-2 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
            Why Choose Us
          </p>
          <h2 className="display-font text-[2.7rem] leading-[0.94] uppercase sm:text-[3.8rem] lg:text-[4.6rem]">
            <span className="text-white">Our Key </span>
            <span className="text-[#d7b153]">Strengths</span>
          </h2>
          <span className="mx-auto mt-4 block h-[2px] w-14 bg-[#d7b153]" />
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden border border-[#9f8441]/35 bg-[#0a2550]/52 px-5 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(215,177,83,0.22)] sm:min-h-[300px] lg:min-h-[330px]"
            >
              <span className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-[#d7b153] transition-transform duration-300 group-hover:scale-x-100" />

              <div className="mb-7 flex h-16 w-16 items-center justify-center border border-[#d7b153]/35 bg-[#17345e]/80 text-[1.8rem] text-[#d7b153]">
                {item.icon}
              </div>

              <h3 className="display-font text-[1.7rem] leading-[1.06] uppercase text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-[13px] leading-[1.7] text-[#e9edf5]/84">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-28 border border-[#9f8441]/35 bg-[#112f62]/45 px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="text-center">
            <p className="nav-font mb-2 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
              How We Work
            </p>
            <h2 className="display-font text-[2.7rem] leading-[0.94] uppercase sm:text-[3.8rem] lg:text-[4.6rem]">
              <span className="text-white">Our </span>
              <span className="text-[#d7b153]">Process</span>
            </h2>
          </div>

          <div className="relative mx-auto mt-14 max-w-[1160px]">
            <span className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-[#7f8fb1]/35 md:block" />

            <div className="grid gap-12 md:grid-cols-4 md:gap-8">
              {processSteps.map((step) => (
                <article key={step.number} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#9f8441]/45 bg-[#183a70]/45 text-[2.2rem] font-semibold text-[#d7b153] shadow-[0_0_0_5px_rgba(8,31,69,0.55)]">
                    {step.number}
                  </div>
                  <h3 className="display-font mt-6 text-[1.7rem] leading-[1.05] uppercase text-white">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-4 max-w-[28ch] text-[14px] leading-[1.7] text-[#e9edf5]/84">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsPage;
