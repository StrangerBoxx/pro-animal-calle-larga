// Servicio de datos de los animales — MODO DE PRUEBA.
// Guarda todo en el navegador (localStorage), sin Firebase ni Cloudinary.
// Solo funciona con `npm run dev`; en la página publicada la lista va vacía.
// Tiene las mismas funciones que animalService.firebase.js.

import animalsExample from '../data/animalsExample';
import { slugDe } from '../models/animal';
import { comprimirImagen, blobADataUrl } from './imageUtils';

const CLAVE = 'proanimal.demo.animals';
const EVENTO = 'proanimal:animals-changed';
const ACTIVO = import.meta.env.DEV;

const leer = () => {
  try {
    const raw = localStorage.getItem(CLAVE);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const escribir = (lista) => {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  } catch (e) {
    if (e?.name === 'QuotaExceededError') {
      throw new Error('El modo de prueba se quedó sin espacio para fotos. Elimina algún animal o usa "Restablecer ejemplos".');
    }
    throw e;
  }
  window.dispatchEvent(new Event(EVENTO));
};

const ejemplos = () => {
  const ahora = Date.now();
  return animalsExample.map((a, i) => ({ ...a, createdAt: ahora - i * 1000, updatedAt: ahora - i * 1000 }));
};

const todos = () => {
  if (!ACTIVO) return [];
  const guardados = leer();
  if (guardados) return guardados;
  const iniciales = ejemplos();
  try {
    escribir(iniciales);
  } catch {
    // sin almacenamiento disponible: se usan los ejemplos en memoria
  }
  return iniciales;
};

const idUnico = (nombre, lista) => {
  const base = slugDe(nombre);
  const usados = new Set(lista.map((a) => a.id));
  if (!usados.has(base)) return base;
  let n = 2;
  while (usados.has(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
};

// Lista ordenada: los más recientes primero
export const listAnimals = async () => [...todos()].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));

export const createAnimal = async (datos) => {
  const lista = todos();
  const ahora = Date.now();
  const animal = { ...datos, nombre: datos.nombre.trim(), id: idUnico(datos.nombre, lista), createdAt: ahora, updatedAt: ahora };
  escribir([animal, ...lista]);
  return animal;
};

export const updateAnimal = async (id, cambios) => {
  const lista = todos();
  const actualizado = { ...lista.find((a) => a.id === id), ...cambios, id, updatedAt: Date.now() };
  escribir(lista.map((a) => (a.id === id ? actualizado : a)));
  return actualizado;
};

export const deleteAnimal = async (id) => {
  escribir(todos().filter((a) => a.id !== id));
};

// Sube una foto y devuelve su URL. En prueba: la comprime y la guarda como texto (data URL).
export const uploadPhoto = async (archivo) => {
  const blob = await comprimirImagen(archivo, 900, 0.75);
  return blobADataUrl(blob);
};

// Entrega la lista ahora y cada vez que cambie (también desde otra pestaña).
// Devuelve la función para dejar de escuchar.
export const watchAnimals = (onData, onError) => {
  const enviar = () => listAnimals().then(onData).catch(onError);
  enviar();
  window.addEventListener(EVENTO, enviar);
  window.addEventListener('storage', enviar);
  return () => {
    window.removeEventListener(EVENTO, enviar);
    window.removeEventListener('storage', enviar);
  };
};

// Solo modo de prueba: vuelve a los animales de ejemplo
export const resetDemo = async () => {
  try {
    localStorage.removeItem(CLAVE);
  } catch {
    // nada que borrar
  }
  window.dispatchEvent(new Event(EVENTO));
};

