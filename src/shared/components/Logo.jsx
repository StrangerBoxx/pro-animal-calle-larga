import { Cat, Dog } from 'lucide-react';

// Logo: ícono de huella (public/images/paw.png) + nombre con letras reales.
const Logo = () => (
  <span
    className="flex items-center gap-2.5 sm:gap-3 lg:gap-4 uppercase select-none"
    style={{ fontFamily: "'Oswald', ui-sans-serif, system-ui, sans-serif" }}
  >
    {/* Ícono */}
    <img
      src={`${import.meta.env.BASE_URL}images/paw.png`}
      alt=""
      className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 drop-shadow-sm"
    />

    {/* Nombre */}
    <span className="flex flex-col leading-none">
      <span className="text-[10px] sm:text-xs lg:text-[13px] tracking-[0.3em] text-gray-500">Agrupación</span>
      <span className="text-[22px] sm:text-[26px] lg:text-[32px] font-bold tracking-wide text-green-600">Pro Animal</span>
      <span className="flex items-center gap-1 text-[11px] sm:text-[13px] lg:text-[15px] tracking-[0.2em] text-[#8b5a3c]">
        <Cat className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 text-gray-800" strokeWidth={2.5} />
        <Dog className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" strokeWidth={2.5} />
        Calle Larga
      </span>
    </span>
  </span>
);

export default Logo;
