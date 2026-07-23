import {
  FaBookMedical,
  FaUserDoctor,
  FaHandshake,
  FaBuilding,
} from "react-icons/fa6";

const trusts = [
  {
    icon: <FaBuilding className="text-lg" />,
    title: "Zarejestrowany Podmiot Leczniczy",
    desc: "Działamy w pełni legalnie i zgodnie z najwyższymi standardami prawa medycznego.",
  },
  {
    icon: <FaBookMedical className="text-lg" />,
    title: "Medycyna oparta na dowodach (EBM)",
    desc: "Wybieramy tylko te metody leczenia, których skuteczność potwierdzono badaniami naukowymi.",
  },
  {
    icon: <FaUserDoctor className="text-lg" />,
    title: "Wizyty bez pośpiechu",
    desc: "Każdy pacjent otrzymuje tyle czasu na konsultację, ile wymaga jego problem.",
  },
  {
    icon: <FaHandshake className="text-lg" />,
    title: "Współpraca z ubezpieczycielami",
    desc: "Akceptujemy pakiety prywatnej opieki medycznej m.in. Medicover, LuxMed, Enel-Med.",
  },
];

export default function TrustIndicators() {
  return (
     <section className="relative bg-neutral-50 py-20 md:py-28 lg:py-32 overflow-hidden"> {/* Zmniejszony padding */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-white rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-20 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-[#ac7d00]"></div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">Standardy kliniki</p>
            <div className="w-8 h-[1px] bg-[#ac7d00]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-slate-900 tracking-tight leading-tight"> {/* Skalowanie XL */}
            Dlaczego pacjenci nam ufają?
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed">Nie jesteśmy zwykłym gabinetem. Nasze działania opierają się na przejrzystych zasadach, które gwarantują bezpieczeństwo na każdym etapie leczenia.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {trusts.map((item, index) => (
            <div key={index} className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-neutral-200/80 hover:border-[#ac7d00]/30 shadow-sm hover:shadow-2xl hover:shadow-[#ac7d00]/10 transition-all duration-500 h-full overflow-hidden hover:-translate-y-2"> {/* overflow-hidden blokuje wysypywanie się numerów */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#8a6300] via-[#d4af37] to-[#8a6300] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
              <span className="absolute top-4 right-4 sm:top-8 sm:right-8 text-4xl sm:text-5xl font-black text-neutral-100 group-hover:text-[#ac7d00]/10 transition-colors duration-500 select-none pointer-events-none"> {/* Zmniejszony rozmiar numerów */}
                0{index + 1}
              </span>
              <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-[#ac7d00] rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#ac7d00]/10 text-[#ac7d00] rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#ac7d00] group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-[#ac7d00]/25">
                  {item.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug tracking-tight">{item.title}</h3>
                <p className="mt-3 sm:mt-4 text-sm sm:text-[15px] text-slate-500 leading-relaxed flex-grow">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}