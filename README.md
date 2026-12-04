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

## Dos apps en un solo proyecto

| App | Dirección | Código |
|---|---|---|
| **Página pública** | https://strangerboxx.github.io/pro-animal-calle-larga/ | `src/public-site/` |
| **Pro Animal Admin** (PWA instalable) | https://strangerboxx.github.io/pro-animal-calle-larga/admin/ | `src/admin-app/` |

`npm run deploy` publica las dos. Cada animal tiene su propio enlace: `.../#/animal/<id>`.

## Estructura

```
index.html                 Entrada de la página pública
admin/index.html           Entrada de la app de administración
src/
  shared/                  Lo que usan las dos apps
    config/                Contacto, redes, Mercado Pago, Firebase y Cloudinary
    models/animal.js       Forma de un animal, estados, etiquetas, validación
    services/              Datos (Firestore), fotos (Cloudinary), modo de prueba local
    controllers/           useAnimals: carga los animales en tiempo real
    components/Logo.jsx
  public-site/             Página pública: secciones, ficha del animal, textos (data/)
  admin-app/               App de administración: login, lista, formulario, instalar app
public/
  hero/                    Fotos y videos de la portada
  images/                  Fotos de Nosotros, donaciones y la huella
  admin/                   Manifiesto, service worker e íconos de la app admin
firestore.rules            Reglas de seguridad (se publican con: npx firebase-tools deploy --only firestore:rules)
```

## Servicios (todos gratis)

- **Firebase** (proyecto `proanimal-callelarga`): base de datos Firestore en Santiago y login con Google.
  Los administradores son los correos en la colección `admins` de Firestore.
- **Cloudinary** (`kpcs2knc`, preset `proanimal_fotos`): fotos de los animales.
- **GitHub Pages**: hosting de las dos apps.
