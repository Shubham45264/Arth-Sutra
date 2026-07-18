import Link from "next/link";

export default function Insights() {
  return (
    <section className="w-full bg-[#F8FAFC] py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-3">
              Wealth Philosophy
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-[#0B1D3A] leading-tight">
              Wealth is not measured merely by what you earn.
            </h2>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-8 md:p-10 shadow-sm border border-[#E2E8F0]/50">
            <p className="text-xl md:text-2xl font-display text-[#0B1D3A] leading-relaxed mb-6">
              It is measured by what you protect, grow, and ultimately pass on.
            </p>
            <p className="text-base text-[#64748B] leading-relaxed mb-8">
              From life and health insurance to investments, lending solutions, alternative investments, and corporate advisory, we deliver unbiased financial solutions designed around your goals - not products.
            </p>
            <div className="border-t border-[#E2E8F0] pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
                Your Trust. Our Expertise. Your Wealth.
              </h3>
              <Link href="#contact" className="inline-flex items-center justify-center rounded-full bg-[#0B1D3A] text-[#FFFFFF] px-6 py-3 text-sm font-semibold hover:bg-[#1E3A8A] transition-all duration-300">
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
