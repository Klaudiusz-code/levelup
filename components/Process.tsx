import { FaCalendarCheck, FaStethoscope, FaClipboardList, FaHeartPulse, FaChevronRight } from "react-icons/fa6";

const steps = [
  { num: "01", title: "Rejestracja", text: "Wybierasz specjalistę i dogodny termin wizyty online lub telefonicznie w naszej recepcji.", icon: <FaCalendarCheck className="text-lg" /> },
  { num: "02", title: "Konsultacja", text: "Podczas pierwszej wizyty poświęcamy czas na dokładne poznanie Twojego problemu i badanie kliniczne.", icon: <FaStethoscope className="text-lg" /> },
  { num: "03", title: "Plan terapii", text: "Otrzymujesz jasny, spersonalizowany plan działania bez zbędnych zabiegów i przedłużania procesu.", icon: <FaClipboardList className="text-lg" /> },
  { num: "04", title: "Powrót do sprawności", text: "Realizujemy plan, monitorujemy postępy i wspieramy Cię na każdym etapie powrotu do zdrowia.", icon: <FaHeartPulse className="text-lg" /> },
];

export default function Process() {
  return (
    <section id="wizyta" className="relative text-white py-20 md:py-28 lg:py-32 overflow-hidden" style={{ backgroundColor: '#080B0E' }}>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">Ścieżka pacjenta</p>
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold tracking-tight text-white">Jak wygląda Twoja wizyta?</h2>
          <p className="mt-5 max-w-2xl mx-auto text-neutral-400 leading-relaxed text-base sm:text-lg">Zdeptaliśmy biurokrację. Skupiamy się na logicznym i przejrzystym procesie, który prowadzi Cię bezpośrednio do celu.</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="hidden md:block absolute top-[19px] left-[12.5%] right-[12.5%] h-[1px] bg-white/10 px-5"></div>
          <div className="md:hidden absolute top-0 bottom-0 left-[19px] w-[1px] bg-white/10"></div>

          <div className="flex flex-col md:grid md:grid-cols-4 md:gap-10 relative z-10">
            {steps.map((step, index) => (
              <div key={step.num} className="relative pl-14 md:pl-0 pb-12 md:pb-0 group">
                <div className="absolute top-0 left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 z-20 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-white/20 group-hover:border-[#ac7d00]/40 transition-colors duration-500"></div>
                  <div className="absolute inset-1.5 rounded-full border border-white/10 group-hover:border-[#ac7d00]/20 transition-colors duration-500"></div>
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/20 group-hover:bg-[#ac7d00] group-hover:shadow-[0_0_12px_rgba(172,125,0,0.6)] transition-all duration-500"></div>
                </div>

                <div className="mt-12 md:mt-16 relative bg-white/[0.02] border border-white/[0.06] rounded-2xl p-5 sm:p-6 md:p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.04] hover:border-white/[0.1] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ac7d00] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center"></div>
                  <span className="absolute top-2 right-4 text-[4rem] md:text-[5rem] font-black leading-none select-none pointer-events-none text-white/[0.02]">{step.num}</span>

                  <div className="relative z-10 grid grid-cols-[auto_1fr] gap-x-4 items-start">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-[#ac7d00]/10 text-[#ac7d00] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#ac7d00]/20">
                      {step.icon}
                    </div>
                    <div className="col-start-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">{step.title}</h3>
                    </div>
                    <p className="col-span-2 text-neutral-400 leading-relaxed text-sm sm:text-[15px]">{step.text}</p>
                  </div>

                  <div className="relative z-10 mt-5 sm:mt-6 flex items-center gap-2 text-[#ac7d00]/0 group-hover:text-[#ac7d00]/60 transition-all duration-500">
                    <span className="text-xs font-semibold tracking-wider uppercase">Szczegóły</span>
                    <FaChevronRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}