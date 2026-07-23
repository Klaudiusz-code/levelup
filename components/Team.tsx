const team = [
  {
    name: "dr Jan Kowalski",
    role: "Lekarz ortopeda",
    spec: "Diagnostyka USG, terapie injectyjne",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Anna Nowak",
    role: "Fizjoterapeuta",
    spec: "Terapia manualna, rehabilitacja sportowa",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Katarzyna Wiśniewska",
    role: "Fizjoterapeuta uroginekologiczny",
    spec: "Dno miednicy, uroginekologia",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Piotr Zieliński",
    role: "Trener motoryczny",
    spec: "Przygotowanie motoryczny, powrót do sportu",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Team() {
  return (
    <section id="zespol" className="relative bg-neutral-50 py-20 md:py-28 lg:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] lg:w-[800px] lg:h-[600px] bg-[#ac7d00]/[0.04] rounded-full blur-[120px] lg:blur-[150px] pointer-events-none"></div>

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        
        <div className="text-center mb-16 lg:mb-20 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#ac7d00] uppercase">
              Zespół
            </p>
            <div className="w-8 h-[2px] bg-[#ac7d00]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-slate-900 tracking-tight">
            Poznaj naszych specjalistów
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed">
            Zgrany zespół ekspertów, którzy połączyli siły, by zapewnić Ci opiekę na światowym poziomie.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {team.map((doc, i) => (
            <div key={i} className="group cursor-pointer relative overflow-hidden">
              
              <span className="absolute -top-4 -left-2 text-[5rem] md:text-[7rem] lg:text-[8rem] font-black text-neutral-100 group-hover:text-[#ac7d00]/10 transition-colors duration-700 z-0 select-none pointer-events-none leading-none">
                0{i + 1}
              </span>

              <div className="relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden mb-5 sm:mb-6 ring-1 ring-black/5 shadow-lg group-hover:shadow-2xl group-hover:shadow-black/10 transition-all duration-500 z-10">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
              </div>

              <div className="relative z-10 pl-1">
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 group-hover:text-slate-800 transition-colors tracking-tight">
                  {doc.name}
                </h3>
                
                <div className="flex items-center gap-2.5 mt-2">
                  <div className="w-4 h-[2px] bg-[#ac7d00]"></div>
                  <p className="text-[#ac7d00] text-xs sm:text-sm font-bold tracking-wide uppercase">
                    {doc.role}
                  </p>
                </div>

                <p className="text-slate-400 text-sm sm:text-[15px] mt-3 leading-relaxed pl-6 border-l border-slate-200">
                  {doc.spec}
                </p>
              </div>

            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}