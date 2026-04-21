const productCards = [
  {
    tag: "Tower Hardware",
    title: "Nutboards",
    description:
      "High-strength nutboard assemblies for all voltage class transmission towers. Galvanised and SS variants.",
  },
  {
    tag: "Fasteners",
    title: "Tower Bolts & Nuts",
    description:
      "Precision hex bolts, U-bolts, washers and lock nuts engineered for long-term outdoor reliability.",
  },
  {
    tag: "Earthing",
    title: "Earthing Materials",
    description:
      "Earthing rods, strips and clamps for tower earthing systems. IS standard copper and GI options.",
  },
  {
    tag: "Connectors",
    title: "Clamps & Connectors",
    description:
      "Suspension and tension clamps, T-connectors and jumper terminals for conductor stringing on towers.",
  },
  {
    tag: "Kits",
    title: "Tower Hardware Kits",
    description:
      "Complete hardware kits for tower erection - all nuts, bolts, washers and plates per drawing spec.",
  },
  {
    tag: "Custom",
    title: "Custom Fabrications",
    description:
      "Custom steel components and brackets manufactured to client drawings for special tower designs.",
  },
];

const ProductsPage = () => {
  return (
    <section id="products" className="services-background relative min-h-screen text-white">
      <div className="absolute inset-0 bg-[#031129]/68" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 pb-28 pt-28 sm:px-6 sm:pb-32 lg:px-10 lg:pb-36 lg:pt-32 xl:px-12">
        <div className="text-center">
          <p className="nav-font mb-2 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
            Product Range
          </p>
          <h2 className="display-font text-[2.7rem] leading-[0.94] uppercase sm:text-[3.8rem] lg:text-[4.6rem]">
            <span className="text-white">What We </span>
            <span className="text-[#d7b153]">Manufacture</span>
          </h2>
          <span className="mx-auto mt-4 block h-[2px] w-14 bg-[#d7b153]" />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {productCards.map((item) => (
            <article
              key={item.title}
              className="group h-[460px] border border-[#9f8441]/35 bg-[#0a2550]/52 transition-all duration-300 hover:-translate-y-1 hover:border-[#b89a52]/55 hover:shadow-[0_0_28px_rgba(215,177,83,0.22)] sm:h-[490px]"
            >
              <div className="h-1/2 overflow-hidden border-b border-[#9f8441]/25 bg-[#2a4878]">
                <div className="h-full w-full bg-gradient-to-br from-[#3a5b8e] to-[#2a4878] transition-transform duration-500 group-hover:scale-110" />
              </div>

              <div className="flex h-1/2 flex-col justify-between px-5 py-5">
                <span className="nav-font mb-2 inline-flex w-fit border border-[#9f8441]/35 bg-[#223962]/70 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.25em] text-[#d7b153]">
                  {item.tag}
                </span>
                <h3 className="display-font text-[1.85rem] leading-[1.02] uppercase text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#e9edf5]/84">
                  {item.description}
                </p>

                <button
                  type="button"
                  className="nav-font mt-3 w-full border border-[#9f8441]/45 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d7b153] transition-all duration-300 hover:border-[#d7b153] hover:bg-[#d7b153]/14 hover:text-[#f4d894]"
                >
                  Request Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;
