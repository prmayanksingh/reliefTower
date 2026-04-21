const leftFeature = {
  title: "132kV Line",
  subtitle: "Rajasthan",
};

const rightTopCards = [
  { title: "220kV Towers", subtitle: "Maharashtra" },
  { title: "Network Rollout", subtitle: "Uttar Pradesh" },
];

const rightBottomCards = [
  { title: "Annual Maintenance", subtitle: "Madhya Pradesh" },
  { title: "Substation Kit", subtitle: "Gujarat" },
  { title: "Conductor Stringing", subtitle: "Bihar" },
];

const ProjectCard = ({ title, subtitle, isLarge = false }) => {
  return (
    <article
      className={`group relative overflow-hidden border border-[#9f8441]/35 bg-[#0a2550]/48 ${
        isLarge ? "min-h-[700px]" : "min-h-[320px]"
      }`}
    >
      <div className="absolute inset-0">
        <div className="project-image-inner h-full w-full bg-[#2a4878] transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-[#051a3e]/52 transition-colors duration-300 group-hover:bg-[#051a3e]/35" />
      </div>

      <div className="relative z-10 flex h-full items-end p-6">
        <div className="project-text-wrap border-l border-[#d7b153]/75 pl-4 transition-transform duration-300 group-hover:-translate-y-2">
          <h3
            className={`display-font uppercase text-white ${
              isLarge ? "text-[2.25rem] leading-[1.02]" : "text-[1.5rem] leading-[1.06]"
            }`}
          >
            {title}
          </h3>
          <p className={`mt-1 text-[#dbe5f5]/82 ${isLarge ? "text-[14px]" : "text-[12px]"}`}>
            {subtitle}
          </p>
        </div>
      </div>
    </article>
  );
};

const ProjectsPage = () => {
  return (
    <section id="projects" className="services-background relative min-h-[120vh] text-white lg:min-h-[135vh]">
      <div className="absolute inset-0 bg-[#031129]/68" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 pb-20 pt-28 sm:px-6 lg:px-10 lg:pt-32 xl:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="nav-font mb-2 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
              Our Work
            </p>
            <h2 className="display-font text-[2.7rem] leading-[0.94] uppercase sm:text-[3.8rem] lg:text-[4.6rem]">
              <span className="text-white">Featured </span>
              <span className="text-[#d7b153]">Projects</span>
            </h2>
          </div>

          <p className="max-w-[30ch] text-right text-[14px] leading-[1.7] text-[#dbe5f5]/75">
            800+ projects delivered across India&apos;s power infrastructure network.
          </p>
        </div>

        <div className="mt-10 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <ProjectCard
            isLarge
            title={leftFeature.title}
            subtitle={leftFeature.subtitle}
          />

          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {rightTopCards.map((card) => (
                <ProjectCard
                  key={card.title}
                  title={card.title}
                  subtitle={card.subtitle}
                />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {rightBottomCards.map((card) => (
                <ProjectCard
                  key={card.title}
                  title={card.title}
                  subtitle={card.subtitle}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
