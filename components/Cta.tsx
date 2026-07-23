import { FaArrowRight, FaPhone } from "react-icons/fa6";

export default function CtaSection() {
  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ac7d00]/40 to-transparent"></div>
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 py-20 md:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#ac7d00] uppercase mb-6 sm:mb-8">
              Poznaj Level Up Clinic
            </p>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
              Podejmij decyzję o zdrowiu
              <br />
              <span className="text-white/40">już dziś</span>
            </h2>
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-lg">
              Nie odkładaj problemu na później. Pierwsza wizyta to moment, w którym wspólnie diagnozujemy przyczynę i układamy skuteczny plan terapii.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <a
                href="/kontakt"
                className="group inline-flex items-center justify-center gap-3 bg-[#ac7d00] hover:bg-[#8a6300] text-white pl-7 sm:pl-8 pr-3 py-3.5 sm:py-4 rounded-full text-[15px] sm:text-[16px] font-bold transition-all duration-300 shadow-[0_8px_30px_-8px_rgba(172,125,0,0.5)] hover:shadow-[0_12px_40px_-8px_rgba(172,125,0,0.7)]"
              >
                Umów wizytę
                <span className="bg-white/20 p-2.5 rounded-full">
                  <FaArrowRight className="text-sm group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
              <div className="flex items-center gap-3 text-neutral-500">
                <div className="h-[1px] w-8 bg-neutral-800"></div>
                <a
                  href="tel:+48123456789"
                  className="flex items-center gap-2 hover:text-white transition-colors text-sm"
                >
                  <FaPhone className="text-[#ac7d00] text-xs" />
                  +48 123 456 789
                </a>
              </div>
            </div>
          </div>
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[550px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=2068&auto=format&fit=crop"
              alt="Nowoczesny budynek Level Up Clinic"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}