import {
  FaArrowRight,
  FaUserDoctor,
  FaHeartPulse,
  FaStethoscope,
  FaDumbbell,
} from "react-icons/fa6";

const services = [
  {
    icon: <FaUserDoctor />,
    number: "01",
    title: "Lekarze specjaliści",
    description:
      "Konsultacje medyczne na najwyższym poziomie. Nasi lekarze współpracują z fizjoterapeutami, zapewniając kompleksową diagnozę od pierwszej wizyty.",
    href: "/lekarze-specjalisci",
  },
  {
    icon: <FaHeartPulse />,
    number: "02",
    title: "Fizjoterapia",
    description:
      "Zaawansowana diagnostyka funkcjonalna, terapia manualna, terapia bólu kręgosłupa oraz pełna rehabilitacja pourazowa i ruchowa.",
    href: "/fizjoterapia",
  },
  {
    icon: <FaStethoscope />,
    number: "03",
    title: "Fizjoterapia urologiczna\ni uroginekologiczna",
    description:
      "Dyskretna i wysoce specjalistyczna pomoc w problemach dna miednicy, nietrzymania moczu oraz zaburzeń uroginekologicznych.",
    href: "/uroginekologia",
  },
  {
    icon: <FaDumbbell />,
    number: "04",
    title: "Trening motoryczny",
    description:
      "Bezpieczny powrót do aktywności sportowej po kontuzjach, przygotowanie motoryczny i budowanie trwałej sprawności fizycznej.",
    href: "/trening-motoryczny",
  },
];

export default function Services() {
  return (
    <section id="uslugi" className="bg-white border-t border-slate-100">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 py-20 md:py-28 lg:py-32">
        {" "}
        {/* Zmniejszony padding */}
        {/* Nagłówek - uporządkowany, z złotą linią z lewej, a nie kropeczkami */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
              <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">
                Nasza oferta
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-slate-900 leading-tight max-w-3xl tracking-tight">
              Obszary naszej specjalizacji
            </h2>
          </div>
          <p className="text-lg text-slate-500 max-w-md leading-relaxed">
            Nie musisz szukać kilku gabinetów. Kompleksowe leczenie zaczyna się
            i kończy w Level Up Clinic.
          </p>
        </div>
        {/* Siatka kart - Brak przebłysków na czarno, czysty system na hoverze */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.href}
              className="group relative bg-slate-50/50 rounded-3xl p-10 lg:p-12 overflow-hidden border border-transparent hover:border-[#ac7d00]/20 hover:bg-white hover:shadow-2xl hover:shadow-slate-900/[0.08] transition-all duration-500 flex flex-col justify-between min-h-[400px] lg:min-h-[440px]"
            >
              {/* GHOST NUMBER - Bardzo subtelny, zorder -1, nie krzyczy */}
              <span className="absolute top-2 right-6 text-[6rem] lg:text-[8rem] font-black font-black text-slate-900/[0.02] leading-none select-none transition-colors duration-500 pointer-events-none -z-10">
                {service.number}
              </span>

              {/* Treść karty */}
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  {/* Ikona - Zawsze w złotej oprawie, na hoverzie wypełnia się kolorem */}
                  <div className="w-16 h-16 bg-[#ac7d00]/10 border border-[#ac7d00]/20 text-[#ac7d00] group-hover:bg-[#ac7d00] group-hover:border-[#ac7d00] group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-8 transition-all duration-500">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 leading-tight transition-colors duration-500 whitespace-pre-line">
                    {service.title}
                  </h3>

                  <p className="mt-5 text-slate-500 leading-relaxed text-[13px] md:text-[17px] max-w-sm">
                    {service.description}
                  </p>
                </div>

                {/* CTA na dole - Minimalistyczna strzałka, zero podkreśleń */}
                <div className="mt-10 flex items-center gap-3 text-slate-400 group-hover:text-[#ac7d00] font-semibold transition-colors duration-500">
                  <span className="text-[13px] md:text-[13px]">Dowiedz się więcej</span>
                  <span className="p-2 -m-2 rounded-full border border-slate-200 group-hover:border-[#ac7d00]/30 group-hover:bg-[#ac7d00]/5 transition-all duration-300">
                    <FaArrowRight className="text-[10px] md:text-[13px] group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
