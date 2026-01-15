/**
 * Character Service
 * Business logic layer for character operations
 * 
 * Single Responsibility: Handles business logic and orchestration
 * Dependency Inversion: Delegates data access to repository layer
 */

import { fetchCharacters, fetchCharacterById } from '@/repositories';
import { Character, CharacterSearchParams, CharacterSearchResult } from '@/types';

/**
 * Custom error for character service operations
 */
export class CharacterServiceError extends Error {
  constructor(
    message: string,
    public readonly originalError?: unknown
  ) {
    super(message);
    this.name = 'CharacterServiceError';
  }
}

/**
 * Search characters by name or other parameters
 * @param params - Search parameters
 * @returns Promise with search results
 * @throws CharacterServiceError on failure
 */
export async function searchCharacters(
  params: CharacterSearchParams
): Promise<CharacterSearchResult> {
  try {
    return await fetchCharacters(params);
  } catch (error) {
    console.error('Error fetching characters:', error);
    throw new CharacterServiceError('Failed to search characters', error);
  }
}

/**
 * Get initial characters for the homepage
 * @returns Promise with initial character list
 */
export async function getInitialCharacters(): Promise<Character[]> {
  try {
    const result = await searchCharacters({});
    return result.characters;
  } catch {
    return [];
  }
}

/**
 * Search characters by name with debounce-friendly signature
 * @param name - Character name to search
 * @returns Promise with matching characters
 */
export async function searchCharactersByName(name: string): Promise<Character[]> {
  if (!name.trim()) {
    return getInitialCharacters();
  }

  try {
    const result = await searchCharacters({ name });
    return result.characters;
  } catch {
    return [];
  }
}

/**
 * Get a single character by ID
 * @param id - Character ID
 * @returns Promise with character or null
 */
export async function getCharacterById(id: number): Promise<Character | null> {
  try {
    return await fetchCharacterById(id);
  } catch (error) {
    console.error(`Error fetching character ${id}:`, error);
    return null;
  }
}
