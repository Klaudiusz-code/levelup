const reviews = [
  { text: "Trafiłam do Level Up Clinic na fizjoterapię uroginekologiczną. Po raz pierwszy czułam, że ktoś tak profesjonalnie podchodzi do mojego problemu. Zabieg był komfortowy, a efekty przerosły moje oczekiwania.", author: "Katarzyna M.", role: "Pacjentka", initials: "KM" },
  { text: "Po kontuzji kolana lekarz i fizjoterapeuta ułożyli mi wspólny plan. Wróciłem na boisko szybciej, niż zakładałem. Poziom kliniki na zachodnioeuropejskim poziomie.", author: "Tomasz S.", role: "Pacjent", initials: "TS" },
  { text: "Czyste, nowoczesne wnętrza, brak pośpiechu podczas wizyty i rzeczywista chęć pomocy. Polecam każdemu, kto szuka prywatnej opieki w Rzeszowie.", author: "Anna W.", role: "Pacjentka", initials: "AW" },
];

export default function Testimonials() {
  return (
    <section id="opinie" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">Opinie</p>
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-slate-900 tracking-tight">Pacjenci o Level Up Clinic</h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-5 lg:gap-6 items-stretch">
          <div className="lg:col-span-3 lg:row-span-2 relative bg-white border border-slate-100 rounded-2xl sm:rounded-3xl p-8 md:p-10 lg:p-14 flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow duration-500">
            <div className="absolute top-0 left-8 right-8 sm:left-10 sm:right-10 lg:left-14 lg:right-14 h-[3px] bg-[#ac7d00] rounded-b-full"></div>
            <div className="relative z-10 flex-grow flex flex-col justify-center">
              <p className="text-xl sm:text-2xl md:text-3xl font-light text-slate-700 leading-relaxed tracking-wide">&ldquo;{reviews[0].text}&rdquo;</p>
            </div>
            <div className="relative z-10 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-100 flex items-center gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#ac7d00] text-white rounded-full flex items-center justify-center text-base sm:text-lg font-bold tracking-tight flex-shrink-0">{reviews[0].initials}</div>
              <div>
                <p className="font-bold text-slate-900 text-base sm:text-lg">{reviews[0].author}</p>
                <p className="text-slate-400 text-xs sm:text-sm mt-0.5">{reviews[0].role}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
            {reviews.slice(1).map((review, i) => (
              <div key={i} className="relative bg-white border border-slate-100 rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col justify-between flex-grow shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-500 group">
                <div className="absolute top-6 right-6 sm:top-8 sm:right-8 w-2 h-2 rounded-full bg-slate-100 group-hover:bg-[#ac7d00]/50 transition-colors duration-500"></div>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-[15px] grow">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-50 flex items-center gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-slate-50 text-slate-500 rounded-full flex items-center justify-center text-xs font-bold border border-slate-100 flex-shrink-0">{review.initials}</div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{review.author}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{review.role}</p>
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