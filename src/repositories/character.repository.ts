/**
 * Character Repository
 * Handles direct API communication for character data
 * 
 * Single Responsibility: Only handles data access layer
 * This is the "Model" layer - pure data fetching without business logic
 */

import { getCharacters, getCharacter } from 'rickmortyapi';
import { Character, CharacterSearchParams, CharacterSearchResult } from '@/types';

/**
 * Fetch characters with optional filters
 * @param params - Optional search/filter parameters
 * @returns Promise with character search result
 */
export async function fetchCharacters(
  params?: CharacterSearchParams
): Promise<CharacterSearchResult> {
  const response = await getCharacters(params);

  if (response.status === 200 && response.data.results) {
    return {
      characters: response.data.results,
      info: response.data.info ?? null,
    };
  }

  return {
    characters: [],
    info: null,
  };
}

/**
 * Fetch a single character by ID
 * @param id - Character ID
 * @returns Promise with single character or null
 */
export async function fetchCharacterById(id: number): Promise<Character | null> {
  const response = await getCharacter(id);

  if (response.status === 200 && response.data) {
    return response.data;
  }

  return null;
}

/**
 * Fetch multiple characters by IDs
 * @param ids - Array of character IDs
 * @returns Promise with array of characters
 */
export async function fetchCharactersByIds(ids: number[]): Promise<Character[]> {
  if (ids.length === 0) return [];

  const response = await getCharacter(ids);

  if (response.status === 200) {
    // API returns array for multiple IDs, single object for one ID
    return Array.isArray(response.data) ? response.data : [response.data];
  }

  return [];
}
