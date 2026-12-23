# Portfolio visual — Guille Ortega

Portfolio visual de **Guillermo Luis Ortega Gallardo**, desarrollador
Java / Frontend / Backend / Bases de datos en Badajoz, con **multi-layer parallax
scrolling** en la cabecera.

La escena inicial es su espacio de trabajo de noche en varias capas
—cielo, skyline, muralla, tarjetas flotantes de código, base de datos y
Android, mesa con dos monitores y tipografía en primer plano— que se
separan a distintas velocidades al hacer scroll. En escritorio también
reaccionan al movimiento del ratón.

## Contenido

- **Sobre mí** — DAW titulado, DAM en curso y grado superior de
  Eficiencia Energética y Energía Solar Térmica titulado.
- **Proyectos (11)** — Moustache Barber Badajoz, Cines Aurora, Familia
  Tombsworn, Portfolio 02 y Portfolio Curved con enlace a su demo, más
  TFG_GOG, PMDM Android, PSP Java, SGE, prácticas en ADA Sistemas y
  energía solar.
- **Herramientas y trayectoria**.
- **Contacto** — guillecrb@gmail.com.

## Cómo probarlo

Abre `index.html` en el navegador. No necesita servidor ni instalación:
es HTML, CSS y JavaScript sin dependencias.

Si lo abres desde Visual Studio Code, también vale con Live Server.

## Estructura

```text
Portfolio_2/
  index.html   Estructura y contenido del portfolio
  style.css    Estilos y capas del parallax
  script.js    Movimiento de capas con scroll y ratón
  README.md    Este archivo
```

## La idea del efecto

Cada capa lleva su propia velocidad (`data-speed`). Al hacer scroll, el
JavaScript desplaza cada capa en proporción a esa velocidad:

```js
const y = scrollY * speed;
layer.style.transform = `translate3d(0, ${y}px, 0)`;
```

Las capas lejanas se mueven despacio y las cercanas deprisa: eso crea la
sensación de profundidad, como si entraras en el espacio.

## Accesibilidad y móvil

- En móvil el parallax sigue funcionando con el scroll táctil.
- Respeta `prefers-reduced-motion`: sin movimiento si el sistema lo pide.
- El contenido se lee igual aunque JavaScript no cargue.

## Pendiente

Ampliar el bloque de proyectos con las prácticas de DAM y DAW de más
asignaturas —Diseño de Interfaces Web, Acceso a Datos, Programación y
Bases de Datos— según se vayan subiendo a Drive.
