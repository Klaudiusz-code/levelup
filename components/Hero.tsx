import { FaArrowRight, FaShieldHalved, FaStethoscope, FaClock } from "react-icons/fa6";

export default function Hero() {
  return (
    <header className="relative bg-[#0A0A0A] min-h-screen lg:max-h-[1000px] overflow-hidden">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0px); }
        }
        .animate-hero { opacity: 0; animation: fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .delay-1 { animation-delay: 0.15s; }
        .delay-2 { animation-delay: 0.3s; }
        .delay-3 { animation-delay: 0.45s; }
        .delay-4 { animation-delay: 0.6s; }
        .delay-5 { animation-delay: 0.75s; }
        .delay-6 { animation-delay: 0.9s; }
        .noise-overlay::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 30;
        }
      `}</style>

      <div className="noise-overlay absolute inset-0 z-30 pointer-events-none"></div>
      <div className="absolute top-[30%] left-[10%] w-[500px] h-[500px] bg-[#ac7d00]/10 rounded-full blur-[180px] pointer-events-none z-0"></div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 h-full relative z-20 flex items-center lg:items-start pt-24 sm:pt-28 lg:pt-32">
        <div className="w-full lg:w-[55%] xl:w-1/2 pb-16 lg:pb-0 order-2 lg:order-1">
          
          <div className="flex items-center gap-3 mb-6 sm:mb-8 animate-hero delay-1">
            <div className="relative w-8 h-[2px] bg-[#ac7d00]">
              <div className="absolute inset-0 bg-[#ac7d00] blur-[4px]"></div>
            </div>
            <p className="text-[11px] font-bold tracking-[0.3em] text-[#ac7d00] uppercase">
              Centrum Medyczne • Rzeszów
            </p>
          </div>

          <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold text-white leading-[1.08] tracking-[-0.02em] sm:tracking-tighter animate-hero delay-2">
            Kompleksowa opieka{' '}
            <span className="bg-gradient-to-r from-white/50 to-white/15 bg-clip-text text-transparent">medyczna</span>
            <br />
            i{' '}
            <span className="bg-gradient-to-r from-white/50 to-white/15 bg-clip-text text-transparent">terapia</span>
          </h1>

          <p className="mt-6 sm:mt-7 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-[480px] animate-hero delay-3">
            Łączymy wiedzę lekarzy specjalistów, fizjoterapeutów oraz trenerów, aby pomóc Ci wrócić do zdrowia, sprawności i lepszego samopoczucia.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 animate-hero delay-4">
            <a href="/kontakt" className="group relative inline-flex items-center gap-3 bg-[#ac7d00] hover:bg-[#c49200] text-white pl-6 sm:pl-7 pr-2.5 py-2.5 rounded-full text-[15px] font-semibold transition-all duration-500 shadow-[0_4px_25px_-3px_rgba(172,125,0,0.5)] hover:shadow-[0_8px_35px_-3px_rgba(172,125,0,0.7)] hover:ring-4 hover:ring-[#ac7d00]/20 hover:scale-[1.03] active:scale-[0.98]">
              Zarezerwuj termin
              <span className="bg-white/20 p-2.5 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform duration-300" />
              </span>
            </a>
            <a href="#uslugi" className="inline-flex items-center gap-2 border border-neutral-800 hover:border-neutral-600 hover:bg-white/[0.04] text-neutral-400 hover:text-white px-6 sm:px-7 py-3 rounded-full text-[15px] font-semibold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]">
              Zobacz usługi
            </a>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 animate-hero delay-5">
            <div className="flex items-center gap-2 text-neutral-500">
              <FaClock className="text-[10px] text-[#ac7d00]/70" />
              <span className="text-xs font-medium tracking-wide">Bez kolejek</span>
            </div>
            <div className="w-1 h-1 bg-neutral-800 rounded-full hidden sm:block"></div>
            <div className="flex items-center gap-2 text-neutral-500">
              <FaStethoscope className="text-[10px] text-[#ac7d00]/70" />
              <span className="text-xs font-medium tracking-wide">Prywatnie i NFZ</span>
            </div>
            <div className="w-1 h-1 bg-neutral-800 rounded-full hidden sm:block"></div>
            <div className="flex items-center gap-2 text-neutral-500">
              <FaShieldHalved className="text-[10px] text-[#ac7d00]/70" />
              <span className="text-xs font-medium tracking-wide">Certyfikowani specjaliści</span>
            </div>
          </div>

          <div className="mt-12 sm:mt-14 animate-hero delay-6 w-full sm:w-auto">
            <div className="grid grid-cols-3 gap-3 sm:gap-6 p-4 sm:p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-[#ac7d00]/5 blur-2xl hidden sm:block"></div>
              <div className="relative z-10 text-center sm:text-left">
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">15<span className="text-[#ac7d00]">+</span></p>
                <p className="text-[9px] sm:text-xs text-neutral-500 mt-1 font-semibold uppercase tracking-widest">Specjalistów</p>
              </div>
              <div className="relative z-10 text-center sm:text-left border-l border-white/[0.07] pl-3 sm:pl-6">
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">10k<span className="text-[#ac7d00]">+</span></p>
                <p className="text-[9px] sm:text-xs text-neutral-500 mt-1 font-semibold uppercase tracking-widest">Pacjentów</p>
              </div>
              <div className="relative z-10 text-center sm:text-left border-l border-white/[0.07] pl-3 sm:pl-6">
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">8<span className="text-[#ac7d00]"> lat</span></p>
                <p className="text-[9px] sm:text-xs text-neutral-500 mt-1 font-semibold uppercase tracking-widest">Doświadczenia</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="h-[40vh] sm:h-[40vh] lg:h-auto lg:absolute inset-y-0 right-0 left-[45%] xl:left-1/2 order-1 lg:order-2 z-10">
        <div className="relative w-full h-full">
          <img src="https://images.unsplash.com/photo-1597764690523-15bea4c581c9?fm=jpg&q=60&w=3000&auto=format&fit=crop" alt="Lekarka w gabinecie Level Up Clinic" className="w-full h-full object-cover object-top transition-transform duration-[2.5s] ease-out hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent hidden lg:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent lg:hidden"></div>
          <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.6)]"></div>
        </div>
      </div>
    </header>
  );
}