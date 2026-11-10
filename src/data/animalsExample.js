// Animales de EJEMPLO para ver el diseño mientras no hay base de datos.
// Solo se muestran con `npm run dev`; en la página publicada NO aparecen.
const img = (archivo) => `${import.meta.env.BASE_URL}hero/${archivo}`;

const animalsExample = [
  {
    id: 'canela',
    nombre: 'Canela (ejemplo)',
    especie: 'Perro',
    sexo: 'Hembra',
    edad: 'Cachorro',
    tamaño: 'Mediano',
    descripcion: 'Animal de ejemplo. Aquí va la historia y el carácter del animalito.',
    fotos: [img('rescate-3.jpg'), img('rescate-2.jpg')],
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
    fotos: [img('rescate-4.jpg')],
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
    fotos: [img('rescate-1.jpg'), img('rescate-2.jpg'), img('rescate-3.jpg')],
    estado: 'Disponible',
  },
  {
    id: 'rocky',
    nombre: 'Rocky (ejemplo)',
    especie: 'Perro',
    sexo: 'Macho',
    edad: 'Adulto',
    descripcion: 'Ejemplo de animal ya adoptado.',
    fotos: [img('rescate-2.jpg')],
    estado: 'Adoptado',
  },
];

export default animalsExample;
