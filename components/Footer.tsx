import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-neutral-400 pt-16 sm:pt-20 pb-8">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12 lg:mb-16">
          
          <div>
            <img src="/log.png" alt="Level Up Clinic" className="w-[120px] h-auto brightness-0 invert opacity-80 mb-6" />
            <p className="text-sm leading-relaxed text-neutral-500">
              Kompleksowa opieka medyczna i fizjoterapia w Rzeszowie.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-neutral-200 uppercase mb-5 sm:mb-6">Nawigacja</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#uslugi" className="hover:text-white transition-colors">Usługi</a></li>
              <li><a href="#klinika" className="hover:text-white transition-colors">O klinice</a></li>
              <li><a href="#zespol" className="hover:text-white transition-colors">Zespół</a></li>
              <li><a href="#wiedza" className="hover:text-white transition-colors">Wiedza</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-neutral-200 uppercase mb-5 sm:mb-6">Informacje prawne</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Polityka prywatności</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Regulamin</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-neutral-200 uppercase mb-5 sm:mb-6">Kontakt</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaLocationDot className="text-[#ac7d00] text-xs mt-1 flex-shrink-0" />
                <span>ul. Przykładowa 12, 35-001 Rzeszów</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#ac7d00] text-xs flex-shrink-0" />
                <a href="tel:+48123456789" className="hover:text-white transition-colors">+48 123 456 789</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#ac7d00] text-xs flex-shrink-0" />
                <a href="mailto:recepcjalevelup@gmail.com" className="hover:text-white transition-colors break-all">recepcjalevelup@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <p>© {new Date().getFullYear()} Level Up Rzeszów. Wszelkie prawa zastrzeżone.</p>
          <a 
            href="https://klaudiuszdev.pl" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-neutral-400 transition-colors"
          >
            Realizacja: klaudiuszdev.pl
          </a>
        </div>

      </div>
    </footer>
  );
}