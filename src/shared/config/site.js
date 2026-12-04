// Datos de contacto de la agrupación. Lo que quede vacío ('') no se muestra en la página.

// Número con código de país, sin "+" ni espacios. Ej: '56912345678'
// PENDIENTE: es un número temporal; cambiar por el de la agrupación.
export const WHATSAPP_NUMBER = '56945079058';

export const INSTAGRAM_URL = 'https://www.instagram.com/pro_animal_calle_larga/';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100064331996951';
export const EMAIL = '';

// Link de pago de Mercado Pago para donaciones
export const MERCADO_PAGO_URL = 'https://link.mercadopago.cl/proanimalcallelarga';

export const whatsappLink = (mensaje) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`
    : null;

// Enlace directo a la ficha de un animal (para compartir en Instagram, WhatsApp, etc.)
// Dirección de la página pública. La app de administración vive en otro dominio
// (Firebase Hosting), así que esta dirección va completa.
export const URL_PAGINA = import.meta.env.DEV
  ? 'http://localhost:5173/pro-animal-calle-larga/'
  : 'https://strangerboxx.github.io/pro-animal-calle-larga/';

export const enlaceAnimal = (id) => `${URL_PAGINA}#/animal/${id}`;

// Copia texto al portapapeles. Devuelve true si se pudo.
export const copiarTexto = async (texto) => {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    window.prompt('Copia este enlace:', texto);
    return false;
  }
};
