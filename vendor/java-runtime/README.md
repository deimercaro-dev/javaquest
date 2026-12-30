# Java runtime

Unmodified copies of the files that let the playground compile and run Java in the browser. They come from <https://teavm.org/playground/3/>. `scripts/prepare-java.mjs` checks each file against `scripts/java-runtime-lock.json` and copies it to `public/java-runtime/`.

- **teavm-javac and TeaVM**, by Alexey Andreev and contributors: Apache License 2.0. Source: <https://github.com/konsoletyper/teavm-javac> and <https://github.com/konsoletyper/teavm>.
- **javac and the OpenJDK components** inside `compiler.wasm`: GPL 2.0 with the Classpath Exception. The upstream build downloads its OpenJDK source from <https://github.com/openjdk/jdk25u>, at the revision set in `gradle.properties` of teavm-javac.

Both license texts are in this folder. JavaQuest's MIT license does not cover these files.

To update them, download the new files, review the upstream changes, replace the hashes in the lock and run `npm run java:prepare && node scripts/verify-java.mjs`.
