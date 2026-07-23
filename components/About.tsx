import { FaArrowRight, FaRegCalendarCheck } from "react-icons/fa6";

export default function AboutClinic() {
  const stats = [
    { value: "8+", label: "Lat doświadczenia" },
    { value: "15", label: "Specjalistów w zespole" },
    { value: "10k+", label: "Wyleczonych pacjentów" },
    { value: "60 min", label: "Czas pierwszej wizyty" },
  ];

  return (
    <section
      id="klinika"
      className="relative bg-white py-20 md:py-28 lg:py-32 overflow-hidden"
    >
      {" "}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ac7d00]/[0.03] rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-slate-100 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-center">
          {" "}
          <div className="lg:col-span-5 relative z-10">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
              <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">
                O klinice
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              {" "}
              Przestrzeń zaprojektowana z myślą o{" "}
              <span className="relative inline-block text-[#ac7d00]">
                spokoju
                <span className="absolute bottom-1 left-0 w-full h-3 bg-[#ac7d00]/20 -z-10 rounded-sm transform -skew-x-3"></span>
              </span>{" "}
              i leczeniu
            </h2>
            <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5 text-[15px] sm:text-base text-slate-500 leading-relaxed">
              <p>
                W Level Up Clinic zlikwidowaliśmy pośpiech. Nie ma tu zegarów
                odliczających czas wizyty ani kolejek w poczekalni. Zastąpiliśmy
                je przestrzenią, w której czujesz się bezpiecznie.
              </p>
              <p>
                Zrezygnowaliśmy z luksusu ozdobników na rzecz luksusu komfortu –
                nowoczesnej diagnostyki, ciepłych gabinetów i lekarzy, którzy
                mają czas na rozmowę.
              </p>
            </div>
            <a
              href="#zespol"
              className="mt-8 sm:mt-10 group inline-flex items-center gap-3 border-2 border-[#ac7d00] text-[#ac7d00] hover:bg-[#ac7d00] hover:text-white pl-6 sm:pl-7 pr-3 py-3 rounded-full text-[14px] sm:text-[15px] font-semibold transition-all duration-300"
            >
              Poznaj nasz zespół
              <span className="bg-[#ac7d00]/10 group-hover:bg-white/20 p-2 rounded-full transition-colors duration-300">
                <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </div>
          <div className="lg:col-span-7 relative">
            <div className="hidden lg:block absolute -bottom-4 -left-4 w-full h-full bg-[#ac7d00] rounded-2xl"></div>
            <div className="relative aspect-[4/5] md:aspect-[4/4] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/20 z-10">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                alt="Ciepłe, nowoczesne i pełne światła wnętrze Level Up Clinic"
                className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
              />
            </div>
            <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 bg-white/90 backdrop-blur-xl p-4 sm:p-5 pr-6 sm:pr-8 rounded-xl sm:rounded-2xl shadow-xl shadow-slate-900/10 flex items-center gap-3 sm:gap-4 border border-white/50 z-20">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#ac7d00] rounded-xl sm:rounded-2xl flex items-center justify-center text-white text-lg sm:text-xl flex-shrink-0 shadow-lg shadow-[#ac7d00]/30">
                <FaRegCalendarCheck />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                  Szybki dostęp
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  NFZ i Prywatnie
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-100 shadow-md hover:shadow-xl hover:border-[#ac7d00]/20 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-2 h-2 rounded-full bg-slate-100 group-hover:bg-[#ac7d00]/30 transition-colors"></div>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#ac7d00] transition-colors duration-300">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 sm:mt-3 font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
