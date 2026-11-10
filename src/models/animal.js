// Modelo de un animal en adopción.
// Cuando se conecte una base de datos, cada registro debe tener esta forma.
//
// Animal {
//   id: string
//   nombre: string
//   especie: 'Perro' | 'Gato' | 'Otro'
//   sexo: 'Macho' | 'Hembra'
//   edad: string            // texto libre, ej: 'Cachorro (4 meses)'
//   tamaño: 'Pequeño' | 'Mediano' | 'Grande'
//   descripcion: string
//   fotos: string[]         // URLs o rutas; la primera es la principal
//   vacunado, esterilizado, desparasitado, chip: boolean
//   estado: 'Disponible' | 'Adoptado'
// }

export const ESPECIES = ['Perro', 'Gato', 'Otro'];
export const SEXOS = ['Macho', 'Hembra'];
export const TAMAÑOS = ['Pequeño', 'Mediano', 'Grande'];

// Datos de salud que se muestran si el animal los tiene marcados
export const SALUD = [
  { campo: 'vacunado', label: 'Vacunado' },
  { campo: 'esterilizado', label: 'Esterilizado' },
  { campo: 'desparasitado', label: 'Desparasitado' },
  { campo: 'chip', label: 'Con chip' },
];

// Etiquetas cortas: especie, sexo, edad, tamaño (solo las que existan)
export const animalTags = (animal) =>
  [animal.especie, animal.sexo, animal.edad, animal.tamaño].filter(Boolean);

export const saludDe = (animal) => SALUD.filter(({ campo }) => animal[campo] === true);

export const estaDisponible = (animal) => animal.estado !== 'Adoptado';

// Lista de fotos válidas del animal (vacía si no tiene)
export const fotosDe = (animal) =>
  (Array.isArray(animal.fotos) ? animal.fotos : []).filter((f) => typeof f === 'string' && f.length > 0);
