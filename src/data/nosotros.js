// Contenido de "Quiénes somos" (tomado del sitio anterior de la agrupación)
const img = (archivo) => `${import.meta.env.BASE_URL}images/nosotros/${archivo}`;

export const LEMA = 'Al rescate de los más desprotegidos';

export const VISION =
  'ser una agrupación comprometida con la comunidad, que proteja los derechos de todos los animales y les dé una vida digna, libre de maltrato y abandono.';

export const PILARES = [
  {
    titulo: 'Rescatamos',
    texto:
      'Durante todo el año, nuestros voluntarios recorren la comuna para rescatar animales que sufren maltrato, abandono o accidentes.',
    foto: img('rescatamos.jpg'),
  },
  {
    titulo: 'Rehabilitamos',
    texto:
      'Los llevamos a centros veterinarios, donde reciben el tratamiento que necesitan para recuperarse.',
    foto: img('rehabilitamos.jpg'),
  },
  {
    titulo: 'Buscamos hogar',
    texto:
      'Cuando ya están sanos, hacemos campañas de adopción responsable para encontrarles una familia.',
    foto: img('buscamos-hogar.jpg'),
  },
];

export const FUNDADORAS = [
  { nombre: 'Ester Toledo', foto: img('ester-toledo.jpg') },
  { nombre: 'Macarena Cortés', foto: img('macarena-cortes.jpg') },
  { nombre: 'Yeimy Avilés', foto: img('yeimy-aviles.jpg') },
];

export const COLABORADORES = [
  { nombre: 'Municipalidad de Calle Larga', url: 'https://www.municallelarga.cl/' },
];
