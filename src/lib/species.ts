import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Species = CollectionEntry<'species'>;

/**
 * Availability is the same for every species and shown without numbers: all plants germinated
 * from May 2026 and are available from April 2027. Never publish counts per species.
 * Uses the existing "proximamente" badge style; its label is 'stock.proximamente' in ui.ts.
 */
export type Stock = 'proximamente';

/** All species, sorted by name in the given language. */
export async function getSpecies(lang: Lang) {
  const all = await getCollection('species');
  return all.sort((a, b) => a.data.name[lang].localeCompare(b.data.name[lang], lang));
}

export function formatHeight([min, max]: [number, number]) {
  return min === max ? `${min} m` : `${min}–${max} m`;
}

/** Availability shown for a species (currently the same for all). */
export function overallStock(_species: Species): Stock {
  return 'proximamente';
}
