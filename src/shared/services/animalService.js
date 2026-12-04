// Servicio de datos de los animales.
// Usa la versión real (Firebase + Cloudinary) si está configurada en config/firebase.js;
// si no, el modo de prueba (datos en el navegador).

import { FIREBASE_LISTO } from '../config/firebase';
import * as real from './animalService.firebase.js';
import * as prueba from './animalService.local.js';

const impl = FIREBASE_LISTO ? real : prueba;

export const MODO_PRUEBA = !FIREBASE_LISTO;

export const listAnimals = (...args) => impl.listAnimals(...args);
export const createAnimal = (...args) => impl.createAnimal(...args);
export const updateAnimal = (...args) => impl.updateAnimal(...args);
export const deleteAnimal = (...args) => impl.deleteAnimal(...args);
export const uploadPhoto = (...args) => impl.uploadPhoto(...args);
export const watchAnimals = (...args) => impl.watchAnimals(...args);
export const resetDemo = impl.resetDemo;
