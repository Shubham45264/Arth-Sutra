import Link from "next/link";
import { serviceDetails } from "@/data/services";

const services = [
  ...serviceDetails.map((service) => ({
    title: service.title,
    description: service.description,
    href: `/services/${service.slug}`,
  })),
  {
    title: "Corporate Risk Management",
    description: "Risk advisory for businesses seeking stronger financial resilience.",
    href: "/#contact",
  },
  {
    title: "Succession Planning",
    description: "Structured planning to transfer wealth smoothly across generations.",
    href: "/#contact",
  },
  {
    title: "Retirement Planning",
    description: "Retirement strategies built for independence, stability, and dignity.",
    href: "/#contact",
  },
];

function ServiceIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v12m6-6H6"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3l7 4v5c0 4.5-2.9 7.8-7 9-4.1-1.2-7-4.5-7-9V7l7-4z"></path>
    </svg>
  );
}

export default function Services() {
  return (
    <section className="w-full py-24 px-6 bg-[#F8FAFC] relative">
      <div className="absolute top-20 left-0 w-72 h-72 bg-[#1E3A8A]/5 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-3">
              Our Core Services
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#0B1D3A] leading-tight">
              Comprehensive solutions for every stage of wealth.
            </h2>
          </div>
          <p className="text-base text-[#64748B] max-w-sm leading-relaxed border-l-2 border-[#D4AF37] pl-4">
            From protection and investments to lending, corporate advisory, succession, and retirement planning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative bg-[#FFFFFF] rounded-2xl p-7 border border-[#E2E8F0]/40 shadow-sm hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] transition-all duration-500 overflow-hidden hover:-translate-y-2 flex flex-col justify-between min-h-[240px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A] to-[#0B1D3A] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0B1D3A] group-hover:bg-[#FFFFFF]/10 group-hover:border-[#FFFFFF]/20 group-hover:text-[#D4AF37] transition-all duration-500 shadow-sm group-hover:shadow-lg">
                    <ServiceIcon />
                  </div>
                  <span className="font-mono text-xl font-bold text-[#E2E8F0] group-hover:text-[#FFFFFF]/20 transition-colors duration-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0B1D3A] group-hover:text-[#FFFFFF] mb-3 transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed group-hover:text-[#F8FAFC]/80 transition-colors duration-500">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
