// Servicio de datos de los animales — VERSIÓN REAL.
// Datos en Firebase Firestore (colección "animales") y fotos en Cloudinary.
// Tiene las mismas funciones que animalService.local.js.

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from './firebaseApp';
import { CLOUDINARY, CLOUDINARY_LISTO } from '../config/firebase';
import { slugDe } from '../models/animal';
import { comprimirImagen } from './imageUtils';

const COLECCION = 'animales';
const coleccion = () => collection(db, COLECCION);
const ordenados = () => query(coleccion(), orderBy('createdAt', 'desc'));
const desdeDoc = (d) => ({ ...d.data(), id: d.id });

// Quita valores undefined (Firestore no los acepta) y el id (va en la ruta del documento)
const limpiar = (datos) => {
  const salida = {};
  for (const [clave, valor] of Object.entries(datos)) {
    if (valor !== undefined && clave !== 'id') salida[clave] = valor;
  }
  return salida;
};

// El id es el nombre en formato de enlace (toby, toby-2, …) para que el link sea legible
const idUnico = async (nombre) => {
  const base = slugDe(nombre);
  for (let n = 1; n < 100; n += 1) {
    const id = n === 1 ? base : `${base}-${n}`;
    if (!(await getDoc(doc(db, COLECCION, id))).exists()) return id;
  }
  return `${base}-${Date.now()}`;
};

export const listAnimals = async () => (await getDocs(ordenados())).docs.map(desdeDoc);

export const createAnimal = async (datos) => {
  const ahora = Date.now();
  const id = await idUnico(datos.nombre);
  const animal = { ...limpiar(datos), nombre: datos.nombre.trim(), createdAt: ahora, updatedAt: ahora };
  await setDoc(doc(db, COLECCION, id), animal);
  return { ...animal, id };
};

export const updateAnimal = async (id, cambios) => {
  const datos = { ...limpiar(cambios), updatedAt: Date.now() };
  await updateDoc(doc(db, COLECCION, id), datos);
  return { ...datos, id };
};

// Nota: las fotos quedan guardadas en Cloudinary (borrarlas desde el navegador requiere un servidor).
export const deleteAnimal = async (id) => {
  await deleteDoc(doc(db, COLECCION, id));
};

// Comprime la foto y la sube a Cloudinary. Devuelve una URL optimizada (formato y calidad automáticos).
export const uploadPhoto = async (archivo) => {
  if (!CLOUDINARY_LISTO) throw new Error('Falta configurar Cloudinary para subir fotos (ver src/config/firebase.js)');
  const blob = await comprimirImagen(archivo, 1600, 0.85);
  const form = new FormData();
  form.append('file', blob, 'foto.jpg');
  form.append('upload_preset', CLOUDINARY.uploadPreset);

  const resp = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY.cloudName}/image/upload`, {
    method: 'POST',
    body: form,
  });
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok || !json.secure_url) {
    throw new Error(json.error?.message ? `No se pudo subir la foto: ${json.error.message}` : 'No se pudo subir la foto');
  }
  return json.secure_url.replace('/upload/', '/upload/f_auto,q_auto,c_limit,w_1200/');
};

// Entrega la lista ahora y en tiempo real cada vez que cambie
export const watchAnimals = (onData, onError) =>
  onSnapshot(
    ordenados(),
    (snap) => onData(snap.docs.map(desdeDoc)),
    (err) => onError?.(err),
  );

// Solo existe en modo de prueba
export const resetDemo = null;
