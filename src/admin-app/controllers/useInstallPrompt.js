import { useEffect, useState } from 'react';

// Controlador del botón "Instalar app" (Android / Chrome / Edge).
// Chrome avisa con el evento `beforeinstallprompt` cuando la app se puede instalar;
// lo guardamos y lo lanzamos cuando la persona toca el botón.
//
// estado: 'instalada'    ya se está usando como app (abierta desde el ícono)
//         'disponible'   se puede instalar con el botón
//         'no-disponible' el navegador no ofrece instalar (otro navegador, o aún no cumple requisitos)

const yaInstalada = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

const useInstallPrompt = () => {
  const [aviso, setAviso] = useState(null);
  const [instalada, setInstalada] = useState(yaInstalada);

  useEffect(() => {
    const alPoderInstalar = (e) => {
      e.preventDefault(); // evita la barra automática de Chrome: usamos nuestro botón
      setAviso(e);
    };
    const alInstalar = () => {
      setInstalada(true);
      setAviso(null);
    };
    window.addEventListener('beforeinstallprompt', alPoderInstalar);
    window.addEventListener('appinstalled', alInstalar);
    return () => {
      window.removeEventListener('beforeinstallprompt', alPoderInstalar);
      window.removeEventListener('appinstalled', alInstalar);
    };
  }, []);

  const instalar = async () => {
    if (!aviso) return;
    aviso.prompt();
    const { outcome } = await aviso.userChoice;
    if (outcome === 'accepted') setInstalada(true);
    setAviso(null); // el aviso solo se puede usar una vez
  };

  const estado = instalada ? 'instalada' : aviso ? 'disponible' : 'no-disponible';
  return { estado, instalar };
};

export default useInstallPrompt;
