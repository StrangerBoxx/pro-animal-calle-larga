// Animales de EJEMPLO para ver el diseño mientras no hay base de datos.
// Solo se muestran con `npm run dev`; en la página publicada NO aparecen.
// El panel de prueba (#/admin) parte con estos datos.
const img = (archivo) => `${import.meta.env.BASE_URL}hero/${archivo}`;

const animalsExample = [
  {
    id: 'canela',
    nombre: 'Canela (ejemplo)',
    especie: 'Perro',
    sexo: 'Hembra',
    edad: 'Cachorro',
    edadDetalle: '4 meses',
    tamaño: 'Mediano',
    descripcion: 'Animal de ejemplo. Aquí va la historia y el carácter del animalito.',
    fotos: [img('rescue-3.jpg'), img('rescue-2.jpg')],
    vacunado: true,
    desparasitado: true,
    estado: 'Disponible',
  },
  {
    id: 'toby',
    nombre: 'Toby (ejemplo)',
    especie: 'Perro',
    sexo: 'Macho',
    edad: 'Adulto',
    tamaño: 'Grande',
    descripcion: 'Animal de ejemplo. Juguetón, sociable con otros perros.',
    fotos: [img('rescue-4.jpg')],
    vacunado: true,
    esterilizado: true,
    chip: true,
    estado: 'Disponible',
  },
  {
    id: 'luna',
    nombre: 'Luna (ejemplo)',
    especie: 'Perro',
    sexo: 'Hembra',
    edad: 'Joven',
    tamaño: 'Pequeño',
    descripcion: 'Animal de ejemplo. Tranquila y cariñosa.',
    fotos: [img('rescue-1.jpg'), img('rescue-2.jpg'), img('rescue-3.jpg')],
    estado: 'Reservado',
  },
  {
    id: 'rocky',
    nombre: 'Rocky (ejemplo)',
    especie: 'Perro',
    sexo: 'Macho',
    edad: 'Adulto',
    descripcion: 'Ejemplo de animal ya adoptado.',
    fotos: [img('rescue-2.jpg')],
    estado: 'Adoptado',
  },
];

export default animalsExample;
