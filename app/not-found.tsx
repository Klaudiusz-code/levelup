import { FaArrowRight } from "react-icons/fa6";

export default function NotFound() {
  return (
    <section className="relative bg-[#0A0A0A] min-h-screen flex items-center justify-center overflow-hidden px-6">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#ac7d00]/[0.08] blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        
        <h1 className="text-[7rem] sm:text-[9rem] md:text-[11rem] lg:text-[13rem] font-extrabold leading-none tracking-tighter bg-gradient-to-b from-white via-white/70 to-white/20 bg-clip-text text-transparent select-none">
          404
        </h1>

        <h2 className="mt-2 sm:mt-4 text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Strona nie została znaleziona
        </h2>

        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-lg mx-auto">
          Wygląda na to, że strona, której szukasz, została przeniesiona, usunięta lub nigdy nie istniała.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="/" 
            className="group inline-flex items-center gap-3 bg-[#ac7d00] hover:bg-[#8a6300] text-white pl-7 pr-2.5 py-2.5 rounded-full text-[15px] font-semibold transition-all duration-300 shadow-[0_4px_25px_-3px_rgba(172,125,0,0.5)] hover:shadow-[0_6px_25px_-3px_rgba(172,125,0,0.7)]"
          >
            Wróć na stronę główną
            <span className="bg-white/20 p-2.5 rounded-full group-hover:bg-white/30 transition-colors duration-300">
              <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform duration-300" />
            </span>
          </a>
          
          <a href="/kontakt" className="text-sm text-neutral-500 hover:text-white transition-colors">
            lub skontaktuj się z nami
          </a>
        </div>

      </div>
    </section>
  );
}