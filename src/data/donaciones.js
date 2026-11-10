// Aportes mensuales (suscripción con Virtualpos).
// Cada opción lleva el nombre de uno de los rescatados más emblemáticos de la agrupación.
const img = (archivo) => `${import.meta.env.BASE_URL}images/donaciones/${archivo}`;
const BASE = 'https://suscripcion-pat.virtualpos.cl/agrupacion-pro-animal';

const donacionesMensuales = [
  { nombre: 'Lazarito', monto: 1000, url: `${BASE}/c037a846353e3cbf13f7c130aae3326a`, foto: img('lazarito.jpg') },
  { nombre: 'Snoppy', monto: 2000, url: `${BASE}/cf56504fd590a0397051a65eaf8d3c08`, foto: img('snoppy.jpg') },
  { nombre: 'Lobito', monto: 5000, url: `${BASE}/83769839908b99422b7bba7b6726cd64`, foto: img('lobito.jpg') },
  { nombre: 'Cholita', monto: 10000, url: `${BASE}/d80cdea9a6c8a72afef4217b34924014`, foto: img('cholita.jpg') },
];

export const formatoPesos = (monto) => `$${monto.toLocaleString('es-CL')}`;

export default donacionesMensuales;
