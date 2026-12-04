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
| **Pro Animal Admin** (PWA instalable) | https://proanimal-callelarga.web.app | `src/admin-app/` |

La página pública se publica en **GitHub Pages** y la app de administración en **Firebase Hosting**:
dominios separados, así la página no tiene ninguna ruta de administración.

```bash
npm run dev            # página pública  → http://localhost:5173/pro-animal-calle-larga/
npm run dev:admin      # app de admin    → http://localhost:5174/
npm run deploy         # publica las dos (o deploy:pagina / deploy:admin por separado)
```

Cada animal tiene su propio enlace: `.../#/animal/<id>`. QR de la app de admin: `docs/qr-admin.png`.

## Estructura

```
index.html                 Entrada de la página pública
admin/index.html           Entrada de la app de administración
admin/public/              Manifiesto, service worker e íconos de la app admin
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
firestore.rules            Reglas de seguridad (se publican con: npx firebase-tools deploy --only firestore:rules)
```

## Servicios (todos gratis)

- **Firebase** (proyecto `proanimal-callelarga`): base de datos Firestore en Santiago y login con Google.
  Los administradores son los correos en la colección `admins` de Firestore.
- **Cloudinary** (`kpcs2knc`, preset `proanimal_fotos`): fotos de los animales.
- **GitHub Pages**: hosting de la página pública.
- **Firebase Hosting**: hosting de la app de administración (`proanimal-callelarga.web.app`).
