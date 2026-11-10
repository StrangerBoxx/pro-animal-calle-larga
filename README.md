# Agrupación Pro Animal Calle Larga

Sitio web de la Agrupación Pro Animal Calle Larga para mostrar animales en adopción y recibir ayuda.

Sitio publicado: https://strangerboxx.github.io/pro-animal-calle-larga

## Tecnologías

- React + Vite + Tailwind CSS
- GitHub Pages para el hosting

## Desarrollo

```bash
npm install
npm run dev       # servidor local
npm run lint      # revisar el código
npm run deploy    # compilar y publicar en GitHub Pages
```

## Estructura

```
src/
  config/site.js           Contacto: WhatsApp, redes, Mercado Pago
  models/animal.js         Forma de un animal, especies, etiquetas y salud
  data/animalsExample.js   Animales de ejemplo (solo se ven con npm run dev)
  data/faq.js              Preguntas frecuentes de adopción
  data/about.js            Quiénes somos: visión, pilares, fundadoras, colaboradores
  data/donations.js        Aportes mensuales (Virtualpos)
  services/animalService.js  Guarda y lee los animales (hoy: modo de prueba en el navegador)
  controllers/useAnimals.js  Carga los animales y expone las acciones del panel
  controllers/useAuth.js     Sesión del panel (hoy: simulada)
  views/
    pages/Home.jsx         Página principal
    pages/AdminPage.jsx    Panel de administración (#/admin, solo con npm run dev por ahora)
    admin/                 Pantallas del panel: lista, formulario, fotos, confirmaciones
    sections/              Portada, Animalitos, Ya adoptados, Nosotros, Preguntas, Cómo ayudar
    components/            Navbar, Footer, tarjetas, ficha, galería, compartir, WhatsApp
public/hero/               Fotos y videos del carrusel de portada
public/images/             Logo, fotos de Nosotros y de donaciones
public/og-image.jpg        Imagen que aparece al compartir el enlace
```

Cada animal tiene su propio enlace: `.../#/animal/<id>`.
