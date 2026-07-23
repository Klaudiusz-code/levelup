const reasons = [
  {
    num: "01",
    title: "Całościowa diagnoza",
    desc: "Nie leczymy objawów. Szukamy prawdziwej przyczyny bólu, analizując ciało jako kompletny system połączony z umysłem."
  },
  {
    num: "02",
    title: "Czas to klucz do leczenia",
    desc: "Wydajemy pacjentowi tyle czasu, ile wymaga jego przypadek. W Level Up Clinic nie odlicza się minut."
  },
  {
    num: "03",
    title: "Brak barier między specjalistami",
    desc: "Lekarz, fizjoterapeuta i trener są w jednym budynku. Konsultują się na żywo, a nie przez notatki w systemie."
  },
  {
    num: "04",
    title: "Terapia oparta na dowodach",
    desc: "Stosujemy wyłącznie metody o udowodnionej naukowo skuteczności (EBM), odrzucając nieskuteczne nowinki."
  }
];

export default function WhyUs() {
  return (
    <section className="bg-slate-50 py-20 md:py-28 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
              <p className="text-xs font-bold tracking-[0.25em] text-[#ac7d00] uppercase">Dlaczego my</p>
            </div>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Zmieniamy sposób, w jaki traktuje się pacjentów
            </h2>
            <p className="mt-8 text-base sm:text-lg text-slate-500 leading-relaxed">
              Nie wierzymy w masowe leczenie. Wierzymy w indywidualną diagnozę, spokój i nowoczesne metody oparte na wiedzy.
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden">
            {reasons.map((item, index) => (
              <div 
                key={index} 
                className="group flex gap-6 md:gap-10 py-8 md:py-10 border-l-2 border-slate-200 hover:border-[#ac7d00] pl-8 md:pl-10 transition-all duration-300 last:border-transparent last:pb-0"
              >
                <span className="text-4xl md:text-5xl font-black text-slate-100 group-hover:text-[#ac7d00]/30 transition-colors duration-500 select-none leading-none -ml-1">
                  {item.num}
                </span>
                <div className="pt-1">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3 group-hover:text-[#ac7d00] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}