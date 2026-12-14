# Portafolio personal con Astro

Web adaptable para presentar tu perfil como programador.

## Desarrollo local

Necesitas Node.js y npm. Desde la carpeta del proyecto, ejecuta:

```sh
npm install
npm run dev
```

Abre en tu navegador la dirección que indique Astro, normalmente `http://localhost:4321`.

Para generar la versión de producción, ejecuta `npm run build`. Para previsualizarla, ejecuta `npm run preview`.

## Personalización

- En `src/pages/index.astro`, actualiza la presentación, las tecnologías, los proyectos y los enlaces de contacto. El contenido inicial se basa en el perfil público de GitHub de Jorge Flores.
- Modifica los colores y el diseño en `src/styles/global.css`.

Las fuentes se cargan desde Google Fonts cuando hay conexión; si no, se muestran fuentes del sistema.

Los iconos de tecnologías se basan en [Simple Icons](https://simpleicons.org/) (CC0) y se presentan con una estética inspirada en máquinas arcade.
