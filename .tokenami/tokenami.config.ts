import dsConfig, { aliases as dsAliases } from '@tokenami/ds';
import { createConfig, type Aliases } from '@tokenami/css';

export const aliases = { ...dsAliases } satisfies Aliases;

export default function config() {
  return createConfig({
    ...dsConfig(),
    include: ['./src/**/*.{ts,tsx}'],
    aliases,
  });
}
