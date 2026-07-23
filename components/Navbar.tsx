"use client";

import { useState } from "react";
import { FaBars, FaXmark, FaArrowRight, FaChevronRight, FaPhone } from "react-icons/fa6";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-neutral-200/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 h-20 flex justify-between items-center">
        
        <a href="/" className="relative w-[120px] sm:w-[130px] h-[38px] flex-shrink-0 flex items-center">
          <img 
            src="/logo.png" 
            alt="Level Up Clinic Rzeszów" 
            className="w-full h-full object-contain" 
          />
        </a>

        <div className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-neutral-500">
          <a href="#uslugi" className="relative hover:text-neutral-900 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-[#ac7d00] after:transition-all hover:after:w-full">Usługi</a>
          <a href="#klinika" className="relative hover:text-neutral-900 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-[#ac7d00] after:transition-all hover:after:w-full">O klinice</a>
          <a href="#zespol" className="relative hover:text-neutral-900 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-[#ac7d00] after:transition-all hover:after:w-full">Zespół</a>
          <a href="#wiedza" className="relative hover:text-neutral-900 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-[#ac7d00] after:transition-all hover:after:w-full">Wiedza</a>
          <a href="#kontakt" className="relative hover:text-neutral-900 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-[#ac7d00] after:transition-all hover:after:w-full">Kontakt</a>
        </div>

        <div className="hidden lg:block">
          <a 
            href="/kontakt" 
            className="group inline-flex items-center gap-2.5 bg-[#ac7d00] hover:bg-[#8a6300] text-white pl-6 pr-2.5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-[0_4px_15px_-3px_rgba(172,125,0,0.3)] hover:shadow-[0_6px_20px_-3px_rgba(172,125,0,0.5)]"
          >
            Umów wizytę
            <span className="bg-white/20 p-2 rounded-full">
              <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
            </span>
          </a>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden text-neutral-900 text-lg p-2.5 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors" 
          aria-label="Menu"
        >
          {isOpen ? <FaXmark className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
        </button>
      </div>

      <div 
        className={`lg:hidden bg-white/95 backdrop-blur-xl border-t border-neutral-100 overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="px-5 sm:px-6 pt-6 pb-8 space-y-1.5">
          
          <a href="#uslugi" onClick={() => setIsOpen(false)} className="group flex items-center justify-between text-neutral-800 font-semibold text-[17px] px-4 py-3.5 rounded-xl hover:bg-neutral-50 hover:text-[#ac7d00] transition-all">
            Usługi
            <FaChevronRight className="text-xs text-neutral-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#ac7d00] transition-all" />
          </a>
          
          <a href="#klinika" onClick={() => setIsOpen(false)} className="group flex items-center justify-between text-neutral-800 font-semibold text-[17px] px-4 py-3.5 rounded-xl hover:bg-neutral-50 hover:text-[#ac7d00] transition-all">
            O klinice
            <FaChevronRight className="text-xs text-neutral-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#ac7d00] transition-all" />
          </a>
          
          <a href="#zespol" onClick={() => setIsOpen(false)} className="group flex items-center justify-between text-neutral-800 font-semibold text-[17px] px-4 py-3.5 rounded-xl hover:bg-neutral-50 hover:text-[#ac7d00] transition-all">
            Zespół
            <FaChevronRight className="text-xs text-neutral-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#ac7d00] transition-all" />
          </a>

          <a href="#wiedza" onClick={() => setIsOpen(false)} className="group flex items-center justify-between text-neutral-800 font-semibold text-[17px] px-4 py-3.5 rounded-xl hover:bg-neutral-50 hover:text-[#ac7d00] transition-all">
            Wiedza
            <FaChevronRight className="text-xs text-neutral-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#ac7d00] transition-all" />
          </a>

          <a href="#kontakt" onClick={() => setIsOpen(false)} className="group flex items-center justify-between text-neutral-800 font-semibold text-[17px] px-4 py-3.5 rounded-xl hover:bg-neutral-50 hover:text-[#ac7d00] transition-all">
            Kontakt
            <FaChevronRight className="text-xs text-neutral-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#ac7d00] transition-all" />
          </a>

          <div className="pt-5 mt-4 border-t border-neutral-100 space-y-3">
            <a href="/kontakt" onClick={() => setIsOpen(false)} className="group flex justify-center items-center gap-2.5 bg-[#ac7d00] hover:bg-[#8a6300] text-white pl-6 pr-3 py-3.5 rounded-full font-semibold w-full shadow-lg shadow-[#ac7d00]/20 transition-all">
              Umów wizytę
              <span className="bg-white/20 p-2.5 rounded-full">
                <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
            
            <a href="tel:+48123456789" className="flex justify-center items-center gap-2.5 text-sm text-neutral-500 hover:text-neutral-900 transition-colors py-2">
              <div className="h-[1px] w-6 bg-neutral-300"></div>
              <FaPhone className="text-[10px] text-[#ac7d00]" />
              +48 123 456 789
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
}