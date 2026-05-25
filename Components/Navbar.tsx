'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav style={{backgroundColor: '#0D9488'}} className="sticky top-0 z-50 w-full shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-xl p-1">
            <img src="/images/logo.png" alt="MHF Logo" className="h-15 w-15 object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl">Maimun</span>
            <span className="text-white/80 text-s tracking-widest">HEALTH CARE FOUNDATION</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/home" className="text-white hover:text-orange-300 transition font-medium">Home</Link>
          <Link href="/about" className="text-white hover:text-orange-300 transition font-medium">About</Link>
          <Link href="/what-we-do" className="text-white hover:text-orange-300 transition font-medium">What We Do</Link>
          <Link href="/contact" className="text-white hover:text-orange-300 transition font-medium">Contact</Link>
          <Link href="/donate" style={{backgroundColor: '#EA580C'}} className="text-white px-6 py-3 rounded-full font-bold hover:opacity-90 transition">
            Donate Now
          </Link>
        </div>

        {/* Hamburger Button */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{backgroundColor: '#0a7a70'}} className="md:hidden px-6 py-4 flex flex-col gap-4">
          <Link href="/home" className="text-white  hover:text-orange-300 transition font-medium py-2 border-b border-white/20" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="text-white  hover:text-orange-300 transition font-medium py-2 border-b border-white/20" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/what-we-do" className="text-white  hover:text-orange-300 transition font-medium py-2 border-b border-white/20" onClick={() => setIsOpen(false)}>What We Do</Link>
          <Link href="/contact" className="text-white  hover:text-orange-300 transition font-medium py-2 border-b border-white/20" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link href="/donate" style={{backgroundColor: '#ea3c0c'}} className="text-white px-6 py-3 rounded-full font-bold text-center hover:opacity-90 transition" onClick={() => setIsOpen(false)}>
            Donate Now
          </Link>
        </div>
      )}
    </nav>
  )
}
