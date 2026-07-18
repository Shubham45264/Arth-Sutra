import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import Link from "next/link";

export const metadata = {
  title: "About Arthasutra Financial Services | Integrated Financial Advisory",
  description:
    "Learn about Arthasutra Financial Services Pvt. Ltd., a modern financial advisory firm focused on strategic planning, disciplined investing, and risk management.",
};

const values = [
  "Integrity",
  "Transparency",
  "Customer First",
  "Professional Excellence",
  "Long-Term Relationships",
  "Continuous Learning",
];

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-sans antialiased text-[#334155]">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#FFFFFF] px-6 py-20 md:py-28">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-4">
                About Us
              </span>
              <h1 className="font-display text-4xl md:text-6xl lg:text-[72px] leading-[1.05] font-black tracking-tight text-[#0B1D3A] mb-8">
                Creating Financial Confidence Since Day One
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-[#64748B] max-w-3xl">
                Arthasutra Financial Services Pvt. Ltd. is a modern financial advisory firm dedicated to helping clients achieve long-term financial independence through strategic planning, disciplined investing, and comprehensive risk management.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-[#0B1D3A] p-8 text-[#FFFFFF] shadow-[0_20px_50px_rgba(11,29,58,0.2)]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">Our Philosophy</span>
                <p className="font-display text-3xl font-bold leading-tight mt-5">
                  Financial success begins with understanding your aspirations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-4xl md:text-5xl font-black text-[#0B1D3A]">
                Who We Are
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-[#64748B]">
                Rather than recommending products, we design customized financial solutions aligned with your life goals, income, liabilities, and future responsibilities.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-[#64748B]">
                Whether you are an individual investor, HNI, NRI, business owner, or corporate organization, our team provides professional guidance across every stage of your financial journey.
              </p>
            </div>

            <div className="lg:col-span-5 grid gap-6">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
                <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-3">Vision</span>
                <p className="text-[#0B1D3A] text-lg leading-relaxed font-medium">
                  To become India&apos;s most trusted integrated financial advisory platform by delivering ethical advice, exceptional client experience, and long-term wealth creation.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
                <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-3">Mission</span>
                <p className="text-[#0B1D3A] text-lg leading-relaxed font-medium">
                  To simplify financial decision-making through personalized advice, technology-driven solutions, and lifelong relationships.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-3">
                  Core Values
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0B1D3A]">
                  Principles that guide every recommendation.
                </h2>
              </div>
              <Link href="/services" className="inline-flex items-center justify-center rounded-full bg-[#0B1D3A] text-[#FFFFFF] px-6 py-3 text-sm font-semibold hover:bg-[#1E3A8A] transition-all duration-300">
                Explore Services
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {values.map((value) => (
                <div key={value} className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0]/60 p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#0B1D3A]">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0B1D3A]">{value}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
