import { FaLocationDot, FaCar, FaArrowRight, FaPhone } from "react-icons/fa6";

export default function Location() {
  return (
    <section id="kontakt" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-12 lg:mb-16 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[#ac7d00]"></div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#ac7d00] uppercase">Lokalizacja</p>
            <div className="w-8 h-[1px] bg-[#ac7d00]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-slate-900 tracking-tight">Jak do nas trafić?</h2>
        </div>

        <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/20">
          <div className="w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" alt="Nowoczesny budynek Level Up Clinic w Rzeszowie" className="w-full h-full object-cover" />
          </div>
          
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#ac7d00]/60 to-transparent z-10 hidden md:block"></div>

          <div className="bg-[#0A0A0A] p-6 sm:p-8 lg:p-10 md:absolute md:bottom-4 md:inset-x-4 lg:bottom-8 lg:inset-x-12 md:rounded-2xl md:bg-[#0A0A0A]/85 md:backdrop-blur-xl md:border md:border-white/10 md:shadow-2xl md:shadow-black/20 rounded-b-2xl z-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6 lg:gap-10 items-start md:items-center">
              <div className="border-b md:border-b-0 md:border-r border-neutral-800 pb-6 md:pb-0 md:pr-6 lg:pr-8">
                <h3 className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase mb-5">Adres i dojazd</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FaLocationDot className="text-[#ac7d00] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium text-sm md:text-base">ul. Przykładowa 12</p>
                      <p className="text-neutral-500 text-sm">35-001 Rzeszów</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaCar className="text-[#ac7d00] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium text-sm md:text-base">Bezpłatny parking</p>
                      <p className="text-neutral-500 text-sm">Bezpośrednio przed budynkiem.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-b md:border-b-0 md:border-r border-neutral-800 pb-6 md:pb-0 md:pr-6 lg:pr-8">
                <h3 className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase mb-5">Rejestracja</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Pon - Pt</span>
                    <span className="text-white font-medium">08:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Sobota</span>
                    <span className="text-white font-medium">09:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Niedziela</span>
                    <span className="text-red-500/80 font-medium">Zamknięte</span>
                  </div>
                </div>
                <div className="mt-5 pt-5 border-t border-neutral-800 flex items-center gap-3 text-sm">
                  <FaPhone className="text-[#ac7d00] text-xs" />
                  <a href="tel:+48123456789" className="text-neutral-300 hover:text-white transition-colors">+48 123 456 789</a>
                </div>
              </div>

              <div className="flex md:justify-center md:items-center md:h-full pt-2 md:pt-0">
                <a href="https://maps.google.com/?q=Rzeszów+Przykładowa+12" target="_blank" rel="noopener noreferrer" className="group w-full md:w-auto flex flex-col items-center justify-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl sm:rounded-2xl p-6 sm:p-8 md:px-8 lg:px-10 md:py-12 lg:py-16 transition-all duration-300">
                  <FaArrowRight className="text-2xl sm:text-3xl text-[#ac7d00] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <div className="text-center">
                    <span className="block text-sm font-bold uppercase tracking-widest">Wyznacz trasę</span>
                    <span className="block text-xs text-neutral-500 mt-1 normal-case tracking-normal">Google Maps</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}