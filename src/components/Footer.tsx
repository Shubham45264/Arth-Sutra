import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B1D3A] text-[#F8FAFC] border-t border-[#FFFFFF]/10 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="md:col-span-12 lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <span className="w-4 h-4 rounded-full bg-[#D4AF37] border-2 border-[#0B1D3A] shadow-[0_0_10px_rgba(212,175,55,0.3)]"></span>
              <span className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF]">ARTH SUTRA</span>
            </Link>
            <div className="space-y-4">
              <h4 className="font-display text-xl font-bold text-[#FFFFFF]">
                Your Trust. Our Expertise. Your Wealth.
              </h4>
              <p className="text-sm text-[#B6C2D2] leading-relaxed max-w-sm">
                Arthasutra Financial Services Pvt. Ltd. helps individuals, families, professionals, entrepreneurs, and businesses create, protect, grow, and transfer wealth with confidence.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#D4AF37] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-medium text-[#FFFFFF]/80">
              <li><Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#D4AF37] transition-colors">Services</Link></li>
              <li><Link href="/#philosophy" className="hover:text-[#D4AF37] transition-colors">Wealth Philosophy</Link></li>
              <li><Link href="/#contact" className="hover:text-[#D4AF37] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#D4AF37] mb-6">
              Core Services
            </h4>
            <ul className="space-y-3 text-sm font-medium text-[#FFFFFF]/80">
              <li><Link href="/services/life-insurance" className="hover:text-[#D4AF37] transition-colors">Life Insurance</Link></li>
              <li><Link href="/services/health-insurance" className="hover:text-[#D4AF37] transition-colors">Health Insurance</Link></li>
              <li><Link href="/services/mutual-funds" className="hover:text-[#D4AF37] transition-colors">Mutual Funds</Link></li>
              <li><Link href="/services/loans" className="hover:text-[#D4AF37] transition-colors">Loans</Link></li>
              <li><Link href="/services/alternative-investments" className="hover:text-[#D4AF37] transition-colors">Alternative Investments</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3 space-y-8">
            <div>
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#D4AF37] mb-6">
                Contact Info
              </h4>
              <ul className="space-y-3 text-sm font-medium text-[#FFFFFF]/80">
                <li><a href="mailto:partner@arthsutra.com" className="hover:text-[#D4AF37] transition-colors">partner@arthsutra.com</a></li>
                <li>+91 (124) 490-SUTRA</li>
                <li className="text-[#B6C2D2] font-mono text-xs pt-1">MON - FRI / 09:00 - 18:00 IST</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#FFFFFF]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-[#B6C2D2]">
          <p>Copyright {new Date().getFullYear()} Arthasutra Financial Services Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FFFFFF] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFFFFF] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#FFFFFF] transition-colors">Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
