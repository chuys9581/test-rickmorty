/**
 * Types and interfaces for Character domain
 * Re-exports and extends types from rickmortyapi for better type safety
 */

import { Character as RickMortyCharacter } from 'rickmortyapi/dist/interfaces';

// Re-export the base Character type
export type Character = RickMortyCharacter;

/**
 * Character status enum for type-safe status handling
 */
export enum CharacterStatus {
  Alive = 'Alive',
  Dead = 'Dead',
  Unknown = 'unknown',
}

/**
 * Mapped status for UI display
 */
export interface StatusDisplay {
  text: string;
  className: string;
}

/**
 * Search parameters for character API
 */
export interface CharacterSearchParams {
  name?: string;
  status?: CharacterStatus;
  species?: string;
  type?: string;
  gender?: string;
  page?: number;
}

/**
 * API response wrapper for paginated results
 */
export interface CharacterSearchResult {
  characters: Character[];
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  } | null;
}

/**
 * Favorite character (minimal data for storage)
 */
export interface FavoriteCharacter {
  id: number;
  name: string;
  image: string;
}
