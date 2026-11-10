// Modelo de un animal en adopción.
// Cuando se conecte una base de datos, cada registro debe tener esta forma.
//
// Animal {
//   id: string              // también es el enlace: #/animal/<id>
//   nombre: string
//   especie: 'Perro' | 'Gato' | 'Otro'
//   sexo: 'Macho' | 'Hembra'
//   edad: 'Cachorro' | 'Joven' | 'Adulto' | 'Senior'
//   edadDetalle: string     // opcional, ej: '4 meses'
//   tamaño: 'Pequeño' | 'Mediano' | 'Grande'
//   descripcion: string
//   fotos: string[]         // URLs; la primera es la principal
//   vacunado, esterilizado, desparasitado, chip: boolean
//   estado: 'Disponible' | 'Reservado' | 'Adoptado'
//   createdAt, updatedAt: number (fecha en milisegundos)
// }

export const ESPECIES = ['Perro', 'Gato', 'Otro'];
export const SEXOS = ['Macho', 'Hembra'];
export const EDADES = ['Cachorro', 'Joven', 'Adulto', 'Senior'];
export const TAMAÑOS = ['Pequeño', 'Mediano', 'Grande'];
export const ESTADOS = ['Disponible', 'Reservado', 'Adoptado'];

// Datos de salud que se muestran si el animal los tiene marcados
export const SALUD = [
  { campo: 'vacunado', label: 'Vacunado' },
  { campo: 'esterilizado', label: 'Esterilizado' },
  { campo: 'desparasitado', label: 'Desparasitado' },
  { campo: 'chip', label: 'Con chip' },
];

// Animal vacío para el formulario de "Agregar"
export const nuevoAnimal = () => ({
  nombre: '',
  especie: 'Perro',
  sexo: '',
  edad: '',
  edadDetalle: '',
  tamaño: '',
  descripcion: '',
  fotos: [],
  vacunado: false,
  esterilizado: false,
  desparasitado: false,
  chip: false,
  estado: 'Disponible',
});

// Devuelve un objeto { campo: 'mensaje' } con los errores (vacío si está todo bien)
export const validarAnimal = (animal) => {
  const errores = {};
  if (!animal.nombre?.trim()) errores.nombre = 'Escribe el nombre';
  if (fotosDe(animal).length === 0) errores.fotos = 'Agrega al menos una foto';
  return errores;
};

const textoEdad = (animal) =>
  animal.edad && animal.edadDetalle ? `${animal.edad} (${animal.edadDetalle})` : animal.edad || animal.edadDetalle;

// Etiquetas cortas: especie, sexo, edad, tamaño (solo las que existan)
export const animalTags = (animal) =>
  [animal.especie, animal.sexo, textoEdad(animal), animal.tamaño].filter(Boolean);

export const saludDe = (animal) => SALUD.filter(({ campo }) => animal[campo] === true);

// Terminación según sexo para textos: "adoptad" + o/a. Sin sexo usa "o/a".
export const oa = (animal) => (animal.sexo === 'Hembra' ? 'a' : animal.sexo === 'Macho' ? 'o' : 'o/a');
// Pronombre: "adoptar" + lo/la
export const loLa = (animal) => (animal.sexo === 'Hembra' ? 'la' : animal.sexo === 'Macho' ? 'lo' : 'lo/la');

export const estaAdoptado = (animal) => animal.estado === 'Adoptado';
export const estaReservado = (animal) => animal.estado === 'Reservado';
// Se muestra en "Animalitos en adopción" (disponibles y reservados)
export const estaDisponible = (animal) => !estaAdoptado(animal);

// Lista de fotos válidas del animal (vacía si no tiene)
export const fotosDe = (animal) =>
  (Array.isArray(animal.fotos) ? animal.fotos : []).filter((f) => typeof f === 'string' && f.length > 0);

// Convierte el nombre en un id apto para enlaces: "Toña Luz" -> "tona-luz"
export const slugDe = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'animal';
