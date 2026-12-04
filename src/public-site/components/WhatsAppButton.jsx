import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../shared/config/site';

// Aviso visible solo en desarrollo (npm run dev) cuando falta el número
export const FaltaNumero = ({ className = '' }) =>
  import.meta.env.DEV ? (
    <p className={`border-2 border-dashed border-amber-400 bg-amber-50 text-amber-800 text-xs font-semibold
                   rounded-lg p-3 text-center ${className}`}>
      Botón de WhatsApp oculto: falta WHATSAPP_NUMBER en src/siteConfig.js
    </p>
  ) : null;

// Botón que abre WhatsApp con un mensaje ya escrito. No se muestra si falta el número.
const WhatsAppButton = ({ mensaje, children, className = '' }) => {
  const href = whatsappLink(mensaje);
  if (!href) return <FaltaNumero className={className} />;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-lg
                  shadow-md hover:bg-[#1ebe5a] hover:shadow-lg transition ${className}`}
    >
      <MessageCircle size={20} />
      {children}
    </a>
  );
};

export default WhatsAppButton;
