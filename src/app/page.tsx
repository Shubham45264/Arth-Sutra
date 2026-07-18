import Services from "@/components/Services";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import Insights from "@/components/Insights";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-sans antialiased text-[#334155]">
      <SiteHeader />

      <section className="w-full relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-36 bg-gradient-to-b from-[#F8FAFC] to-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B1D3A]/5 border border-[#0B1D3A]/10 text-[#0B1D3A] text-xs font-bold uppercase tracking-wider mb-8">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
                Comprehensive Financial Planning
              </div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[72px] leading-[1.1] font-black tracking-tight text-[#0B1D3A] mb-6">
                Building Wealth. Protecting Legacies.
                <span className="text-[#1E3A8A] relative inline-block ml-0 lg:ml-3">
                  Empowering Generations.
                  <span className="absolute -bottom-1 left-0 w-full h-2 bg-[#D4AF37]/30 -z-10 rounded-full"></span>
                </span>
              </h1>
              <p className="font-sans text-lg md:text-xl leading-relaxed text-[#64748B] mb-10">
                Arthasutra Financial Services Pvt. Ltd. is your trusted partner in comprehensive financial planning, helping individuals, families, professionals, entrepreneurs, and businesses create, protect, and transfer wealth with confidence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#contact" className="inline-flex items-center justify-center rounded-full bg-[#0B1D3A] text-[#FFFFFF] px-8 py-4 text-base font-semibold hover:bg-[#1E3A8A] transition-all duration-300 shadow-[0_8px_20px_rgb(11,29,58,0.2)] hover:shadow-[0_12px_24px_rgb(11,29,58,0.3)] hover:-translate-y-1">
                  Schedule a Consultation
                </Link>
                <Link href="#services" className="inline-flex items-center justify-center rounded-full border-2 border-[#E2E8F0] bg-[#FFFFFF] text-[#0B1D3A] px-8 py-4 text-base font-semibold hover:border-[#0B1D3A] transition-all duration-300 hover:shadow-sm">
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end mt-8 lg:mt-0">
              <div className="relative w-full max-w-[420px] bg-gradient-to-br from-[#0B1D3A] to-[#1E3A8A] text-[#FFFFFF] rounded-3xl p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(11,29,58,0.3)] border border-[#FFFFFF]/10 overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-[#D4AF37]/20 blur-3xl group-hover:bg-[#D4AF37]/30 transition-all duration-700"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-[#F8FAFC]/10 blur-2xl"></div>

                <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 pb-5 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
                    </span>
                    <span className="text-xs font-mono tracking-widest text-[#FFFFFF]/80 font-semibold">WEALTH PLAN ACTIVE</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-1 rounded-md">TRUST</span>
                </div>

                <div className="my-8 space-y-5 relative z-10">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      ["Create", "Wealth"],
                      ["Protect", "Family"],
                      ["Grow", "Capital"],
                      ["Transfer", "Legacy"],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-[#FFFFFF]/5 p-4 rounded-xl border border-[#FFFFFF]/5 backdrop-blur-sm">
                        <span className="text-[10px] uppercase tracking-wider text-[#FFFFFF]/60 block mb-1">{label}</span>
                        <span className={`font-display text-xl font-bold ${value === "Capital" ? "text-[#D4AF37]" : "text-[#FFFFFF]"}`}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#0B1D3A]/40 rounded-xl p-4 border border-[#FFFFFF]/5 relative z-10 backdrop-blur-md">
                  <p className="text-xs font-medium text-[#FFFFFF]/90 leading-relaxed">
                    Personalized financial strategies backed by leading financial institutions and guided by long-term relationships.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-[#F8FAFC] to-transparent -z-10"></div>
        <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-[#1E3A8A]/5 blur-3xl -z-10"></div>
      </section>

      <Stats />

      <div id="about" className="pt-12">
        <Banner />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="philosophy">
        <Insights />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <Footer />
    </div>
  );
}
