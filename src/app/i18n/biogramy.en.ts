import { BIOGRAMY_1, BiogramEn } from './biogramy-1.en';
import { BIOGRAMY_2 } from './biogramy-2.en';
import { BIOGRAMY_3 } from './biogramy-3.en';

export type { BiogramEn };

/** Biogramy po angielsku, klucz jak w BIOGRAMY (polskie `name`). */
export const BIOGRAMY_EN: Record<string, BiogramEn> = {
  ...BIOGRAMY_1,
  ...BIOGRAMY_2,
  ...BIOGRAMY_3,
};
