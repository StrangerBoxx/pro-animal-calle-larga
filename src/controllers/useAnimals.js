import { useEffect, useState } from 'react';
import { estaDisponible } from '../models/animal';
import animalsExample from '../data/animalsExample';

// Fuente de datos de los animales.
// Por ahora no hay base de datos: en desarrollo se usan ejemplos y en producción la lista va vacía.
// Cuando exista la base de datos, solo hay que cambiar esta función.
const fetchAnimals = async () => (import.meta.env.DEV ? animalsExample : []);

// Controlador: carga los animales y los separa en disponibles y adoptados.
// status: 'cargando' | 'listo' | 'error'
const useAnimals = () => {
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState('cargando');

  useEffect(() => {
    let activo = true;
    fetchAnimals()
      .then((data) => {
        if (!activo) return;
        setTodos(data);
        setStatus('listo');
      })
      .catch(() => activo && setStatus('error'));
    return () => {
      activo = false;
    };
  }, []);

  return {
    status,
    todos,
    disponibles: todos.filter(estaDisponible),
    adoptados: todos.filter((a) => !estaDisponible(a)),
  };
};

export default useAnimals;
