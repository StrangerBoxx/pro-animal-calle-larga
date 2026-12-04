import { useEffect, useState } from 'react';
import { watchAuth, entrar as entrarServicio, salir } from '../services/authService';

// Controlador de sesión del panel de administración.
// estado: 'cargando' | 'fuera' | 'admin' | 'sin-permiso'
const useAuth = () => {
  const [sesion, setSesion] = useState({ estado: 'cargando', usuario: null });
  const [error, setError] = useState('');

  useEffect(() => watchAuth(setSesion), []);

  const entrar = async () => {
    setError('');
    try {
      await entrarServicio();
    } catch (e) {
      setError(e?.message || 'No se pudo iniciar sesión');
    }
  };

  return { ...sesion, error, entrar, salir };
};

export default useAuth;
