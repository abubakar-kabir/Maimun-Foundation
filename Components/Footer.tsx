import Link from "next/link"
export default function Footer() {
  return (
    <footer style={{backgroundColor: '#0D9488'}} className="text-white pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        
        {/* Column 1 — Logo & About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white rounded-xl p-1">
              <img src="/images/logo.png" alt="MHF Logo" className="h-10 w-10 object-contain" />
            </div>
            <div>
              <p className="text-white font-bold text-xl">Maimun</p>
              <p className="text-white/70 text-xs tracking-widest">HEALTH CARE FOUNDATION</p>
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            Providing free skincare consultations and treatments for the less privileged in Kaduna, Nigeria since 2024.
          </p>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
          <div className="flex flex-col gap-3">
            <Link href="/home" className="text-white/70 hover:text-white transition text-sm">Home</Link>
            <Link href="/about" className="text-white/70 hover:text-white transition text-sm">About Us</Link>
            <Link href="/what-we-do" className="text-white/70 hover:text-white transition text-sm">What We Do</Link>
            <Link href="/donate" className="text-white/70 hover:text-white transition text-sm">Donate</Link>
            <Link href="/contact" className="text-white/70 hover:text-white transition text-sm">Contact</Link>
          </div>
          </div>
       

        {/* Column 3 — Contact */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <p>📍 1B SSBC Skin Care Clinic, Manema House, Unguwan Rimi, Kaduna</p>
            <p>📞 08035953089</p>
            <p>💳 Donate via Opay: 8035953089</p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 pt-6 text-center">
        <p className="text-white/50 text-sm">
          © 2026 Maimun Health Care Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  )
}