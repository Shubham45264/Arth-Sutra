export default function Stats() {
  const differentiators = [
    "Holistic Financial Planning",
    "Multi-Company Product Access",
    "Unbiased Solution-Oriented Advice",
    "Relationship-Driven Approach",
    "Technology Enabled Portfolio Tracking",
    "Dedicated Wealth Managers",
  ];

  return (
    <section className="w-full bg-[#F8FAFC] py-16 px-6 -mt-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {differentiators.map((item) => (
            <div
              key={item}
              className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E2E8F0]/50 hover:shadow-[0_20px_40px_rgb(11,29,58,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#0B1D3A]">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </span>
                <div>
                  <p className="text-[#0B1D3A] font-semibold text-base leading-snug">{item}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
