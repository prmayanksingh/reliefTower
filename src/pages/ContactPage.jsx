import ContactCtaSection from "../components/contact/ContactCtaSection";
import ContactInquirySection from "../components/contact/ContactInquirySection";
import ContactFooterSection from "../components/contact/ContactFooterSection";

const ContactPage = () => {
  return (
    <section id="contact" className="services-background relative text-white">
      <div className="absolute inset-0 bg-[#031129]/68" />
      <div className="relative z-10">
        <ContactCtaSection />
        <ContactInquirySection />
        <ContactFooterSection />
      </div>
    </section>
  );
};

export default ContactPage;
