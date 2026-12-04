// Service worker de la app de administración (Pro Animal Admin).
// Hace la app instalable y permite que abra aunque la conexión esté mala:
// primero intenta la red (datos siempre frescos) y, si falla, usa la copia guardada.
// Solo guarda archivos de la propia app; Firebase y Cloudinary siempre van por internet.

const CACHE = 'proanimal-admin-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copia));
        }
        return respuesta;
      })
      .catch(() =>
        caches.match(request).then((guardada) => guardada || (request.mode === 'navigate' ? caches.match('./') : undefined)),
      ),
  );
});
