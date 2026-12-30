import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const source = path.resolve('vendor/java-runtime');
const directory = path.resolve('public/java-runtime');
const { files } = JSON.parse(await readFile('scripts/java-runtime-lock.json', 'utf8'));
await mkdir(directory, { recursive: true });
for (const [file, expected] of Object.entries(files)) {
  const data = await readFile(path.join(source, file));
  const hash = createHash('sha256').update(data).digest('hex');
  if (hash !== expected)
    throw new Error(
      `Integrity mismatch: ${file}. Review upstream changes before updating the lock.`,
    );
  await writeFile(path.join(directory, file), data);
  console.log(`${file}: ${data.length} bytes (${hash})`);
}
await writeFile(
  path.join(directory, 'THIRD_PARTY_NOTICES.md'),
  await readFile('THIRD_PARTY_NOTICES.md'),
);
