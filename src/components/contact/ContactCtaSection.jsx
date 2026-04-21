const ContactCtaSection = () => {
  return (
    <section className="relative border-y border-[#b7923f] bg-[#0a2550]/36 px-4 py-24 sm:px-6 sm:py-28 lg:px-10 lg:py-32 xl:px-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#d7b153] shadow-[0_0_14px_rgba(215,177,83,0.7)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#d7b153] shadow-[0_0_14px_rgba(215,177,83,0.7)]" />

      <div className="mx-auto w-full max-w-[1200px] text-center">
        <p className="nav-font mb-3 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
          Ready To Start?
        </p>
        <h2 className="display-font text-[3.8rem] leading-[0.9] font-semibold uppercase sm:text-[5.2rem] lg:text-[6rem]">
          <span className="text-white">Get a </span>
          <span className="text-[#d7b153]">Quote</span>
          <span className="block text-white">Today</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[62ch] text-[15px] leading-[1.75] text-[#dbe5f5]/85">
          Our team responds within 48 hours with a detailed site assessment and
          proposal.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            className="hero-btn nav-font min-h-[58px] border border-[#d7b153] bg-[#d7b153] px-12 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0a2348] hover:shadow-[0_0_20px_rgba(215,177,83,0.45)]"
          >
            Contact Us Now
          </button>
          <button
            type="button"
            className="hero-btn nav-font min-h-[58px] border border-[#d7b153]/45 px-12 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d7b153] hover:border-[#d7b153] hover:bg-[#d7b153]/14 hover:shadow-[0_0_20px_rgba(215,177,83,0.35)]"
          >
            View Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactCtaSection;
