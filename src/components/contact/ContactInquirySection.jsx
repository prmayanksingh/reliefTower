const ContactInquirySection = () => {
  return (
    <section className="grid border-b border-[#9f8441]/35 lg:grid-cols-2">
      <div className="bg-[#0a2550]/30 px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-12">
        <p className="nav-font mb-3 text-[10px] uppercase tracking-[0.35em] text-[#d7b153]">
          Reach Out
        </p>
        <h3 className="display-font text-[3rem] leading-[0.92] uppercase sm:text-[4rem]">
          Let&apos;s Work
          <span className="block">Together</span>
        </h3>

        <p className="mt-5 max-w-[48ch] text-[14px] leading-[1.8] text-[#dbe5f5]/85">
          Our team is ready to assist with project assessments, product inquiries
          and AMC discussions. We respond within 24 hours.
        </p>

        <div className="mt-12 space-y-8">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 items-center justify-center border border-[#9f8441]/35 bg-[#223962]/75 text-[#d7b153]">
              ☏
            </div>
            <div>
              <p className="nav-font text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d7b153]">
                Phone
              </p>
              <p className="text-[14px] text-[#dbe5f5]/85">+91 XXXXX XXXXX</p>
              <p className="text-[14px] text-[#dbe5f5]/85">+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 items-center justify-center border border-[#9f8441]/35 bg-[#223962]/75 text-[#d7b153]">
              ✉
            </div>
            <div>
              <p className="nav-font text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d7b153]">
                Email
              </p>
              <p className="text-[14px] text-[#dbe5f5]/85">info@reliefTower.com</p>
              <p className="text-[14px] text-[#dbe5f5]/85">sales@reliefTower.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 items-center justify-center border border-[#9f8441]/35 bg-[#223962]/75 text-[#d7b153]">
              ⌖
            </div>
            <div>
              <p className="nav-font text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d7b153]">
                Address
              </p>
              <p className="text-[14px] text-[#dbe5f5]/85">Relief Tower Private Limited</p>
              <p className="text-[14px] text-[#dbe5f5]/85">India</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="nav-font mt-10 w-full max-w-[430px] bg-[#0f9f9a] px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#10b1ab]"
        >
          ◉ Chat On WhatsApp
        </button>
      </div>

      <div className="bg-[#0a2550]/24 px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-12">
        <h3 className="display-font text-[2.6rem] leading-[0.95] uppercase sm:text-[3.6rem]">
          Send an Inquiry
        </h3>

        <form className="mt-8 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="nav-font mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b153]">
                Full Name
              </label>
              <input
                className="w-full border border-[#3f537b] bg-[#243f6a]/70 px-4 py-3 text-[14px] text-white outline-none placeholder:text-[#a9b8d3]/65 focus:border-[#d7b153]"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="nav-font mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b153]">
                Phone Number
              </label>
              <input
                className="w-full border border-[#3f537b] bg-[#243f6a]/70 px-4 py-3 text-[14px] text-white outline-none placeholder:text-[#a9b8d3]/65 focus:border-[#d7b153]"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
          </div>

          <div>
            <label className="nav-font mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b153]">
              Email Address
            </label>
            <input
              className="w-full border border-[#3f537b] bg-[#243f6a]/70 px-4 py-3 text-[14px] text-white outline-none placeholder:text-[#a9b8d3]/65 focus:border-[#d7b153]"
              placeholder="you@email.com"
            />
          </div>

          <div>
            <label className="nav-font mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b153]">
              Service Required
            </label>
            <select className="w-full border border-[#3f537b] bg-[#243f6a]/70 px-4 py-3 text-[14px] text-[#dbe5f5]/85 outline-none focus:border-[#d7b153]">
              <option>Select a service</option>
              <option>Tower Installation</option>
              <option>Maintenance & AMC</option>
              <option>Hardware Supply</option>
            </select>
          </div>

          <div>
            <label className="nav-font mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b153]">
              Message / Requirements
            </label>
            <textarea
              rows={4}
              className="w-full border border-[#3f537b] bg-[#243f6a]/70 px-4 py-3 text-[14px] text-white outline-none placeholder:text-[#a9b8d3]/65 focus:border-[#d7b153]"
              placeholder="Describe your project or requirements"
            />
          </div>

          <button
            type="button"
            className="nav-font mt-2 w-full border border-[#d7b153] bg-[#d7b153] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0a2348] transition-all hover:shadow-[0_0_20px_rgba(215,177,83,0.4)]"
          >
            Send Inquiry →
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactInquirySection;
