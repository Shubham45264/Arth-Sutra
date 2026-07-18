import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import { serviceDetails } from "@/data/services";
import Link from "next/link";

export const metadata = {
  title: "Financial Advisory Services | Arthasutra Financial Services",
  description:
    "Explore Arthasutra services including life insurance, health insurance, mutual funds, loans, alternative investments, PMS, AIF, GIFT City investments, and structured products.",
};

export default function ServicesPage() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-sans antialiased text-[#334155]">
      <SiteHeader />

      <main>
        <section className="px-6 py-20 md:py-28 bg-gradient-to-b from-[#F8FAFC] to-[#FFFFFF]">
          <div className="max-w-7xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-4">
              Services
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-[72px] leading-[1.05] font-black tracking-tight text-[#0B1D3A] max-w-4xl mb-8">
              Integrated financial solutions for protection, growth, and legacy.
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-[#64748B] max-w-3xl">
              Explore dedicated advisory services designed around your goals, risk profile, responsibilities, and long-term financial journey.
            </p>
          </div>
        </section>

        <section className="px-6 py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceDetails.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative bg-[#FFFFFF] rounded-2xl p-8 border border-[#E2E8F0]/50 shadow-sm hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] transition-all duration-500 overflow-hidden hover:-translate-y-2 min-h-[290px]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A] to-[#0B1D3A] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
                <div className="relative z-10">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] block mb-4">
                    {service.eyebrow}
                  </span>
                  <h2 className="font-display text-3xl font-bold text-[#0B1D3A] group-hover:text-[#FFFFFF] mb-4 transition-colors duration-500">
                    {service.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#64748B] group-hover:text-[#F8FAFC]/80 transition-colors duration-500 mb-8">
                    {service.description}
                  </p>
                  <span className="text-sm font-semibold text-[#1E3A8A] group-hover:text-[#D4AF37] transition-colors">
                    View Service Details
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
