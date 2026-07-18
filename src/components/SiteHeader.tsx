import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="w-full sticky top-0 z-50 bg-[#FFFFFF]/80 backdrop-blur-md border-b border-[#E2E8F0]/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-4 h-4 rounded-full bg-[#D4AF37] border-2 border-[#0B1D3A] group-hover:scale-110 transition-transform duration-300 shadow-[0_0_10px_rgba(212,175,55,0.5)]"></span>
          <span className="font-display text-2xl font-bold tracking-tight text-[#0B1D3A]">ARTH SUTRA</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 font-medium text-sm text-[#334155]">
          <Link href="/" className="hover:text-[#1E3A8A] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] after:transition-all hover:after:w-full">Home</Link>
          <Link href="/about" className="hover:text-[#1E3A8A] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] after:transition-all hover:after:w-full">About Us</Link>
          <Link href="/services" className="hover:text-[#1E3A8A] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] after:transition-all hover:after:w-full">Services</Link>
          <Link href="/#philosophy" className="hover:text-[#1E3A8A] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] after:transition-all hover:after:w-full">Wealth Philosophy</Link>
          <Link href="/#contact" className="hover:text-[#1E3A8A] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] after:transition-all hover:after:w-full">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/services" className="hidden md:inline-flex items-center justify-center text-[#0B1D3A] font-semibold hover:text-[#1E3A8A] transition-colors text-sm">
            Explore Services
          </Link>
          <Link href="/#contact" className="inline-flex items-center justify-center rounded-full bg-[#0B1D3A] text-[#FFFFFF] px-6 py-2.5 text-sm font-semibold hover:bg-[#1E3A8A] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5">
            Schedule Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
