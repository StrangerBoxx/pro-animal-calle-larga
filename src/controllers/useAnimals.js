import { useCallback, useEffect, useState } from 'react';
import { estaAdoptado, estaDisponible } from '../models/animal';
import {
  watchAnimals,
  createAnimal,
  updateAnimal,
  deleteAnimal,
  uploadPhoto,
  resetDemo,
  MODO_PRUEBA,
} from '../services/animalService';

// Controlador: carga los animales, se actualiza solo cuando cambian
// y los separa en disponibles (incluye reservados) y adoptados.
// status: 'cargando' | 'listo' | 'error'
const useAnimals = () => {
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState('cargando');

  useEffect(() => {
    let activo = true;
    const dejarDeEscuchar = watchAnimals(
      (data) => {
        if (!activo) return;
        setTodos(data);
        setStatus('listo');
      },
      () => activo && setStatus('error'),
    );
    return () => {
      activo = false;
      dejarDeEscuchar();
    };
  }, []);

  return {
    status,
    todos,
    disponibles: todos.filter(estaDisponible),
    adoptados: todos.filter(estaAdoptado),
  };
};

// Controlador del panel de administración: lo mismo + las acciones
export const useAdminAnimals = () => {
  const datos = useAnimals();

  const cambiarEstado = useCallback((animal, estado) => updateAnimal(animal.id, { estado }), []);

  return {
    ...datos,
    crear: createAnimal,
    actualizar: updateAnimal,
    eliminar: deleteAnimal,
    subirFoto: uploadPhoto,
    restablecer: resetDemo, // null fuera del modo de prueba
    modoPrueba: MODO_PRUEBA,
    cambiarEstado,
  };
};

export default useAnimals;
