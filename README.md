<img src="docs/images/social.png" alt="JavaQuest. Learn Java in your browser." width="100%">

# JavaQuest

Learn Java in your browser: 30 lessons in Spanish and English, with a real compiler that runs on the page.

[![Checks](https://github.com/deimercaro-dev/javaquest/actions/workflows/ci.yml/badge.svg)](https://github.com/deimercaro-dev/javaquest/actions/workflows/ci.yml)

**[Open the live demo](https://javaquest-gamma.vercel.app/en)** · [Setup guide](docs/setup.md) · [Architecture](docs/architecture.md) · [Leer en español](README.es.md)

## What you can do

- **Learn.** 30 lessons, from the history of Java to objects and collections.
- **Practise.** Write Java and run it on the page. No account needed.
- **Build.** Three guided projects: a calculator, a guessing game and a task manager. These need a JDK on your computer.
- **Look things up.** A bilingual glossary of 30 terms, linked to the lessons.

Later units, such as SQL and Spring Boot, are marked as upcoming.

## How it runs Java in a browser

<img src="docs/images/playground-run.png" alt="The JavaQuest playground after a run. The output panel shows: Hola, JavaQuest!" width="100%">

The compiler is `javac` with TeaVM, built for WebAssembly. Your code compiles and runs on your own machine, not on a server.

- The first run downloads about 7 MB, so it takes longer than the next ones.
- Each run stops at 5 seconds or 32 KB of output.
- It covers what the lessons teach, not a full desktop JDK. `Scanner` does not work here.

## Accounts and progress

Your progress and drafts stay in your browser. The code also supports accounts with Supabase, but the live demo does not have them connected. The [setup guide](docs/setup.md) explains how to add them.

## Run it locally

You need Git and Node.js 22 or later. You don't need Java.

```bash
git clone https://github.com/deimercaro-dev/javaquest.git
cd javaquest
npm ci
npm run java:prepare
npm run dev
```

Open http://localhost:3000/en.

## Tests

```bash
npm run typecheck
npm run lint
npm test
node scripts/verify-java.mjs
npm run build
```

For the browser tests, start the app and run `npm run test:e2e` in a second terminal. They use your installed Chrome.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The other guides are in Spanish: [curriculum](docs/curriculum.md), [design system](docs/design-system.md) and [verification](docs/verification.md).

## License

Code under [MIT](LICENSE). Lessons under [CC BY 4.0](CONTENT_LICENSE.md). See the [third-party notices](THIRD_PARTY_NOTICES.md).
