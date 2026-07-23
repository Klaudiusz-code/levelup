const partners = [
  "Medicover",
  "LuxMed",
  "Enel-Med",
  "PZU Zdrowie",
  "Allianz",
  "Salvita",
];

export default function Partners() {
  return (
    <section className="bg-[#050505] py-16 lg:py-20 border-y border-neutral-800/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        <div className="flex items-center justify-center gap-4 mb-10 lg:mb-14">
          <div className="w-8 h-[1px] bg-[#ac7d00]"></div>
          <p className="text-xs font-bold tracking-[0.25em] text-neutral-500 uppercase text-center">
            Zaufali nam liderzy rynku
          </p>
          <div className="w-8 h-[1px] bg-[#ac7d00]"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-5">
          {partners.map((name, i) => (
            <div
              key={i}
              className="group flex items-center justify-center h-20 sm:h-24 lg:h-28 bg-white/[0.03] border border-white/[0.06] rounded-xl sm:rounded-2xl px-4 sm:px-6 hover:border-[#ac7d00]/30 hover:bg-white/[0.06] transition-all duration-500 cursor-default"
            >
              <span className="text-xs sm:text-sm md:text-[15px] font-bold text-neutral-600 group-hover:text-white tracking-[0.1em] sm:tracking-[0.15em] uppercase text-center leading-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}