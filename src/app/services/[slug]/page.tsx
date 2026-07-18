import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import { getServiceBySlug, serviceDetails } from "@/data/services";
import Link from "next/link";
import { notFound } from "next/navigation";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return serviceDetails.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Arthasutra Financial Services",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-sans antialiased text-[#334155]">
      <SiteHeader />

      <main>
        <section className="px-6 py-20 md:py-28 bg-gradient-to-b from-[#F8FAFC] to-[#FFFFFF]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <Link href="/services" className="text-sm font-semibold text-[#1E3A8A] hover:text-[#0B1D3A] transition-colors">
                Back to Services
              </Link>
              <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mt-8 mb-4">
                {service.title}
              </span>
              <h1 className="font-display text-4xl md:text-6xl lg:text-[72px] leading-[1.05] font-black tracking-tight text-[#0B1D3A] mb-8">
                {service.eyebrow}
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-[#64748B] max-w-3xl">
                {service.description}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-[#0B1D3A] p-8 text-[#FFFFFF] shadow-[0_20px_50px_rgba(11,29,58,0.2)]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">Advisory Focus</span>
                <p className="font-display text-3xl font-bold leading-tight mt-5">
                  Solutions aligned with your goals, obligations, and future responsibilities.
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
                  Solutions
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0B1D3A]">
                  {service.title} solutions we help with.
                </h2>
              </div>
              <Link href="/#contact" className="inline-flex items-center justify-center rounded-full bg-[#0B1D3A] text-[#FFFFFF] px-6 py-3 text-sm font-semibold hover:bg-[#1E3A8A] transition-all duration-300">
                Schedule a Consultation
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.solutions.map((solution) => (
                <div key={solution} className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0]/60 p-6 shadow-sm hover:shadow-[0_20px_40px_rgba(30,58,138,0.08)] transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#0B1D3A]">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0B1D3A]">{solution}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto rounded-3xl bg-[#0B1D3A] text-[#FFFFFF] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <span className="text-sm font-semibold tracking-widest uppercase text-[#D4AF37] block mb-3">
                Arthasutra Advisory
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-black leading-tight">
                Need clarity on {service.title.toLowerCase()}?
              </h2>
            </div>
            <Link href="/#contact" className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] text-[#0B1D3A] px-8 py-4 text-base font-semibold hover:bg-[#FFFFFF] transition-all duration-300">
              Talk to an Advisor
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
