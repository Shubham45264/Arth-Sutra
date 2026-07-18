import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="w-full bg-[#0B1D3A] text-[#FFFFFF] py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1E3A8A]/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-[#D4AF37]"></span>
              Why Arthasutra
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 text-[#F8FAFC]">
              More Than Financial Products.
              <span className="block text-[#D4AF37] italic font-light">We Build Financial Confidence.</span>
            </h2>

            <p className="text-lg text-[#E2E8F0]/90 leading-relaxed mb-8">
              At Arthasutra, we believe every financial decision should move you closer to your life&apos;s aspirations. Whether you&apos;re building wealth, protecting your family, planning retirement, or expanding your business, our experts provide personalized strategies backed by leading financial institutions.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1E3A8A]/20 flex items-center justify-center shrink-0 border border-[#1E3A8A]/50">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12a8 8 0 11-16 0 8 8 0 0116 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#FFFFFF] mb-1">Goal-Led Planning</h4>
                  <p className="text-sm text-[#E2E8F0]/70">Advice designed around your priorities, responsibilities, and long-term aspirations.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1E3A8A]/20 flex items-center justify-center shrink-0 border border-[#1E3A8A]/50">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3l7 4v5c0 4.5-2.9 7.8-7 9-4.1-1.2-7-4.5-7-9V7l7-4z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#FFFFFF] mb-1">Trusted Access</h4>
                  <p className="text-sm text-[#E2E8F0]/70">Solutions across insurance, investments, lending, alternatives, and corporate advisory.</p>
                </div>
              </div>
            </div>

            <Link href="#contact" className="inline-flex items-center gap-2 text-[#D4AF37] font-semibold hover:text-[#FFFFFF] transition-colors group">
              Schedule a Consultation
              <span className="w-8 h-8 rounded-full border border-[#D4AF37] flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#0B1D3A] transition-all">
                &rarr;
              </span>
            </Link>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative h-[500px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl border border-[#E2E8F0]/10 group">
              <div className="absolute inset-0 bg-[#1E3A8A]/10 mix-blend-overlay z-10"></div>
              <Image
                src="/images/team.png"
                alt="Arthasutra financial planning team"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A] via-[#0B1D3A]/40 to-transparent z-10"></div>

              <div className="absolute bottom-8 left-8 right-8 bg-[#FFFFFF]/10 backdrop-blur-md border border-[#FFFFFF]/20 p-6 rounded-xl z-20 shadow-xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] block mb-3">Relationship-Driven Advisory</span>
                <p className="text-sm md:text-base text-[#FFFFFF]/90 leading-relaxed">
                  Your financial strategy should be personal, practical, and built to serve both today&apos;s needs and tomorrow&apos;s legacy.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/20 backdrop-blur-xl z-0 hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
