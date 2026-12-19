import { createCss } from '@tokenami/css';
import { aliases } from '../.tokenami/tokenami.config';

export type * from '@tokenami/css';
export const css = createCss(
  { aliases },
  // vite automatically escapes special chars in style
  // attributes so we prevent tokenami from doing it again
  { escapeSpecialChars: false },
);
