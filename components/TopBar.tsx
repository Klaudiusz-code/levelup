import { FaPhone, FaEnvelope, FaFacebookF, FaInstagram, FaClock } from "react-icons/fa6";

export default function TopBar() {
  return (
    <div className="bg-[#0A0A0A] text-neutral-400 text-[13px] hidden md:block">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-3 flex justify-between items-center">
        
        {/* Lewa strona - Godziny z "zieloną kropką statusu" */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <FaClock className="text-neutral-500 text-[11px] ml-1" />
          <span className="text-neutral-500">Rejestracja otwarta:</span>
          <span className="text-neutral-200 font-medium">Pon - Pt 08:00 - 20:00</span>
        </div>

        {/* Prawa strona - Kontakt i Socials w ładnych "pigułkach" */}
        <div className="flex items-center gap-3">
          
          <a href="tel:+48123456789" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors">
            <FaPhone className="text-[#ac7d00] text-[10px]" /> 
            <span>+48 123 456 789</span>
          </a>

          <a href="mailto:recepcjalevelup@gmail.com" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors">
            <FaEnvelope className="text-[#ac7d00] text-[10px]" /> 
            <span>recepcjalevelup@gmail.com</span>
          </a>

          <div className="w-px h-4 bg-neutral-700 mx-1"></div>

          {/* Socials jako kółeczka */}
          <div className="flex items-center gap-1.5">
            <a href="#" className="w-7 h-7 bg-white/5 hover:bg-[#ac7d00] rounded-full flex items-center justify-center transition-all duration-300" aria-label="Facebook">
              <FaFacebookF className="text-[10px]" />
            </a>
            <a href="#" className="w-7 h-7 bg-white/5 hover:bg-[#ac7d00] rounded-full flex items-center justify-center transition-all duration-300" aria-label="Instagram">
              <FaInstagram className="text-[10px]" />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}