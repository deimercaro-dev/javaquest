<img src="docs/images/social.png" alt="JavaQuest. Aprende Java en tu navegador." width="100%">

# JavaQuest

Aprende Java en tu navegador: 30 lecciones en español e inglés, con un compilador real que funciona en la página.

[![Checks](https://github.com/deimercaro-dev/javaquest/actions/workflows/ci.yml/badge.svg)](https://github.com/deimercaro-dev/javaquest/actions/workflows/ci.yml)

**[Abrir la demo](https://javaquest-gamma.vercel.app/es)** · [Instalación](docs/setup.md) · [Arquitectura](docs/architecture.md) · [Read in English](README.md)

## Qué puedes hacer

- **Aprender.** 30 lecciones, desde la historia de Java hasta los objetos y las colecciones.
- **Practicar.** Escribe Java y ejecútalo en la página, sin crear una cuenta.
- **Construir.** Tres proyectos guiados: una calculadora, un juego de adivinar el número y un gestor de tareas. Estos necesitan un JDK en tu computador.
- **Consultar.** Un glosario bilingüe de 30 términos, con enlaces a las lecciones.

Las unidades futuras, como SQL y Spring Boot, aparecen marcadas como próximas.

## Cómo ejecuta Java en el navegador

<img src="docs/images/playground-run.png" alt="El playground de JavaQuest después de ejecutar. El panel de salida muestra: Hola, JavaQuest!" width="100%">

El compilador es `javac` con TeaVM, preparado para WebAssembly. Tu código se compila y se ejecuta en tu propio equipo, no en un servidor.

- La primera ejecución descarga unos 7 MB, así que tarda más que las siguientes.
- Cada ejecución se detiene a los 5 segundos o a los 32 KB de salida.
- Cubre lo que enseñan las lecciones, no un JDK de escritorio completo. `Scanner` no funciona aquí.

## Cuentas y progreso

Tu progreso y tus borradores se guardan en tu navegador. El código también admite cuentas con Supabase, pero la demo no las tiene conectadas. La [guía de instalación](docs/setup.md) explica cómo añadirlas.

## Ejecutarlo en tu equipo

Necesitas Git y Node.js 22 o superior. No necesitas Java.

```bash
git clone https://github.com/deimercaro-dev/javaquest.git
cd javaquest
npm ci
npm run java:prepare
npm run dev
```

Abre http://localhost:3000/es.

## Pruebas

```bash
npm run typecheck
npm run lint
npm test
node scripts/verify-java.mjs
npm run build
```

Para las pruebas de navegador, inicia la app y ejecuta `npm run test:e2e` en otra terminal. Usan el Chrome que tengas instalado.

## Contribuir

Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). También puedes consultar la [ruta educativa](docs/curriculum.md), el [sistema visual](docs/design-system.md) y la [verificación](docs/verification.md).

## Licencia

Código con licencia [MIT](LICENSE). Lecciones con [CC BY 4.0](CONTENT_LICENSE.md). Consulta las [atribuciones de terceros](THIRD_PARTY_NOTICES.md).
