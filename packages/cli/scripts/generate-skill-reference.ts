import {writeFile} from 'node:fs/promises';
import {
  OPTIONS_REFERENCE_PATH,
  renderOptionsReference,
} from '../src/skill/reference';

await writeFile(OPTIONS_REFERENCE_PATH, renderOptionsReference());
process.stderr.write(`wrote ${OPTIONS_REFERENCE_PATH}\n`);
