"use client";

import { useState } from "react";
import { FaPlus, FaPhone } from "react-icons/fa6";

const faqs = [
  {
    q: "Czy potrzebuję skierowania do lekarza specjalisty?",
    a: "W ramach wizyt prywatnych w Level Up Clinic nie wymagamy skierowania. Możesz umówić się bezpośrednio na konsultację z naszymi ortopedami lub fizjoterapeutami.",
  },
  {
    q: "Ile czasu trwa pierwsza wizyta fizjoterapeutyczna?",
    a: "Pierwsza wizyta diagnostyczna trwa zazwyczaj od 45 do 60 minut. Poświęcamy ten czas na dokładny wywiad i badanie pacjenta.",
  },
  {
    q: "Czy na terenie kliniki jest parking?",
    a: "Tak, dla naszych pacjentów przewidzieliśmy bezpłatne, monitorowane miejsca parkingowe bezpośrednio przed budynkiem kliniki.",
  },
  {
    q: "Czy przyjmujecie pacjentów w ramach NFZ?",
    a: "Nie, Level Up Clinic jest placówką w pełni prywatną. Nie prowadzimy wizyt finansowanych przez Narodowy Fundusz Zdrowia.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section
      className="relative text-white py-20 md:py-28 lg:py-32 overflow-hidden"
      style={{ backgroundColor: "#080B0E" }}
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#ac7d00]/[0.05] blur-[150px] pointer-events-none rounded-full"></div>

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">
              FAQ
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold leading-tight tracking-tight">
            Najczęstsze pytania
          </h2>
          <p className="mt-6 text-neutral-400 text-base sm:text-lg leading-relaxed">
            Nie znalazłeś odpowiedzi? Nasza recepcja jest gotowa, aby pomóc.
          </p>

          <a
            href="tel:+48123456789"
            className="mt-10 group inline-flex items-center gap-3 bg-[#ac7d00] hover:bg-[#c49200] text-white pl-6 sm:pl-7 pr-2.5 py-2.5 rounded-full text-[14px] sm:text-[15px] font-semibold transition-all duration-300 shadow-[0_4px_25px_-3px_rgba(172,125,0,0.5)] hover:shadow-[0_8px_35px_-3px_rgba(172,125,0,0.7)] hover:scale-[1.03] active:scale-[0.98]"
          >
            Zadzwoń do nas
            <span className="bg-white/20 p-2.5 rounded-full group-hover:bg-white/30 transition-colors duration-300">
              <FaPhone className="text-xs" />
            </span>
          </a>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`relative group rounded-xl sm:rounded-2xl border transition-all duration-500 overflow-hidden cursor-pointer ${open === i ? "bg-white/[0.04] border-[#ac7d00]/30 shadow-[0_10px_30px_-10px_rgba(172,125,0,0.15)" : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]"}`}
              // @ts-ignore
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="absolute -top-3 -right-2 text-[5rem] sm:text-[6rem] font-black text-white/[0.02] leading-none select-none pointer-events-none">
                0{i + 1}
              </span>

              <button className="w-full flex justify-between items-center p-5 sm:p-6 lg:p-8 text-left relative z-10">
                <span
                  className={`text-base sm:text-lg font-bold pr-6 sm:pr-8 transition-colors duration-300 ${open === i ? "text-white" : "text-neutral-300"}`}
                >
                  {faq.q}
                </span>
                <div
                  className={`p-2 sm:p-2.5 rounded-full border transition-all duration-300 flex-shrink-0 ${open === i ? "bg-[#ac7d00] border-[#ac7d00] text-white rotate-0" : "border-white/10 text-neutral-500 group-hover:border-white/20 rotate-45"}`}
                >
                  <FaPlus className="text-xs" />
                </div>
              </button>

              <div
                className={`grid transition-all duration-500 ease-in-out ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <div className="pb-6 sm:pb-8 px-5 sm:px-6 lg:px-8">
                    <div className="w-12 h-[1px] bg-[#ac7d00]/30 mb-4"></div>
                    <p className="text-neutral-400 leading-relaxed text-sm sm:text-[15px]">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
